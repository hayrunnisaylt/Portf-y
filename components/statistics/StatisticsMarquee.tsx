export default function StatisticsMarquee() {
  const stats = [
    { label: "STRIPE DEVELOPER COMMUNITY", value: "5 MILLION+" },
    { label: "YOUTUBE WATCH TIME HOURS:", value: "380,000+" },
    { label: "MEETUP GROUP MEMBERS:", value: "4400+" },
  ];

  // We duplicate the list to create the seamless infinite scroll.
  // We actually need enough duplicates to fill at least 200% of the screen width to safely translate -50%.
  const repeatedStats = [...stats, ...stats, ...stats, ...stats, ...stats, ...stats];

  return (
    <section className="w-full bg-[#f7f7f8] text-black pt-16 pb-4">
      {/* SECTION HEADERS AND TOP BORDER */}
      <div className="w-full px-4 lg:px-10">
        <div className="w-full text-[10px] font-mono text-[#333] tracking-wide mb-2 uppercase">
          / STATISTICS
        </div>
        <div className="w-full h-[1px] bg-black"></div>
      </div>

      {/* Marquee Container */}
      <div className="w-full px-4 lg:px-10 mt-3 flex items-center relative group overflow-hidden">
        
        {/* Static [+] and line separator on the far left */}
        <div className="flex items-center gap-3 pr-3 bg-[#f7f7f8] z-10 shrink-0 h-4 absolute left-4 lg:left-10">
          <div className="w-[14px] h-[14px] flex items-center justify-center border border-black/20 bg-white text-[10px] font-mono leading-none pb-[1px] text-black/60">
            +
          </div>
        </div>

        {/* Scrolling Marquee Wrapper */}
        {/* We use pl-10 to give space for the absolute static [+] box */}
        <div className="flex-1 overflow-hidden relative w-full flex items-center pl-8 lg:pl-10">
          <div className="flex items-center w-max animate-marquee hover:[animation-play-state:paused] group-hover:[animation-play-state:paused] cursor-default">
            
            {repeatedStats.map((stat, index) => (
              <div key={index} className="flex items-center shrink-0">
                <div className="w-[1px] h-3 bg-black/20 mx-4"></div>
                <span className="text-[10px] font-mono text-[#333] tracking-tight whitespace-nowrap">
                  {stat.label}
                </span>
                <div className="ml-2 px-1 py-[1px] border border-black/10 bg-white text-[10px] font-mono text-black font-medium tracking-tight whitespace-nowrap">
                  {stat.value}
                </div>
              </div>
            ))}

          </div>
        </div>
        
      </div>
    </section>
  );
}
