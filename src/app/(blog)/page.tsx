import Hero from "@/components/LandingPage/NewHero";
import LatestNews from "@/components/LandingPage/LatestNews";
import LatestStudies from "@/components/LandingPage/LatestStudies";

export default function Home() {
  return (
    <main>
      <Hero />
      <LatestNews />
      <LatestStudies />
    </main>
  );
}
