import { Hero } from "@/components/Hero";
import { TerminalDemo } from "@/components/TerminalDemo";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { OutputPreview } from "@/components/OutputPreview";
import { Docs } from "@/components/Docs";
import { Install } from "@/components/Install";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* Ambient background orbs */}
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-amber/5 blur-[120px] float-orb" />
        <div
          className="absolute bottom-1/3 -right-32 w-80 h-80 rounded-full bg-green/5 blur-[100px] float-orb"
          style={{ animationDelay: "-3s" }}
        />
      </div>

      <Nav />
      <Hero />
      <TerminalDemo />
      <Features />
      <HowItWorks />
      <OutputPreview />
      <Docs />
      <Install />
      <Footer />
    </main>
  );
}
