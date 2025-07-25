import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

type Props = { children: React.ReactNode };

export default async function Layout(props: Props) {
  return <MaxWidthWrapper>{props.children}</MaxWidthWrapper>;
}
