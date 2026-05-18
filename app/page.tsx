import hero from "@/public/hero.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="h-screen w-full flex flex-col justify-center items-center px-10 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl w-full gap-10">
        
        {/* Kiri: Teks & Tombol */}
        <div className="flex flex-col items-start space-y-6 flex-1">
          <h1 className="font-believe-heart text-6xl md:text-7xl font-bold tracking-wider">
            XhuuLLbooth
          </h1>
          <p className="text-gray-600 tracking-[0.3em] uppercase text-sm font-medium">
            Pure Moments, Captured.
          </p>
          
          <div className="pt-6 flex flex-col items-center gap-3">
            <Button
              asChild
              className="bg-[#3b3b3b] hover:bg-black text-white px-12 py-6 text-lg font-bold rounded-md tracking-wider transition-all"
            >
              <Link href="/tutorial">START</Link>
            </Button>
            <p className="text-sm font-bold text-gray-700">Beta v0.4</p>
          </div>

          <div className="mt-10 text-[10px] md:text-xs font-bold text-gray-600 tracking-widest uppercase">
            Build and Design by<br />XhuuLL
          </div>
        </div>

        {/* Kanan: Hero Image */}
        <div className="flex-1 flex justify-end">
          <div className="w-[300px] md:w-[450px] hover:scale-105 transition-transform duration-300">
            <Image src={hero} alt="XhuuLL Hero" priority />
          </div>
        </div>

      </div>
    </main>
  );
}