import { MoveRight } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export const Footer = () => {
  return (
    <footer className="w-full py-8 px-5 flex items-center justify-center bg-transparent">
      <div className="flex items-center gap-2 md:gap-3 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-gray-400">
        
        {/* Ikon panah dibuat sedikit lebih kecil agar proporsional */}
        <MoveRight className="w-3 h-3 md:w-4 md:h-4 text-gray-400" />
        
        <span>Made with ❤️ by</span>
        
        <Button 
          asChild 
          variant="link" 
          className="h-auto p-0 text-[10px] md:text-xs font-black tracking-[0.2em] uppercase text-black hover:text-gray-500 hover:no-underline transition-colors duration-300"
        >
          <Link href="https://xhuull.github.io/Portfolio-React/" target="_blank">
            @_XhuuLL
          </Link>
        </Button>
        
      </div>
    </footer>
  );
};