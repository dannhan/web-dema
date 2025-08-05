import Footer from "@/components/LandingPage/Footer";
import BlogHeader from "@/components/LandingPage/BlogHeader";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BlogHeader />
      <div className="h-[72px]" />
      {children}
      <Footer />
    </>
  );
}
