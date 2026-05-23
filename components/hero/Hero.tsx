"use client";
import { Globe } from "lucide-react";
import PixelDev from "./PixelDev";

export default function Hero() {
  return (
    <section className="w-full bg-[#f7f7f8] text-black relative select-none">
      
      {/* Üst yatay çizgi ve + işaretleri */}
      <div className="absolute top-8 left-0 w-full flex justify-between px-6 text-black/60 font-mono text-[21px] pointer-events-none">
        <span className="translate-y-[-50%] translate-x-[-12px] bg-[#f7f7f8] leading-none">+</span>
        <span className="translate-y-[-50%] translate-x-[300px] bg-[#f7f7f8] leading-none">+</span>
        <span className="translate-y-[-50%] translate-x-[122px] bg-[#f7f7f8] leading-none">+</span>
        <span className="translate-y-[-50%] translate-x-[-12px] bg-[#f7f7f8] leading-none">+</span>
      </div>

      {/* Alt yatay çizgi ve + işaretleri (Bu kısım için Hero içeriğine padding veriyoruz) */}
      <div className="absolute bottom-0 left-0 w-full flex justify-between px-4 text-black/60 font-mono text-[21px] pointer-events-none">
        <span className="translate-y-[-50%] translate-x-[-12px] bg-[#f7f7f8] leading-none">+</span>
        <span className="translate-y-[-50%] translate-x-[300px] bg-[#f7f7f8] leading-none">+</span>
        <span className="translate-y-[-50%] translate-x-[122px] bg-[#f7f7f8] leading-none">+</span>
        <span className="translate-y-[-50%] translate-x-[-12px] bg-[#f7f7f8] leading-none">+</span>
      </div>

      {/* İçerik Alanı */}
      <div className="w-full px-4 pt-12 pb-24 relative z-10">
        
        {/* Globe ve DEV ikonları - Sağ üst köşede */}
        <div className="absolute top-12 right-10 flex items-center gap-1.5 z-20">
          <div className="w-11 h-11 rounded-full border border-black flex items-center justify-center text-black/80 hover:text-black transition-colors cursor-pointer">
            <Globe size={20} strokeWidth={1} />
          </div>
          <div className="w-11 h-11 rounded-full border border-black flex items-center justify-center font-mono text-[12px] font-bold tracking-tighter hover:bg-black/5 transition-colors cursor-pointer">
            DEV
          </div>
        </div>

        {/* Devasa Brutalist Başlık */}
        <div className="text-[11vw] sm:text-[9.5vw] tracking-tighter leading-[0.85] text-[#111]">
          <h1 className="block">Welcome</h1>
          <div className="flex items-baseline flex-wrap gap-x-3 mt-2">
            <span>I'm a FullStack</span>
            {/* Orijinal tırtıklı piksel yapısı (İnteraktif) */}
            <PixelDev />
          </div>
        </div>

        {/* Açıklama Metni */}
        <p className="mt-14 text-[22px] sm:text-[25px] md:text-[28px] font-normal leading-[1.1] text-[#222] max-w-[55rem] tracking-tight pr-4">
          hi! I'm Hayrunnisa. I'm a full stack developer with a passion for building.
        </p>
      </div>

    </section>
  );
}