import BlogHeader from "@/components/LandingPage/BlogHeader";
import Footer from "@/components/LandingPage/Footer";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <BlogHeader />
      {children}
      <Footer />
    </>
  );
}
