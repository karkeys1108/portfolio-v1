"use client";

import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import HeroSection from "./components/HeroSection";
import QuoteSection from "./components/QuoteSection";
import SkillsSection from "./components/SkillsSection";

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "var(--background-main)", color: "var(--text-main)" }}>
      <Navbar />
      <ThemeToggle />
      <HeroSection />
      <QuoteSection />
      <SkillsSection />
    </div>
  );
}

