import Image from "next/image";
import Link from "next/link";
import { SearchIcon } from "lucide-react";

import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";
import { ModeSwitcher } from "@/components/Common/ModeSwitcher";

export default function Header() {
  return (
    <header className="absolute top-0 z-10 w-full border-b bg-background py-2 shadow-sm">
      <MaxWidthWrapper className="flex">
        <Link href="/" className="mr-5 py-2 pr-5">
          <Image
            width={150}
            height={40}
            src="https://placehold.co/150x40?text=DEMA+UIN"
            alt="DEMA UIN Walisongo Logo"
          />
        </Link>
        <nav className="hidden items-center space-x-6 md:flex md:flex-1">
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Kajian
          </Link>
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Berita
          </Link>
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Tentang Kami
          </Link>
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Kegiatan
          </Link>
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Advokasi
          </Link>
        </nav>
        <div className="flex items-center gap-6">
          <SearchIcon className="size-4 text-primary" />
          <ModeSwitcher />
        </div>
      </MaxWidthWrapper>
    </header>
  );
}
