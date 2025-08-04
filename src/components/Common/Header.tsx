import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";
import ThemedLogo from "@/components/Common/ThemedLogo";

type Props = React.PropsWithChildren<{ className?: string }>;
export default function Header({ className, children }: Props) {
  return (
    <header className={cn("w-full border-b py-2", className)}>
      <MaxWidthWrapper className="flex">
        <Link href="/" className="mr-5 py-2 pr-5">
          <ThemedLogo height={40} width={104} alt="DEMA UIN Walisongo Logo" />
        </Link>
        {children}
      </MaxWidthWrapper>
    </header>
  );
}
