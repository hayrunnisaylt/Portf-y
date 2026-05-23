import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import Projects from "@/components/projects/Projects";
import StatisticsMarquee from "@/components/statistics/StatisticsMarquee";
import Feed from "@/components/feed/Feed";
import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f9ffec] text-black selection:bg-black selection:text-white antialiased">
      {/* Üst Menü */}
      <Navbar />
      
      {/* Ana Başlık Alanı */}
      <Hero />

      {/* Projeler Alanı */}
      <Projects />

      {/* İstatistikler Kayar Yazı (Marquee) */}
      <StatisticsMarquee />

      {/* Akış (Feed) Alanı */}
      <Feed />

      {/* Hakkında (Get help / About) Alanı */}
      <About />

      {/* İletişim / Footer Alanı */}
      <Contact />
    </main>
  );
}