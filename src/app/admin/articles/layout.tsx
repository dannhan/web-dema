import Header from "@/components/Common/Header";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";
import ModeSwitcher from "@/components/Common/ModeSwitcher";
import AdminNav from "./layout-nav-client";

type Props = { children: React.ReactNode };

export default async function Layout(props: Props) {
  return (
    <>
      <Header className="sticky top-0 z-50 w-full bg-background shadow-sm">
        <div className="flex-grow" />
        <ModeSwitcher />
      </Header>
      <MaxWidthWrapper className="min-h-screen">
        <AdminNav>{props.children}</AdminNav>
      </MaxWidthWrapper>
    </>
  );
}
