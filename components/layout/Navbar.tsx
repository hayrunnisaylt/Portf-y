"use client";

export default function Navbar() {
  const menuItems = [
    { key: "B", label: "BLOG" },
    { key: "E", label: "EVENTS" },
    { key: "D", label: "DOCS" },
    { key: "Y", label: "YOUTUBE" },
    { key: "G", label: "GITHUB" },
    { key: "M", label: "MEETUPS" },
  ];

  return (
    <header className="w-full text-black font-mono sticky top-0 bg-[#f7f7f8] z-50 pt-2 pb-2">
      <div className="w-full px-4 flex items-center justify-between">
        
        {/* Sol Taraf: Menü Elemanları */}
        <div className="flex items-center gap-1.5">
          {/* Logo Küpü */}
          <div className="bg-[#EBEBEB] p-1.5 flex items-center justify-center rounded-[2px] h-7 w-8">
            <div className="w-3.5 h-2.5 bg-[#222] -skew-x-[15deg]" />
          </div>
          
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={`#${item.label.toLowerCase()}`}
              className="flex items-center justify-center px-1.5 h-7 text-[12px] text-[#333] bg-[#EBEBEB] hover:bg-[#DDD] font-mono tracking-tight transition-colors rounded-[2px]"
            >
              <span>[{item.key}] {item.label}</span>
            </a>
          ))}
        </div>

        {/* Sağ Taraf: Console */}
        <div className="flex items-center">
          <a
            href="#console"
            className="flex items-center justify-center px-3.5 h-7 text-[12px] text-[#333] bg-[#EBEBEB] hover:bg-[#DDD] font-mono tracking-tight transition-colors rounded-[2px]"
          >
            <span>[C] CONSOLE</span>
          </a>
        </div>

      </div>
    </header>
  );
}