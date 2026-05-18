"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";

import axolotlIcon from "@/public/axolotl-stickers/happy.svg";
import catIcon from "@/public/cat-stickers/eat.svg";
import pandaIcon from "@/public/panda-stickers/happy.svg";
import bdayIcon from "@/public/birthday/birthday-cake.png";
import { useFiltersStore } from "@/providers/filters-store-provider";
import { cn } from "@/lib/utils";
import { Trash } from "lucide-react";

export const PhotostripStickers = () => {
  const { stickers, setStickers } = useFiltersStore((store) => store);

  return (
    // Diubah menjadi grid-cols-5 agar muat 5 tombol dalam satu baris
    <div className="grid grid-cols-5 gap-1">
      <Button
        onClick={() => setStickers("axolotl")}
        variant="ghost"
        className={cn(
          "h-auto p-2",
          stickers === "axolotl" && "border-2 border-black bg-white shadow-sm",
        )}
      >
        <Image src={axolotlIcon} alt="" className="w-10" />
        <span className="sr-only">Axolotl stickers</span>
      </Button>

      <Button
        onClick={() => setStickers("cat")}
        variant="ghost"
        className={cn(
          "h-auto p-2",
          stickers === "cat" && "border-2 border-black bg-white shadow-sm",
        )}
      >
        <Image src={catIcon} alt="" className="w-10" />
        <span className="sr-only">Cat stickers</span>
      </Button>

      <Button
        onClick={() => setStickers("panda")}
        variant="ghost"
        className={cn(
          "h-auto p-2",
          stickers === "panda" && "border-2 border-black bg-white shadow-sm",
        )}
      >
        <Image src={pandaIcon} alt="" className="w-10" />
        <span className="sr-only">Panda stickers</span>
      </Button>

      {/* TOMBOL BIRTHDAY BARU */}
      <Button
        onClick={() => setStickers("birthday")}
        variant="ghost"
        className={cn(
          "h-auto p-2",
          stickers === "birthday" && "border-2 border-black bg-white shadow-sm",
        )}
      >
        <Image src={bdayIcon} alt="" className="w-10 object-contain" />
        <span className="sr-only">Birthday stickers</span>
      </Button>

      <Button
        onClick={() => setStickers(null)}
        variant="ghost"
        className={cn(
          "h-full w-full p-2",
          !stickers && "border-2 border-black bg-white shadow-sm",
        )}
      >
        <Trash className="w-6 h-6" />
      </Button>
    </div>
  );
};