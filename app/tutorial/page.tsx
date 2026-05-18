import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Clock, Camera, SlidersHorizontal, Image as ImageIcon, Download } from "lucide-react";

export default function TutorialPage() {
  const steps = [
    { icon: <Clock size={32} />, text: "Pilih durasi & jumlah foto kamu sekalian persiapkan diri atau ornamen yang diperlukan" },
    { icon: <Camera size={32} />, text: "Tekan Tombol bulat putih untuk mulai sesi foto atau kamu bisa upload foto sendiri" },
    { icon: <ImageIcon size={32} />, text: "Kamu bisa pilih filter juga sebelum mulai sesi foto. Jika dirasa foto udah cocok tekan next lagi" },
    { icon: <SlidersHorizontal size={32} />, text: "Edit Foto sesukamu dengan pake beberapa fitur yang bisa kamu coba" },
    { icon: <Download size={32} />, text: "Tekan Download dan selamat mencoba ❤️" },
  ];

  return (
    <main className="h-screen flex flex-col justify-between py-10 px-8 max-w-7xl mx-auto overflow-hidden">
      
      {/* Header */}
      <h1 className="text-4xl font-extrabold text-center uppercase tracking-widest mt-4">
        TUTORIAL
      </h1>

      {/* Konten Utama */}
      <div className="flex-1 flex items-center justify-center w-full">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 w-full">
          {steps.map((step, index) => (
            <div key={index} className="bg-gray-100 rounded-2xl p-6 flex flex-col items-center text-center space-y-4 shadow-sm border border-gray-200">
              <div className="text-gray-700 p-4 bg-gray-200 rounded-xl">
                {step.icon}
              </div>
              <p className="text-xs md:text-sm font-medium text-gray-700 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Navigasi Bawah */}
      <div className="flex justify-between w-full">
        <Button asChild className="bg-[#4a4a4a] hover:bg-black text-white px-10 py-6 font-bold rounded-md">
          <Link href="/">PREVIOUS</Link>
        </Button>
        <Button asChild className="bg-[#4a4a4a] hover:bg-black text-white px-10 py-6 font-bold rounded-md">
          <Link href="/choose-mode">NEXT</Link>
        </Button>
      </div>

    </main>
  );
}