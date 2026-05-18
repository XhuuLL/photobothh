import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Eye } from "lucide-react";
import Image from "next/image";
import { AxolotlStickers } from "./axolotl-stickers";
import { CatStickers } from "./cat-stickers";
import { PandaStickers } from "./panda-stickers";
import { BirthdayStickers } from "./BirthdayStickers";

type Props = {
  background: string;
  photostrip: string;
  getInsetShadow: (backgroundColor: string) => string;
  filter: string;
  images: string[];
  dateEnabled: boolean;
  stickers: "axolotl" | "cat" | "panda" | "birthday" | null;
  title?: string;
  subtitle?: string;
};

export const Preview = ({
  background,
  filter,
  getInsetShadow,
  images,
  photostrip,
  dateEnabled,
  stickers,
  title,
  subtitle,
}: Props) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-[#3b3b3b] hover:bg-black text-white px-8 py-6 text-xl font-bold">
          <Eye className="mr-2" /> Preview
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-auto border-none bg-transparent shadow-none">
        <DialogHeader className="sr-only">
          <DialogTitle>Preview</DialogTitle>
          <DialogDescription>
            Click on the photostrip to close the preview.
          </DialogDescription>
        </DialogHeader>
        <div
          className="relative mx-auto w-fit p-6"
          style={{ backgroundColor: background }}
        >
          <div
            className="grid gap-4 rounded p-4"
            style={{
              backgroundColor: photostrip,
              boxShadow: getInsetShadow(background),
            }}
          >
            {images.map((image, index) => (
              <div key={index} className="relative h-[180px] w-[240px]">
                <Image
                  src={image}
                  fill
                  alt=""
                  className={cn(
                    "absolute mx-auto h-full w-full rounded object-cover",
                    filter,
                  )}
                />
              </div>
            ))}

            {/* PERUBAHAN: Judul dan Subjudul dikeluarkan dari kotak putih */}
            {(title || subtitle) && (
              <div className="w-full flex flex-col items-center justify-center mt-2 gap-1 text-center">
                {title && (
                  <h2 className={`font-bold text-2xl md:text-3xl tracking-wide leading-none ${photostrip === "#000" ? "text-white" : "text-black"}`}>
                    {title}
                  </h2>
                )}
                
                {subtitle && (
                  <p className={`text-sm md:text-base font-medium leading-tight ${photostrip === "#000" ? "text-gray-200" : "text-gray-800"}`}>
                    {subtitle}
                  </p>
                )}
              </div>
            )}

            {/* PERUBAHAN: Kotak putih sekarang khusus hanya untuk Date (Tanggal) */}
            {dateEnabled && (
              <div className="bg-white w-full py-1.5 rounded-sm mt-1">
                <p className="font-believe-heart text-black text-center text-xs md:text-sm">
                  {new Date().toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            )}

          </div>
          {stickers === "axolotl" && <AxolotlStickers />}
          {stickers === "cat" && <CatStickers />}
          {stickers === "panda" && <PandaStickers />}
          {stickers === "birthday" && <BirthdayStickers />}
        </div>
      </DialogContent>
    </Dialog>
  );
};