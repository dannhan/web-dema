import { Separator } from "@/components/ui/separator";
import Search from "@/components/Common/Search";

type Props = {
  title: string;
  searchPlaceholder: string;
};

export default function PageHeader({ title, searchPlaceholder }: Props) {
  return (
    <>
      <div className="flex flex-col justify-between gap-6 pb-3 pt-8 sm:flex-row md:items-center">
        <h1 className="text-3xl font-bold leading-tight md:text-4xl">
          {title}
        </h1>
        <div className="w-full sm:w-80">
          <Search placeholder={searchPlaceholder} />
        </div>
      </div>
      <Separator />
    </>
  );
}