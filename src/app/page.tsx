import BlogHeader from "@/components/LandingPage/BlogHeader";
import Hero from "@/components/LandingPage/Hero";
import LatestNews from "@/components/LandingPage/LatestNews";
import LatestStudies from "@/components/LandingPage/LatestStudies";
import Footer from "@/components/LandingPage/Footer";

export default function Home() {
  return (
    <>
      <BlogHeader />
      <main>
        <Hero />
        <LatestNews />
        <LatestStudies />
      </main>
      <Footer />
    </>
  );
}
