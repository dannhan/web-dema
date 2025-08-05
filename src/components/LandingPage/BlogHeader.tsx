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
      if (window.scrollY > 300) {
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
        "border-0 transition-transform duration-200",
        isScrolled
          ? "animate-slide-down fixed top-0 z-50 border-b bg-background shadow-sm"
          : "absolute top-0 z-10",
      )}
    >
      <nav className="hidden items-center space-x-6 text-lg md:flex md:flex-1">
        <Link
          href="/kajian"
          className="p-3.5 font-medium transition-colors hover:text-primary"
        >
          Kajian
        </Link>
        <Link
          href="/berita"
          className="p-3.5 font-medium transition-colors hover:text-primary"
        >
          Berita
        </Link>
        <Link
          href="#"
          className="p-3.5 font-medium transition-colors hover:text-primary"
        >
          Tentang Kami
        </Link>
        <Link
          href="#"
          className="p-3.5 font-medium transition-colors hover:text-primary"
        >
          Kegiatan
        </Link>
        <Link
          href="#"
          className="p-3.5 font-medium transition-colors hover:text-primary"
        >
          Advokasi
        </Link>
      </nav>
      <div className="ml-auto flex items-center gap-6">
        <SearchIcon className="size-4 text-primary" />
        <ModeSwitcher />
      </div>
    </Header>
  );
}
