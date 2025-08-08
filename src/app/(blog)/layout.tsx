import Footer from "@/components/LandingPage/Footer";
import { Nav, NavMobile } from "@/components/Nav";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <NavMobile />
      <Nav />
      {children}
      <Footer />
    </>
  );
}
