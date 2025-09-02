// app/api/generate/route.ts
import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  const formData = await req.formData();
  const title = formData.get("title") as string;
  const textStyle = formData.get("textStyle") as string;
  const textColor = formData.get("textColor") as string;
  const theme = formData.get("theme") as string;

  // AI Prompt with customizations
  const prompt = `
    Create a YouTube-style thumbnail.
    Title: "${title}".
    Text style: ${textStyle}.
    Text color: ${textColor}.
    Theme: ${theme}.
    Bright, bold, and eye-catching design.
  `;

  const image = await client.images.generate({
    model: "gpt-image-1",
    prompt,
    size: "1024x1024",
  });
  const imageUrl=image.data?.[0]?.url;
  if(!imageUrl){
    return NextResponse.json({error:"Failedd to generate image"},{status:500})
  }

  return NextResponse.json({ imageUrl});
}
