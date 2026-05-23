"use client";
import Link from "next/link";
import { Globe } from "lucide-react";

export default function Contact() {
  return (
    <footer className="w-full bg-[#f7f7f8] text-black relative select-none pb-12 pt-10 border-t border-black/20">
      
      {/* Background + Grid (3 horizontal lines, 7 vertical columns of +) */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between w-full h-full z-0 px-4">
        {/* Top row of + */}
        <div className="flex justify-between w-full text-black/40 font-mono text-[16px] leading-none translate-y-[-50%]">
          <span>+</span><span>+</span><span>+</span><span>+</span><span>+</span><span>+</span><span>+</span>
        </div>
        {/* Middle row of + */}
        <div className="flex justify-between w-full text-black/40 font-mono text-[16px] leading-none translate-y-[-50%]">
          <span>+</span><span>+</span><span>+</span><span>+</span><span>+</span><span>+</span><span>+</span>
        </div>
        {/* Bottom row of + */}
        <div className="flex justify-between w-full text-black/40 font-mono text-[16px] leading-none translate-y-[50%]">
          <span>+</span><span>+</span><span>+</span><span>+</span><span>+</span><span>+</span><span>+</span>
        </div>
      </div>

      {/* Content Container */}
      <div className="w-full relative z-10 px-4 lg:px-10 flex flex-col justify-between min-h-[300px]">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 w-full mt-8">
          
          {/* Left Column (/ DOCS) - Spans 2 columns */}
          <div className="lg:col-span-2 flex flex-col pl-2">
            <div className="text-[10px] font-mono text-[#333] tracking-wide mb-4 uppercase">
              / DOCS
            </div>
            <p className="text-[19px] md:text-[21px] leading-[1.1] tracking-tight text-[#111] mb-6 max-w-sm pr-4">
              Explore our guides and examples to integrate Stripe.
            </p>
            <Link 
              href="#" 
              className="inline-flex items-center justify-center border border-black rounded-full px-6 py-[6px] text-[13px] font-medium text-black hover:bg-[#EAEAEA] transition-colors w-max min-w-[220px]"
            >
              Learn more
            </Link>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-2"></div>

          {/* Right Column (/ SOCIAL & / RESOURCES) - Spans 2 columns */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            {/* Social */}
            <div>
              <div className="text-[10px] font-mono text-[#333] tracking-wide mb-3 uppercase">
                / SOCIAL
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="#" className="border border-black/10 bg-white px-1.5 py-[2px] text-[10px] font-mono text-[#333] hover:bg-[#EBEBEB] transition-colors">
                  YOUTUBE
                </Link>
                <Link href="#" className="border border-black/10 bg-white px-1.5 py-[2px] text-[10px] font-mono text-[#333] hover:bg-[#EBEBEB] transition-colors">
                  TWITTER/X
                </Link>
                <Link href="#" className="border border-black/10 bg-white px-1.5 py-[2px] text-[10px] font-mono text-[#333] hover:bg-[#EBEBEB] transition-colors">
                  DISCORD
                </Link>
              </div>
            </div>

            {/* Resources */}
            <div>
              <div className="text-[10px] font-mono text-[#333] tracking-wide mb-3 uppercase">
                / RESOURCES
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="#" className="border border-black/10 bg-white px-1.5 py-[2px] text-[10px] font-mono text-[#333] hover:bg-[#EBEBEB] transition-colors">
                  DOCS
                </Link>
                <Link href="#" className="border border-black/10 bg-white px-1.5 py-[2px] text-[10px] font-mono text-[#333] hover:bg-[#EBEBEB] transition-colors">
                  DEVELOPER MEETUPS
                </Link>
              </div>
            </div>
          </div>
          
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 w-full mt-24 items-end pl-2">
          
          {/* Left Column (Globe + DEV + Copyright) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-1.5">
              <div className="w-9 h-9 rounded-full border border-black flex items-center justify-center text-black/80 hover:text-black transition-colors cursor-pointer">
                <Globe size={18} strokeWidth={1} />
              </div>
              <div className="w-9 h-9 rounded-full border border-black flex items-center justify-center font-mono text-[10px] font-bold tracking-tighter hover:bg-black/5 transition-colors cursor-pointer">
                DEV
              </div>
            </div>
            <div className="text-[10px] font-mono text-[#333] tracking-tight">
              © 2026 STRIPE, INC.
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-2"></div>

          {/* Right Column (Legal links) */}
          <div className="lg:col-span-2 flex flex-wrap gap-2 pb-1">
            <Link href="#" className="border border-black/10 bg-white px-1.5 py-[2px] text-[10px] font-mono text-[#333] hover:bg-[#EBEBEB] transition-colors">
              PRIVACY
            </Link>
            <Link href="#" className="border border-black/10 bg-white px-1.5 py-[2px] text-[10px] font-mono text-[#333] hover:bg-[#EBEBEB] transition-colors">
              LEGAL
            </Link>
            <Link href="#" className="border border-black/10 bg-white px-1.5 py-[2px] text-[10px] font-mono text-[#333] hover:bg-[#EBEBEB] transition-colors">
              STRIPE.COM
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
