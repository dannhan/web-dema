import { Suspense } from "react";

import { Separator } from "@/components/ui/separator";
import Search from "@/components/Common/Search";

type Props = {
  title: string;
  searchPlaceholder: string;
};

export default function PageHeader({ title, searchPlaceholder }: Props) {
  return (
    <>
      <div className="flex flex-col justify-between gap-6 pt-8 pb-3 sm:flex-row md:items-center">
        <h1 className="text-3xl leading-tight font-bold md:text-4xl">
          {title}
        </h1>
        <div className="w-full sm:w-80">
          <Suspense>
            <Search placeholder={searchPlaceholder} />
          </Suspense>
        </div>
      </div>
      <Separator />
    </>
  );
}
