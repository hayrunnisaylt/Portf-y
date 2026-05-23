import { FiArrowUpRight, FiSliders } from "react-icons/fi";
import Link from "next/link";

export default function Projects() {
  return (
    <section className="w-full bg-[#f7f7f8] text-black pt-4">
      
      {/* SECTION HEADERS AND TOP BORDER */}
      <div className="w-full px-4 lg:px-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 text-[10px] font-mono text-[#333] tracking-wide mb-2">
          <div>/ FEATURED POST</div>
          <div className="hidden lg:block">/ FEATURED VIDEO</div>
        </div>
        <div className="w-full h-[1px] bg-black"></div>
      </div>

      {/* Grid container with dotted vertical divider on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 relative w-full px-0 lg:px-6 mt-4">
        
        {/* Absolute vertical dotted line in the center for large screens */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] border-l border-black/30 border-dashed -translate-x-1/2 z-0"></div>

        {/* LEFT COLUMN: FEATURED POST */}
        <div className="flex flex-col relative z-10 px-4 py-8 lg:pr-10 lg:pl-4">
          
          <div className="flex flex-col xl:flex-row gap-6 items-start">
            {/* Image Box (Window Design) */}
            <Link 
              href="#" 
              className="w-full xl:w-[55%] border border-black bg-[#EAEAEA] block overflow-hidden transition-all hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_#000] shrink-0"
            >
              <div className="flex items-center justify-between border-b border-black px-2 py-1.5 bg-[#f0f3f6]">
                <div className="flex items-center justify-center border border-black w-4 h-4">
                  <span className="text-[8px] font-mono font-bold text-black leading-none mt-[1px]">
                    &gt;_
                  </span>
                </div>
                <span className="text-[9px] font-mono font-semibold text-[#0052cc] tracking-widest">
                  [ FIG. 1 ]
                </span>
                <FiSliders className="w-4 h-4 text-black" />
                
              </div>
              {/* Pattern Background for Image Area to mimic the circle pattern */}
              <div className="w-full relative overflow-hidden bg-white flex items-center justify-center p-30">
                <div className="absolute inset-0 opacity-[0.2]" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '0px 20px' }}></div>
                {/* Temporary placeholder for the circles image */}
                <div className="text-[10px] font-mono text-black/40 text-center relative z-10 border border-black bg-white/80 p-2">
                  [Image Placeholder: AI Agent Circles]
                </div>
              </div>
            </Link>

            {/* Text Content */}
            <div className="w-full xl:w-[45%] flex flex-col justify-start">
              <Link href="#" className="block group/title">
                <h3 className="text-[26px] font-medium text-black leading-[1.05] tracking-tight mb-6 pr-2">
                  You can't whisper at an AI agent
                  <FiArrowUpRight className="inline-block w-6 h-6 text-black ml-1 -mt-2 group-hover/title:translate-x-1 group-hover/title:-translate-y-1 transition-transform" />
                </h3>
              </Link>
              
              <p className="text-[15px] text-[#333] leading-snug tracking-tight mb-6 pr-2">
                What a dozen steering experiments taught us about how LLM-based agents actually behave in the wild....
              </p>

              {/* Stripe Style Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                <span className="text-[10px] font-mono tracking-wide border border-black/10 bg-[#EBEBEB] px-1.5 py-0.5 text-black">AI</span>
                <span className="text-[10px] font-mono tracking-wide border border-black/10 bg-[#EBEBEB] px-1.5 py-0.5 text-black">BEST PRACTICES</span>
                <span className="text-[10px] font-mono tracking-wide border border-black/10 bg-[#EBEBEB] px-1.5 py-0.5 text-black">DEVELOPER PRODUCTIVITY</span>
              </div>

              {/* Stripe Pill Button */}
              <Link href="#" className="inline-flex items-center justify-center border border-black rounded-full px-6 py-[6px] text-[13px] font-medium text-black hover:bg-[#EAEAEA] transition-colors w-full mt-auto mb-2">
                More posts
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: FEATURED VIDEO */}
        <div className="flex flex-col relative z-10 px-4 py-8 lg:pl-10 lg:pr-4">
          
          <div className="flex flex-col xl:flex-row gap-6 items-start">
            {/* Image Box (Window Design) */}
            <Link 
              href="#" 
              className="w-full xl:w-[55%] border border-black bg-[#EAEAEA] block overflow-hidden transition-all hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_0px_#000] shrink-0"
            >
              <div className="flex items-center justify-between border-b border-black px-2 py-1.5 bg-[#f0f3f6]">
                <div className="flex items-center justify-center border border-black w-4 h-4">
                  <span className="text-[8px] font-mono font-bold text-black leading-none mt-[1px]">
                    &gt;_
                  </span>
                </div>
                <span className="text-[9px] font-mono font-semibold text-[#0052cc] tracking-widest">
                  [ FIG. 2 ]
                </span>
                <FiSliders className="w-4 h-4 text-black" />
              </div>
              {/* Pattern Background for Image Area to mimic the geometric face */}
              <div className="aspect-[4/3] w-full relative overflow-hidden bg-[#F2F2F2] flex items-center justify-center p-4">
                <div className="absolute inset-0 opacity-[0.2]" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
                <div className="text-[10px] font-mono text-black/40 text-center relative z-10 border border-black/10 bg-white/80 p-2">
                  [Image Placeholder: Geometric Face]
                </div>
              </div>
            </Link>

            {/* Text Content */}
            <div className="w-full xl:w-[45%] flex flex-col justify-start">
              <Link href="#" className="block group/title">
                <h3 className="text-[26px] font-medium text-black leading-[1.05] tracking-tight mb-6 pr-2">
                  Stripe Sessions 2026 - Building security-first integrations
                  <FiArrowUpRight className="inline-block w-6 h-6 text-black ml-1 -mt-2 group-hover/title:translate-x-1 group-hover/title:-translate-y-1 transition-transform" />
                </h3>
              </Link>
              
              <p className="text-[15px] text-[#333] leading-snug tracking-tight mb-6 pr-2">
                This session covers the most common security pitfalls when building Stripe integrations—exposed keys, misconfigured webhooks, authentication...
              </p>

              {/* Stripe Style Tags */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                <span className="text-[10px] font-mono tracking-wide border border-black/10 bg-[#EBEBEB] px-1.5 py-0.5 text-black">SECURITY</span>
              </div>

              {/* Stripe Pill Button */}
              <Link href="#" className="inline-flex items-center justify-center border border-black rounded-full px-6 py-[6px] text-[13px] font-medium text-black hover:bg-[#EAEAEA] transition-colors w-full mt-auto mb-2">
                More videos
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
