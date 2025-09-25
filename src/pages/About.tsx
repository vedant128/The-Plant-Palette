import { Header } from "@/components/Header";
import { AboutHero } from "@/components/AboutHero";
import { AboutStory } from "@/components/AboutStory";
import { AboutTestimonial } from "@/components/AboutTestimonial";
import { AboutValues } from "@/components/AboutValues";
import { AboutMission } from "@/components/AboutMission";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AboutHero />
        <AboutStory />
        <AboutTestimonial />
        <AboutValues />
        <AboutMission />
      </main>
    </div>
  );
}