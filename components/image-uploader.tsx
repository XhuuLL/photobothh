"use client";

import type React from "react";
import { useState, useRef, useEffect, Suspense } from "react";
import { X, Send, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "./ui/card";
import { useImagesStore } from "@/providers/images-store-provider";
import { useRouter, useSearchParams } from "next/navigation";

function ImageUploaderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Ambil jumlah frame dari URL, default ke 3 jika tidak ada
  const frameCount = parseInt(searchParams.get("frame") || "3", 10);

  const { addImages } = useImagesStore((store) => store);
  const [images, setImages] = useState<{ file: File; preview: string }[]>([]);
  const [isDragging, setIsDragging] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Array ref untuk input file dibuat fleksibel tanpa batasan jumlah
  const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Bersihkan object URL saat komponen di-unmount untuk mencegah memory leak
  useEffect(() => {
    return () => {
      images.forEach((image) => URL.revokeObjectURL(image.preview));
    };
  }, [images]);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) return;

    const newImage = {
      file,
      preview: URL.createObjectURL(file),
    };

    setImages((prev) => {
      const newImages = [...prev];

      if (index < newImages.length) {
        URL.revokeObjectURL(newImages[index].preview);
        newImages[index] = newImage;
      } else {
        newImages.push(newImage);
      }

      // Pastikan array gambar tidak melebihi frameCount
      return newImages.slice(0, frameCount); 
    });

    if (fileInputRefs.current[index]) {
      fileInputRefs.current[index]!.value = "";
    }
  };

  const removeImage = (index: number, e: React.MouseEvent) => {
    e.stopPropagation(); 

    setImages((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setIsDragging(index);
  };

  const handleDragLeave = () => {
    setIsDragging(null);
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setIsDragging(null);

    if (e.dataTransfer.files?.length) {
      const file = e.dataTransfer.files[0];
      if (!file.type.startsWith("image/")) return;

      const newImage = {
        file,
        preview: URL.createObjectURL(file),
      };

      setImages((prev) => {
        const newImages = [...prev];

        if (index < newImages.length) {
          URL.revokeObjectURL(newImages[index].preview);
          newImages[index] = newImage;
        } else {
          newImages.push(newImage);
        }

        // Pastikan array gambar tidak melebihi frameCount
        return newImages.slice(0, frameCount); 
      });
    }
  };

  const handleBoxClick = (index: number) => {
    if (fileInputRefs.current[index]) {
      fileInputRefs.current[index]?.click();
    }
  };

  const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        if (typeof reader.result === "string") {
          resolve(reader.result);
        } else {
          reject(new Error("Failed to convert file to data URL"));
        }
      };

      reader.onerror = () => {
        reject(new Error("Error reading file"));
      };

      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async () => {
    // Pastikan user mengupload semua foto sesuai frame sebelum submit
    if (images.length < frameCount) return;

    try {
      setIsSubmitting(true);

      const dataUrls = await Promise.all(
        images.map((image) => fileToDataUrl(image.file)),
      );

      addImages(dataUrls);

      // Tambahkan mode dan frame parameter ke URL edit
      router.push(`/edit?mode=upload&frame=${frameCount}`);
    } catch (error) {
      console.error("Error converting or submitting images:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen py-10 px-6 flex flex-col justify-center items-center">
      
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-widest text-black">
          Upload Photos
        </h1>
        <p className="text-gray-500 mt-2 font-medium tracking-wider">
          Upload {frameCount} photos for your photostrip
        </p>
      </div>

      <div className="mx-auto w-full max-w-5xl">
        {/* Menggunakan flex-wrap agar kotak rapi ketika jumlahnya 4 atau 6 */}
        <div className="mb-8 flex flex-wrap justify-center gap-6">
          {Array.from({ length: frameCount }).map((_, index) => {
            const image = images[index];
            const isRequired = index === images.length; // Highlight kotak yang harus diisi selanjutnya

            return (
              <Card
                key={index}
                className={`relative flex aspect-square w-[220px] md:w-[260px] items-center justify-center border-2 bg-gray-50 
                  ${isDragging === index ? "border-black border-dashed bg-gray-200" : "border-gray-200"} 
                  ${isRequired ? "border-gray-400" : ""} 
                  hover:border-black hover:bg-gray-100 cursor-pointer overflow-hidden rounded-xl transition-all duration-300 hover:shadow-md`}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                onClick={() => handleBoxClick(index)}
              >
                {image ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image.preview || "/placeholder.svg"}
                      alt={`Uploaded image ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <Button
                      variant="destructive"
                      size="icon"
                      className="absolute top-3 right-3 h-8 w-8 rounded-full opacity-80 hover:opacity-100 shadow-md transition-opacity"
                      onClick={(e) => removeImage(index, e)}
                    >
                      <X className="h-4 w-4" />
                      <span className="sr-only">Remove image</span>
                    </Button>
                  </>
                ) : (
                  <div className="text-gray-400 flex flex-col items-center justify-center p-4 transition-colors">
                    <ImageIcon className="mb-3 h-12 w-12 text-gray-300" />
                    <span className="text-xs font-bold uppercase tracking-widest">Image {index + 1}</span>
                  </div>
                )}
                <input
                  type="file"
                  ref={(el) => {
                    fileInputRefs.current[index] = el;
                  }}
                  onChange={(e) => handleFileChange(e, index)}
                  accept="image/*"
                  className="hidden"
                />
              </Card>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center space-y-4">
          <Button
            onClick={handleSubmit}
            disabled={images.length < frameCount || isSubmitting}
            className={`px-12 py-6 text-lg font-bold rounded-md uppercase tracking-widest transition-all
              ${images.length < frameCount ? 'bg-gray-300 text-gray-500 pointer-events-none' : 'bg-[#3b3b3b] hover:bg-black text-white shadow-lg'}`}
          >
            <Send className="mr-3 h-5 w-5" />
            {isSubmitting ? "Submitting..." : "Make Photostrip"}
          </Button>

          <p className="text-gray-500 text-sm font-medium tracking-wide">
            {images.length < frameCount
              ? `Please upload ${frameCount - images.length} more image${frameCount - images.length > 1 ? 's' : ''}`
              : "All set! Ready to make your photostrip."}
          </p>
        </div>
      </div>
    </main>
  );
}

export default function ImageUploader() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center font-bold">Loading uploader...</div>}>
      <ImageUploaderContent />
    </Suspense>
  );
}