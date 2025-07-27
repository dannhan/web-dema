"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SearchIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import Header from "@/components/Common/Header";
import ModeSwitcher from "@/components/Common/ModeSwitcher";

export default function BlogHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Header
      className={cn(
        "transition-transform duration-200",
        isScrolled
          ? "animate-slide-down fixed top-0 z-50 bg-background shadow-sm"
          : "absolute top-0 z-10",
      )}
    >
      <nav className="hidden items-center space-x-6 text-lg md:flex md:flex-1">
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
    </Header>
  );
}
