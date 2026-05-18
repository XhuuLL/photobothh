"use client";

import { useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Clock } from "lucide-react";

// ICON FRAME
const FrameIcon = ({ count }: { count: number }) => (
  <div className="w-8 border-2 border-black p-1.5 flex flex-col gap-1 items-center bg-white rounded-md">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="w-full h-4 bg-black rounded-sm"
      />
    ))}
  </div>
);

function SettingsContent() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") || "camera";

  const [duration, setDuration] = useState<number | null>(null);
  const [frame, setFrame] = useState<number | null>(null);

  const durations = [
    {
      value: 3,
      label: "3 Detik",
      desc: "Kamu mau kemana? buru-buru banget",
    },
    {
      value: 5,
      label: "5 Detik",
      desc: "Normal si masih aman",
    },
    {
      value: 10,
      label: "10 Detik",
      desc: "Bisa santai sambil mikirin pose",
    },
  ];

  const topFrames = [1, 2, 3];
  const bottomFrames = [4, 6];

  const isNextDisabled =
    mode === "camera" ? !duration || !frame : !frame;

  return (
    <main className="min-h-screen flex flex-col justify-between px-6 md:px-10 xl:px-16 py-8 overflow-hidden">
      {/* PERUBAHAN: Class bg-[#efe4d1] dihapus agar mengikuti warna global */}
      
      {/* TITLE */}
      <div className="pt-4">
        <h1 className="text-center uppercase font-black tracking-wide text-black text-4xl md:text-5xl xl:text-6xl">
          Capture Camera Setting
        </h1>
      </div>

      {/* CONTENT */}
      <div className="flex-1 flex items-center justify-center w-full">

        {/* WRAPPER */}
        <div
          className={`
            w-full
            flex
            flex-col
            ${mode === "camera" ? "xl:flex-row" : ""}
            justify-center
            items-start
            gap-12
            xl:gap-24
            mt-10
            ${
              mode === "camera"
                ? "max-w-[1700px]"
                : "max-w-[1100px]"
            }
          `}
        >

          {/* DURATION */}
          {mode === "camera" && (
            <div className="w-full xl:w-[45%]">

              <h2 className="text-center text-xs md:text-sm font-black tracking-[0.4em] uppercase text-gray-500 mb-8">
                Pilih Durasi
              </h2>

              <div className="space-y-6">
                {durations.map((d) => (
                  <div
                    key={d.value}
                    onClick={() => setDuration(d.value)}
                    className={`
                      w-full
                      rounded-[28px]
                      px-8
                      py-8
                      cursor-pointer
                      flex
                      items-center
                      gap-6
                      border-2
                      transition-all
                      duration-300
                      hover:scale-[1.01]
                      ${
                        duration === d.value
                          ? "border-black bg-white shadow-xl"
                          : "border-transparent bg-[#f5f5f5] hover:bg-white"
                      }
                    `}
                  >
                    <div className="w-16 h-16 rounded-full border bg-white flex items-center justify-center shadow-sm">
                      <Clock size={30} />
                    </div>

                    <div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-black">
                        {d.label}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {d.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FRAME */}
          <div
            className={`
              w-full
              ${
                mode === "camera"
                  ? "xl:w-[55%]"
                  : "max-w-[900px] mx-auto"
              }
            `}
          >

            <h2 className="text-center text-xs md:text-sm font-black tracking-[0.4em] uppercase text-gray-500 mb-10">
              Pilih Frame
            </h2>

            <div className="flex flex-col items-center gap-8">

              {/* TOP GRID */}
              <div
                className={`
                  grid
                  grid-cols-3
                  gap-6
                  w-full
                  ${
                    mode === "upload"
                      ? "max-w-[850px]"
                      : ""
                  }
                `}
              >
                {topFrames.map((f) => (
                  <div
                    key={f}
                    onClick={() => setFrame(f)}
                    className={`
                      ${
                        mode === "upload"
                          ? "h-[360px]"
                          : "h-[280px]"
                      }
                      rounded-[32px]
                      cursor-pointer
                      flex
                      flex-col
                      items-center
                      justify-center
                      gap-6
                      border-2
                      transition-all
                      duration-300
                      hover:scale-[1.02]
                      ${
                        frame === f
                          ? "border-black bg-white shadow-xl"
                          : "border-transparent bg-[#f5f5f5] hover:bg-white"
                      }
                    `}
                  >
                    <FrameIcon count={f} />

                    <span className="text-xl lg:text-2xl font-bold text-gray-800">
                      {f} Photo{f > 1 && "s"}
                    </span>
                  </div>
                ))}
              </div>

              {/* BOTTOM GRID */}
              <div
                className={`
                  flex
                  justify-center
                  gap-6
                  w-full
                  ${
                    mode === "upload"
                      ? "max-w-[850px]"
                      : ""
                  }
                `}
              >
                {bottomFrames.map((f) => (
                  <div
                    key={f}
                    onClick={() => setFrame(f)}
                    className={`
                      ${
                        mode === "upload"
                          ? "w-[32%] h-[360px]"
                          : "w-[31%] h-[280px]"
                      }
                      rounded-[32px]
                      cursor-pointer
                      flex
                      flex-col
                      items-center
                      justify-center
                      gap-6
                      border-2
                      transition-all
                      duration-300
                      hover:scale-[1.02]
                      ${
                        frame === f
                          ? "border-black bg-white shadow-xl"
                          : "border-transparent bg-[#f5f5f5] hover:bg-white"
                      }
                    `}
                  >
                    <FrameIcon count={f} />

                    <span className="text-xl lg:text-2xl font-bold text-gray-800">
                      {f} Photo{f > 1 && "s"}
                    </span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="w-full flex justify-between items-center mt-10">

        <Button
          asChild
          className="bg-[#4A4A4A] hover:bg-black text-white px-12 py-7 text-lg font-bold rounded-2xl shadow-lg"
        >
          <Link href="/choose-mode">
            PREVIOUS
          </Link>
        </Button>

        <Button
          asChild
          disabled={isNextDisabled}
          className={`
            px-12
            py-7
            text-lg
            font-bold
            rounded-2xl
            shadow-lg
            ${
              isNextDisabled
                ? "bg-gray-300 pointer-events-none"
                : "bg-[#4A4A4A] hover:bg-black text-white"
            }
          `}
        >
          <Link
            href={`/${
              mode === "upload"
                ? "upload"
                : "camera"
            }?mode=${mode}${
              mode === "camera"
                ? `&duration=${duration}`
                : ""
            }&frame=${frame}`}
          >
            NEXT
          </Link>
        </Button>
      </div>
    </main>
  );
}

export default function SettingsPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen flex items-center justify-center">
          Loading settings...
        </div>
      }
    >
      <SettingsContent />
    </Suspense>
  );
}