import BlogHeader from "@/components/LandingPage/BlogHeader";
import Hero from "@/components/LandingPage/Hero";
import LatestNews from "@/components/LandingPage/LatestNews";
import LatestPublications from "@/components/LandingPage/LatestPublications";
import Footer from "@/components/LandingPage/Footer";

export default function Home() {
  return (
    <>
      <BlogHeader />
      <main>
        <Hero />
        <LatestNews />
        <LatestPublications />
      </main>
      <Footer />
    </>
  );
}
