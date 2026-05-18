"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Camera, Upload } from "lucide-react";

export default function ChooseModePage() {
  const [mode, setMode] = useState<"camera" | "upload" | null>(null);

  return (
    <main className="h-screen flex flex-col justify-between py-10 px-8 max-w-5xl mx-auto overflow-hidden">
      
      <h1 className="text-4xl font-extrabold text-center uppercase tracking-widest mt-4">
        PILIH METODE
      </h1>

      <div className="flex-1 flex items-center justify-center gap-10">
        <div 
          onClick={() => setMode("camera")}
          className={`p-10 rounded-2xl flex flex-col items-center gap-4 cursor-pointer border-2 transition-all w-64 ${
            mode === "camera" ? 'border-black bg-gray-200' : 'border-transparent bg-gray-100 hover:bg-gray-200'
          }`}
        >
          <Camera size={60} className="text-gray-700" />
          <h2 className="font-bold text-xl text-gray-800">Use Camera</h2>
        </div>

        <div 
          onClick={() => setMode("upload")}
          className={`p-10 rounded-2xl flex flex-col items-center gap-4 cursor-pointer border-2 transition-all w-64 ${
            mode === "upload" ? 'border-black bg-gray-200' : 'border-transparent bg-gray-100 hover:bg-gray-200'
          }`}
        >
          <Upload size={60} className="text-gray-700" />
          <h2 className="font-bold text-xl text-gray-800">Upload Photos</h2>
        </div>
      </div>

      <div className="flex justify-between w-full">
        <Button asChild className="bg-[#4a4a4a] hover:bg-black text-white px-10 py-6 font-bold rounded-md">
          <Link href="/tutorial">PREVIOUS</Link>
        </Button>
        <Button 
          asChild 
          disabled={!mode}
          className={`px-10 py-6 font-bold rounded-md ${!mode ? 'bg-gray-300 pointer-events-none' : 'bg-[#4a4a4a] hover:bg-black text-white'}`}
        >
          <Link href={`/settings?mode=${mode}`}>NEXT</Link>
        </Button>
      </div>

    </main>
  );
}