import Link from "next/link";
import { Button } from "./ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Github, Globe, Instagram } from "lucide-react";
import Image from "next/image";

import tiktokLogo from "@/public/tiktok.svg";

export const Header = () => {
  return (
    <header className="w-full px-6 md:px-12 py-6 flex items-center justify-between bg-transparent">
      {/* LOGO */}
      <Link 
        href="/" 
        className="font-sail text-3xl md:text-4xl hover:opacity-70 transition-opacity duration-300"
      >
        XhuuLLBooth
      </Link>

      {/* ABOUT DIALOG */}
      <Dialog>
        <DialogTrigger asChild>
          <Button 
            variant="ghost" 
            className="font-bold tracking-[0.2em] uppercase text-xs md:text-sm hover:bg-transparent hover:opacity-60 transition-opacity"
          >
            About
          </Button>
        </DialogTrigger>
        
        <DialogContent className="bg-[#faf9f6] border-none rounded-[2rem] md:max-w-lg p-8 md:p-10 shadow-2xl">
          <DialogHeader className="space-y-3">
            <DialogTitle className="text-2xl md:text-3xl font-black tracking-wide text-black text-center">
              Welcome to XhuuLLbooth!
            </DialogTitle>
            <DialogDescription className="text-center font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs text-gray-400">
              Pure Moments, Captured.
            </DialogDescription>
          </DialogHeader>

          {/* BODY CONTENT */}
          <div className="py-4 space-y-4 text-center text-sm md:text-base text-gray-600 leading-relaxed font-medium">
            <p>
              Step into a world of vintage charm and playful memories! ✨ XhuuLL
              Booth is your go-to photobooth experience, where every snapshot is
              filled with joy, laughter, and a touch of retro magic.
            </p>
            <p>
              Whether you&apos;re celebrating a special occasion or just capturing fun
              moments with friends, our customizable and aesthetic filters bring
              your photos to life with a nostalgic yet modern twist.
            </p>
            <p className="text-black font-bold pt-2">
              📷 Snap. Smile. Sparkle. Let’s make memories that last forever!
            </p>
          </div>

          {/* FOOTER / SOCIAL LINKS */}
          <DialogFooter className="flex flex-row justify-center sm:justify-center items-center gap-4 pt-6 border-t border-gray-200 mt-2">
            <Link 
              href="https://www.instagram.com/mynameisfatkhul?utm_source=qr" 
              target="_blank"
              className="p-3 bg-gray-200 text-gray-700 hover:bg-black hover:text-white rounded-full transition-all duration-300 hover:-translate-y-1"
            >
              <Instagram className="h-5 w-5" />
            </Link>
            
            <Link 
              href="https://www.tiktok.com/@arifinnzz" 
              target="_blank"
              className="p-3 bg-gray-200 text-gray-700 hover:bg-black hover:invert rounded-full transition-all duration-300 hover:-translate-y-1"
            >
              <Image src={tiktokLogo} alt="TikTok" className="h-5 w-5" />
            </Link>
            
            <Link 
              href="https://github.com/XhuuLL" 
              target="_blank"
              className="p-3 bg-gray-200 text-gray-700 hover:bg-black hover:text-white rounded-full transition-all duration-300 hover:-translate-y-1"
            >
              <Github className="h-5 w-5" />
            </Link>
            
            <Link 
              href="https://xhuull.github.io/Portfolio-React/" 
              target="_blank"
              className="p-3 bg-gray-200 text-gray-700 hover:bg-black hover:text-white rounded-full transition-all duration-300 hover:-translate-y-1"
            >
              <Globe className="h-5 w-5" />
            </Link>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </header>
  );
};