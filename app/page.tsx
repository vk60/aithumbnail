 
"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [textStyle, setTextStyle] = useState("bold");
  const [textColor, setTextColor] = useState("#ffff00");
  const [theme, setTheme] = useState("bright");
  const [thumbnail, setThumbnail] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    if (file) formData.append("file", file);
    formData.append("textStyle", textStyle);
    formData.append("textColor", textColor);
    formData.append("theme", theme);

    const res = await fetch("/api/generate", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setThumbnail(data.imageUrl);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col  items-center p-8">
      <h1 className="text-5xl font-bold mb-6 text-gray-100">🎨 AI Thumbnail Generator</h1>

      <form onSubmit={handleSubmit} className="bg-gradient-to-r from-slate-600 to-indigo-600 shadow-md m-20 p-6 rounded-3xl w-full max-w-md space-y-4">
        
        {/* Title */}
        <label className="block">
          <span className="text-white text-xl">Title/Description</span>
          <input
            type="text"
            className="mt-1 block w-full bg-gray-200 p-4 rounded-md border-gray-300 shadow-sm"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>

        {/* File Upload */}
        <label className="block text-white text-xl">
          <span className="text-black">Upload Image (optional)</span>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="mt-1 block w-full p-4"
          />
        </label>

        {/* Text Style */}
        <label className="block">
          <span className="text-white text-xl">Text Style</span>
          <select
            value={textStyle}
            onChange={(e) => setTextStyle(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-200 text-black p-4 shadow-sm"
          >
            <option value="bold">Bold</option>
            <option value="3d">3D</option>
            <option value="handwritten">Handwritten</option>
            <option value="comic">Comic</option>
            <option value="modern">Modern</option>
          </select>
        </label>

        {/* Text Color */}
        <label className="block">
          <span className="text-white text-xl">Text Color</span>
          <input
            type="color"
            value={textColor}
            onChange={(e) => setTextColor(e.target.value)}
            className="mt-1 block w-16 h-10 border rounded"
          />
        </label>

        {/* Theme */}
        <label className="block">
          <span className="text-white text-xl">Theme</span>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-200 text-black p-4 shadow-sm"
          >
            <option value="bright">Bright</option>
            <option value="dark">Dark</option>
            <option value="gradient">Gradient</option>
            <option value="neon">Neon</option>
            <option value="minimal">Minimal</option>
          </select>
        </label>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-800 to-indigo-900 text-white text-xl px-4 py-2 rounded-xl hover:bg-green-500"
        >
          Generate Thumbnail
        </button>
      </form>

      {/* Output */}
      {thumbnail && (
        <div className="mt-6">
          <h2 className="text-lg font-semibold">Generated Thumbnail:</h2>
          <Image src={thumbnail} alt="Generated Thumbnail" className="mt-2 rounded-lg shadow-md" />
        </div>
      )}
    </div>
  );
}
