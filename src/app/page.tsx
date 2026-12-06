import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Desktop } from "@/components/Desktop";
import { LibrarySearch } from "@/components/LibrarySearch";
import { Features } from "@/components/Features";
import { Stages } from "@/components/Stages";
import { Docs } from "@/components/Docs";
import { Install } from "@/components/Install";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Desktop />
        <LibrarySearch />
        <Features />
        <Stages />
        <Docs />
        <Install />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
