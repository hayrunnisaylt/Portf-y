"use client";
import Link from "next/link";

export default function About() {
  const items = [
    {
      header: "/ CHANGELOG",
      title: <>View the <strong className="font-medium text-black">Stripe Changelog</strong> for the latest<br/>changes to the Stripe API, SDKs, and products.</>,
      example: "EXAMPLE: WHAT CHANGES HAVE BEEN MADE TO PAYMENTS RECENTLY?",
      buttonText: "View the Changelog",
    },
    {
      header: "/ STRIPE DEVELOPER MEETUPS",
      title: <><strong className="font-medium text-black">Meetups</strong> feature technical presentations from<br/>Stripes and networking with our community.</>,
      example: "EXAMPLE: HOW CAN I MEET OTHER LOCAL DEVELOPERS USING STRIPE?",
      buttonText: "Join a local Meetup",
    },
    {
      header: "/ DISCORD",
      title: <>The <strong className="font-medium text-black">Stripe Discord</strong> is good for getting quick<br/>answers from the community.</>,
      example: "EXAMPLE: IS ANYONE USING STRIPE WITH COBOL?",
      buttonText: "Visit Discord",
    },
    {
      header: "/ SUPPORT",
      title: <>For questions regarding your account, you<br/>should contact <strong className="font-medium text-black">support.</strong></>,
      example: "EXAMPLE: HOW CAN I GET HELP WITH MY ACCOUNT?",
      buttonText: "Contact support",
    },
  ];

  return (
    <section className="w-full bg-[#f7f7f8] text-black pt-20 pb-24 px-4 lg:px-10">
      
      {/* Huge Title */}
      <div className="mb-16">
        <h2 className="text-[6rem] md:text-[8rem] font-bold tracking-tighter leading-none flex items-start text-[#111]">
          Get help
          <span className="text-xl md:text-2xl font-mono font-medium ml-2 mt-4 tracking-normal">
            (4)
          </span>
        </h2>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-16">
        
        {items.map((item, index) => (
          <div key={index} className="flex flex-col w-full">
            {/* Header */}
            <div className="text-[10px] font-mono text-[#333] tracking-wide mb-2 uppercase">
              {item.header}
            </div>
            <div className="w-full h-[1px] bg-black/20 mb-6"></div>

            {/* Title / Description */}
            <p className="text-[22px] sm:text-[24px] md:text-[26px] leading-[1.15] tracking-tight text-[#333] mb-8 pr-4">
              {item.title}
            </p>

            {/* Example Box */}
            <div className="flex items-start gap-2 mb-10 text-[9px] font-mono text-[#555] tracking-widest uppercase">
              <div className="w-1.5 h-1.5 bg-black mt-[3px] shrink-0"></div>
              <span className="leading-snug">{item.example}</span>
            </div>

            {/* Button */}
            <Link 
              href="#" 
              className="mt-auto w-full flex items-center justify-center border border-black/80 rounded-full py-2.5 text-[13px] font-medium text-black hover:bg-[#EAEAEA] transition-colors"
            >
              {item.buttonText}
            </Link>
          </div>
        ))}

      </div>

    </section>
  );
}
