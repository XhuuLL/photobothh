"use client";

import { useImagesStore } from "@/providers/images-store-provider";
import bday1 from "@/public/birthday/balloons.png";
import bday2 from "@/public/birthday/leon.png";
import bday3 from "@/public/birthday/birthday-cake.png";
import bday4 from "@/public/birthday/birthday.png";
import bday5 from "@/public/birthday/gift.png";
import bday6 from "@/public/birthday/girl.png";
import bday7 from "@/public/birthday/ice-cream.png";
import bday8 from "@/public/birthday/katak.png";
import bday9 from "@/public/birthday/man.png";
import bday10 from "@/public/birthday/birthday1.png";

import Image from "next/image";

export const BirthdayStickers = () => {
  const { images } = useImagesStore((store) => store);

  const isLessThanTwoImages = images.length < 2;
  const isLessThanThreeImages = images.length < 3;
  
  return (
    // Kita tambahkan z-50 di setiap stiker agar selalu di depan
    <div className="z-50 pointer-events-none"> 
      <Image src={bday1} alt="" className="absolute top-4 w-12 z-50" />
      <Image src={bday2} alt="" className="absolute top-20 right-6 w-12 z-50" />
      <Image src={bday3} alt="" className="absolute top-40 left-6 w-12 z-50" />
      
      {!isLessThanTwoImages && (
        <Image src={bday4} alt="" className="absolute top-60 right-6 w-12 z-50" />
      )}
      {!isLessThanTwoImages && (
        <Image src={bday5} alt="" className="absolute top-80 left-6 w-12 z-50" />
      )}
      {!isLessThanTwoImages && (
        <Image src={bday6} alt="" className="absolute top-96 left-32 w-12 z-50" />
      )}
      
      {!isLessThanThreeImages && (
        <Image src={bday7} alt="" className="absolute right-6 bottom-56 w-12 z-50" />
      )}
      {!isLessThanThreeImages && (
        <Image src={bday8} alt="" className="absolute bottom-36 left-6 w-12 z-50" />
      )}
      
      <Image src={bday9} alt="" className="absolute right-6 bottom-18 w-12 z-50" />
      
      {!isLessThanTwoImages && (
        <Image src={bday10} alt="" className="absolute bottom-8 left-6 w-12 z-50" />
      )}
    </div>
  );
};