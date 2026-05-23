"use client";
import { useState } from "react";
import { FiChevronDown, FiFolder } from "react-icons/fi";

// Mock data to match the screenshot
const feedData = [
  { date: "2026.6.10", name: "Stripe Tour: London", type: "EVENT" },
  { date: "2026.6.02", name: "Stripe meetup Chicago June 2026 (In Person)", type: "EVENT" },
  { date: "2026.5.28", name: "Stripe Startups Build Day Toronto", type: "EVENT" },
  { date: "2026.5.14", name: "You can't whisper at an AI agent", type: "BLOG" },
  { date: "2026.5.07", name: "Stripe Sessions 2026 - Building security-first integrations", type: "VIDEO" },
  { date: "2026.5.07", name: "Stripe Sessions 2026 - Splitting the check: Architecting multip...", type: "VIDEO" },
  { date: "2026.5.07", name: "Stripe Sessions 2026 - Tracking customer spend across proce...", type: "VIDEO" },
  { date: "2026.5.07", name: "Stripe Sessions 2026 - Extensibility with scripts and Workflows", type: "VIDEO" },
];

const typeFilters = [
  { id: "event", label: "Event", count: 3 },
  { id: "blog", label: "Blog", count: 12 },
  { id: "video", label: "Video", count: 5 },
];

const topicFilters = [
  { id: "ai", label: "AI", count: 5 },
  { id: "best_practices", label: "Best Practices", count: 3 },
  { id: "build_day", label: "Build Day", count: 1 },
  { id: "crypto", label: "Crypto", count: 1 },
  { id: "dev_prod", label: "Developer Productivity", count: 5 },
  { id: "engineering", label: "Engineering", count: 5 },
  { id: "getting_started", label: "Getting Started", count: 1 },
  { id: "infra", label: "Infrastructure", count: 1 },
  { id: "meetup", label: "Meetup", count: 1 },
  { id: "partners", label: "Partners", count: 1 },
  { id: "payments", label: "Payments", count: 3 },
  { id: "security", label: "Security", count: 1 },
  { id: "testing", label: "Testing", count: 1 },
  { id: "tour", label: "Tour", count: 1 },
  { id: "workflows", label: "Workflows", count: 3 },
];

export default function Feed() {
  // State for checkboxes
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  const toggleType = (id: string) => {
    setSelectedTypes(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  };

  const toggleTopic = (id: string) => {
    setSelectedTopics(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]);
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedTopics([]);
  };

  return (
    <section className="w-full bg-[#f7f7f8] text-black pt-20 pb-24 px-4 lg:px-10">
      
      {/* Huge Title */}
      <div className="mb-16">
        <h2 className="text-[6rem] md:text-[8rem] font-bold tracking-tighter leading-none flex items-start text-[#111]">
          Feed
          <span className="text-xl md:text-2xl font-mono font-medium ml-2 mt-4 tracking-normal">
            (20)
          </span>
        </h2>
      </div>

      <div className="flex flex-col lg:flex-row w-full gap-8 lg:gap-16 items-start">
        
        {/* LEFT SIDEBAR: FILTERS */}
        <div className="w-full lg:w-[350px] shrink-0">
          
          {/* Sidebar Header */}
          <div className="flex justify-between items-center w-full text-[10px] font-mono text-[#333] tracking-wide mb-2 uppercase">
            <span>/ FILTER</span>
            <button 
              onClick={clearFilters}
              className="hover:text-black hover:underline underline-offset-2 transition-all cursor-pointer"
            >
              CLEAR FILTERS
            </button>
          </div>
          <div className="w-full h-[1px] bg-black mb-4"></div>

          {/* Filter Categories Container */}
          <div className="flex gap-8">
            
            {/* TYPE Column */}
            <div className="flex-1">
              <div className="flex items-center gap-1.5 font-medium text-[14px] text-black mb-3">
                <FiChevronDown className="w-4 h-4 opacity-50" />
                <FiFolder className="w-4 h-4 opacity-50" />
                Type
              </div>
              <div className="flex flex-col gap-2 pl-7">
                {typeFilters.map(filter => (
                  <label key={filter.id} className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="checkbox" 
                        checked={selectedTypes.includes(filter.id)}
                        onChange={() => toggleType(filter.id)}
                        className="peer appearance-none w-3.5 h-3.5 border border-black/30 rounded-[2px] checked:bg-black checked:border-black cursor-pointer transition-colors"
                      />
                      <svg className="absolute w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[13px] text-black/40 group-hover:text-black/80 transition-colors select-none">
                      {filter.label} ({filter.count})
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* TOPIC Column */}
            <div className="flex-1">
              <div className="flex items-center gap-1.5 font-medium text-[14px] text-black mb-3">
                <FiChevronDown className="w-4 h-4 opacity-50" />
                <FiFolder className="w-4 h-4 opacity-50" />
                Topic
              </div>
              <div className="flex flex-col gap-2 pl-7">
                {topicFilters.map(filter => (
                  <label key={filter.id} className="flex items-center gap-2 cursor-pointer group">
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="checkbox" 
                        checked={selectedTopics.includes(filter.id)}
                        onChange={() => toggleTopic(filter.id)}
                        className="peer appearance-none w-3.5 h-3.5 border border-black/30 rounded-[2px] checked:bg-black checked:border-black cursor-pointer transition-colors"
                      />
                      <svg className="absolute w-2.5 h-2.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[13px] text-black/40 group-hover:text-black/80 transition-colors select-none">
                      {filter.label} ({filter.count})
                    </span>
                  </label>
                ))}
              </div>
            </div>
            
          </div>
        </div>

        {/* RIGHT AREA: FEED LIST */}
        <div className="flex-1 w-full">
          
          {/* Table Headers */}
          <div className="flex items-center w-full text-[10px] font-mono text-[#333] tracking-wide mb-2 uppercase">
            <div className="w-[120px] shrink-0">/ DATE</div>
            <div className="flex-1">/ NAME</div>
            <div className="w-[80px] shrink-0 text-right lg:text-left pr-4">/ TYPE</div>
          </div>
          <div className="w-full h-[1px] bg-black mb-0"></div>

          {/* Table Rows */}
          <div className="flex flex-col w-full">
            {feedData.map((item, index) => (
              <div 
                key={index} 
                className="flex items-center w-full border-b border-black/20 py-3.5 hover:bg-black/5 transition-colors cursor-pointer group"
              >
                {/* Date */}
                <div className="w-[120px] shrink-0 text-[11px] font-mono flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-black"></div>
                  {item.date}
                </div>
                
                {/* Name */}
                <div className="flex-1 text-[19px] font-medium tracking-tight text-[#111]">
                  {item.name}
                </div>
                
                {/* Type Box & Plus */}
                <div className="w-[100px] shrink-0 flex items-center justify-between text-right lg:text-left">
                  <div className="border border-black/10 bg-[#EBEBEB] px-1.5 py-[1px] text-[10px] font-mono text-[#333] inline-block">
                    {item.type}
                  </div>
                  <span className="text-xl font-light text-black/40 group-hover:text-black transition-colors leading-none">+</span>
                </div>
              </div>
            ))}
          </div>

        </div>
        
      </div>

    </section>
  );
}
