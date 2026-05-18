"use client";

import { useRef, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useFiltersStore } from "@/providers/filters-store-provider";
import { useImagesStore } from "@/providers/images-store-provider";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Filters } from "./filters";
import domtoimage from "dom-to-image";
import { Camera, Download } from "lucide-react";
import { Preview } from "./preview";
import { AxolotlStickers } from "./axolotl-stickers";
import { CatStickers } from "./cat-stickers";
import { PandaStickers } from "./panda-stickers";
// PERUBAHAN: Import komponen BirthdayStickers
import { BirthdayStickers } from "./BirthdayStickers";

function EditorContent() {
  const { photostrip, background, filter, dateEnabled, stickers, title, subtitle } =
    useFiltersStore((store) => store);
  const { images } = useImagesStore((store) => store);
  const elementRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();

  const mode = searchParams.get("mode") || "camera";
  const duration = searchParams.get("duration") || "5";
  const frameCount = parseInt(searchParams.get("frame") || images.length.toString() || "3", 10);

  const downloadImage = async () => {
    if (!elementRef.current) return;

    const loadingIndicator = document.createElement("div");
    loadingIndicator.textContent = "Generating image...";
    loadingIndicator.style.position = "fixed";
    loadingIndicator.style.top = "50%";
    loadingIndicator.style.left = "50%";
    loadingIndicator.style.transform = "translate(-50%, -50%)";
    loadingIndicator.style.padding = "10px";
    loadingIndicator.style.backgroundColor = "rgba(0,0,0,0.7)";
    loadingIndicator.style.color = "white";
    loadingIndicator.style.borderRadius = "5px";
    loadingIndicator.style.zIndex = "9999";
    document.body.appendChild(loadingIndicator);

    try {
      await document.fonts.ready;

      const imgElements = elementRef.current.querySelectorAll("img");
      await Promise.all(
        Array.from(imgElements).map((img) => {
          if (img.complete) return Promise.resolve();
          return new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve;
            setTimeout(resolve, 3000);
          });
        }),
      );

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Dom-to-image timed out")), 10000),
      );

      const scale = 2;

      const options = {
        height: elementRef.current.offsetHeight * scale,
        width: elementRef.current.offsetWidth * scale,
        style: {
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          width: `${elementRef.current.offsetWidth}px`,
          height: `${elementRef.current.offsetHeight}px`,
        },
      };

      const dataUrl = await Promise.race([
        domtoimage.toPng(elementRef.current, {
          bgcolor: background,
          cacheBust: true,
          imagePlaceholder:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
          ...options,
        }),
        timeoutPromise,
      ]) as string;

      if (
        !dataUrl ||
        typeof dataUrl !== "string" ||
        !dataUrl.startsWith("data:")
      ) {
        throw new Error("Invalid data URL returned");
      }

      const link = document.createElement("a");
      link.download = "xhuullbooth-photostrip.png";
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      console.log("Image download initiated successfully");
    } catch (error) {
      console.error("Error generating image:", error);
      alert(
        "Failed to generate image. Please refresh your page or use a different browser.",
      );
    } finally {
      document.body.removeChild(loadingIndicator);
    }
  };

  const getInsetShadow = (backgroundColor: string) => {
    return `inset 0px 0px 15px 0px ${backgroundColor}`;
  };

  if (images.length === 0) {
    return (
      <div className="space-y-3 rounded-xl border border-black p-5">
        <p className="md:text-2xl">Take a picture first!</p>
        <Button asChild className="w-full md:text-xl">
          <Link href={`/camera?mode=${mode}&duration=${duration}&frame=${frameCount}`}>Camera</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10 md:flex-row">
      <div className={cn("order-2 self-center md:order-1 md:-rotate-2")}>
        <div
          ref={elementRef}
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
            {images.slice(0, frameCount).map((image, index) => (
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
            
            {/* Judul dan Subjudul di luar kotak putih */}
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

            {/* Kotak putih khusus Tanggal */}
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
          {/* RENDER STIKER: Pastikan BirthdayStickers ada di sini */}
          {stickers === "axolotl" && <AxolotlStickers />}
          {stickers === "cat" && <CatStickers />}
          {stickers === "panda" && <PandaStickers />}
          {stickers === "birthday" && <BirthdayStickers />}
        </div>
      </div>
      <Filters />
      <div className="order-3 flex flex-col gap-3 self-center">
        <Preview
          background={background}
          filter={filter}
          getInsetShadow={getInsetShadow}
          images={images}
          photostrip={photostrip}
          dateEnabled={dateEnabled}
          stickers={stickers}
          title={title}
          subtitle={subtitle}
        />

        <Button
          onClick={downloadImage}
          className="bg-[#3b3b3b] hover:bg-black text-white px-8 py-6 text-xl font-bold"
        >
          <Download className="mr-2" /> Download Photostrip
        </Button>
        <Button
          asChild
          variant="destructive"
          className="px-8 py-6 text-xl font-bold"
        >
          <Link href={`/camera?mode=${mode}&duration=${duration}&frame=${frameCount}`}>
            <Camera className="mr-2" /> Retake Photo
          </Link>
        </Button>
      </div>
    </div>
  );
}

// Wrapper Suspense
export const Editor = () => {
  return (
    <Suspense fallback={<div className="text-center font-bold p-10">Loading Editor...</div>}>
      <EditorContent />
    </Suspense>
  );
};