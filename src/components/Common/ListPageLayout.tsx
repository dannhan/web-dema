import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

type Props = {
  children: React.ReactNode;
};

export default function ListPageLayout({ children }: Props) {
  return (
    <MaxWidthWrapper className="pb-16 pt-8">
      <main>{children}</main>
    </MaxWidthWrapper>
  );
}
