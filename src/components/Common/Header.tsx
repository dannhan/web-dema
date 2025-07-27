import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

type Props = React.PropsWithChildren<{ className?: string }>;
export default function Header({ className, children }: Props) {
  return (
    <header className={cn("w-full border-b py-2", className)}>
      <MaxWidthWrapper className="flex">
        <Link href="/" className="mr-5 py-2 pr-5">
          <Image
            width={150}
            height={40}
            src="https://placehold.co/150x40?text=DEMA+UIN"
            alt="DEMA UIN Walisongo Logo"
          />
        </Link>
        {children}
      </MaxWidthWrapper>
    </header>
  );
}
