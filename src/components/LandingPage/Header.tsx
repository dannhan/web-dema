import Image from "next/image";
import Link from "next/link";
import { SearchIcon } from "lucide-react";

import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

export default function Header() {
  return (
    <header className="absolute top-0 z-10 w-full border-b bg-background py-2 shadow-sm">
      <MaxWidthWrapper className="flex">
        <Link href="/" className="mr-4 py-2 pr-4">
          <Image
            width={150}
            height={40}
            src="https://placehold.co/150x40?text=DEMA+UIN"
            alt="DEMA UIN Walisongo Logo"
          />
        </Link>
        <nav className="hidden items-center space-x-8 md:flex md:flex-1">
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Tentang DEMA
          </Link>
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Program Kerja
          </Link>
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Berita & Acara
          </Link>
          <Link
            href="#"
            className="px-3.5 py-4 font-medium transition-colors hover:text-primary"
          >
            Galeri Kegiatan
          </Link>
        </nav>
        <div className="flex items-center">
          <SearchIcon className="size-4" />
        </div>
      </MaxWidthWrapper>
    </header>
  );
}
