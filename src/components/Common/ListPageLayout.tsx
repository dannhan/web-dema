import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

type Props = {
  children: React.ReactNode;
};

export default function ListPageLayout({ children }: Props) {
  return (
    <MaxWidthWrapper className="pt-8 pb-16">
      <main>{children}</main>
    </MaxWidthWrapper>
  );
}
