"use client";

import { Button } from "@/components/ui/button";
import { useImagesStore } from "@/providers/images-store-provider";
import { Camera, Edit } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, Suspense } from "react";
import { useTimer } from "react-timer-hook";
import Webcam from "react-webcam";

const RANDOM_MSGS = [
  "You look great!",
  "You're doing amazing!",
  "You're a star!",
  "You're a natural!",
  "You're a pro!",
  "You're a model!",
  "You're a legend!",
  "You're awesome!",
  "You're fantastic!",
  "You're a superstar!",
  "You're a hero!",
  "You're incredible!",
  "You're amazing!",
];

function WebcamCaptureContent() {
  const searchParams = useSearchParams();
  
  // Ambil data dari URL, beri nilai default jika tidak ada
  const durationParam = parseInt(searchParams.get("duration") || "5", 10);
  const frameCount = parseInt(searchParams.get("frame") || "3", 10);
  
  // Ubah detik ke milidetik
  const timerMs = durationParam * 1000;

  const { images, addImage, resetImages } = useImagesStore((store) => store);
  const [started, setStarted] = useState(false);
  
  const { totalSeconds, start, restart, isRunning } = useTimer({
    interval: 1000,
    onExpire: () => {
      const imageSrc = webcamRef.current!.getScreenshot()!;
      addImage(imageSrc);
    },
    expiryTimestamp: new Date(new Date().getTime() + timerMs),
    autoStart: false,
  });

  const webcamRef = useRef<Webcam | null>(null);

  const handleStart = () => {
    if (!started) {
      start();
      setStarted(true);
    } else {
      restart(new Date(new Date().getTime() + timerMs));
    }
  };

  const handleRetake = () => {
    resetImages();
    setStarted(false);
  };

  useEffect(() => {
    // Gunakan frameCount dinamis, bukan angka 3 mati
    if (started && images.length > 0 && images.length < frameCount) {
      restart(new Date(new Date().getTime() + timerMs));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length, started]); 
  // Menghapus `restart` dari dependency array untuk mencegah re-render tak terduga

  return (
    <div className="space-y-5">
      <div className="h-[51px]">
        {!started && images.length < frameCount && (
          <Button
            className="bg-[#3b3b3b] hover:bg-black text-white w-full px-8 py-6 text-xl font-bold uppercase"
            onClick={handleStart}
          >
            <Camera className="mr-2" /> Take a Photo
          </Button>
        )}
        
        {images.length >= frameCount && (
          <div className="grid grid-cols-2 gap-2">
            <Button
              asChild
              className="bg-[#3b3b3b] hover:bg-black text-white px-8 py-6 text-xl font-bold uppercase"
            >
              <Link href="/edit">
                <Edit className="mr-2" /> Edit Photos
              </Link>
            </Button>
            <Button
              onClick={handleRetake}
              variant="destructive"
              className="px-8 py-6 text-xl font-bold uppercase"
            >
              <Camera className="mr-2" /> Retake
            </Button>
          </div>
        )}
      </div>

      <div className="relative overflow-hidden rounded-xl md:h-[375px]">
        <Webcam
          ref={webcamRef}
          mirrored={true}
          audio={false}
          screenshotFormat="image/jpeg"
          className="relative w-full h-full object-cover"
        />
        
        {isRunning && (
          <div className="absolute inset-0 z-50 grid place-content-center bg-black/35 text-center text-3xl text-white font-bold">
            {totalSeconds === durationParam ? (
              images.length === 0 ? "Ready!?" :
              images.length === frameCount - 1 ? "Get ready for the last photo!" :
              "Here's another one!"
            ) : (
              totalSeconds > 0 ? totalSeconds : ""
            )}
          </div>
        )}

        {!isRunning && images.length >= frameCount && (
          <div className="absolute inset-0 z-50 grid place-content-center bg-black text-center text-3xl text-white font-bold px-4">
            {RANDOM_MSGS[Math.floor(Math.random() * RANDOM_MSGS.length)]}
          </div>
        )}
      </div>

      {/* Bagian bawah: Preview gambar */}
      {/* Ditambahkan flex-wrap agar kalau pilih 6 foto tidak meluber keluar layar */}
      <div className="flex justify-center gap-4 flex-wrap">
        {images.slice(0, frameCount).map((image, index) => (
          <div
            key={index}
            className="relative h-16 w-16 md:h-20 md:w-20 overflow-hidden rounded-xl border border-black shadow-[3px_3px_0px_0px_#1a202c]"
          >
            <Image src={image} layout="fill" objectFit="cover" alt={`Photo ${index + 1}`} />
          </div>
        ))}
        {Array.from({ length: frameCount - images.length }).map((_, index) => (
          <div
            key={index + images.length}
            className="relative h-16 w-16 md:h-20 md:w-20 rounded-xl border border-black bg-gray-200 shadow-[3px_3px_0px_0px_#1a202c]"
          />
        ))}
      </div>
    </div>
  );
}

// Dibungkus Suspense agar Next.js tidak error saat build karena penggunaan useSearchParams
export const WebcamCapture = () => {
  return (
    <Suspense fallback={<div className="text-center p-10 font-bold">Loading Camera...</div>}>
      <WebcamCaptureContent />
    </Suspense>
  );
};