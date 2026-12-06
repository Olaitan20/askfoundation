import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { Mission } from "@/components/sections/Mission";
import { Programs } from "@/components/sections/Programs";
import { ImpactStories } from "@/components/sections/ImpactStories";
import { GetInvolved } from "@/components/sections/GetInvolved";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <ImpactStats />
        <Mission />
        <Programs />
        <ImpactStories />
        <GetInvolved />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
