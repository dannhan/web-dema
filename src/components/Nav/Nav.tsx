"use client";

import { PropsWithChildren, SVGProps, useId } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { LayoutGroup } from "framer-motion";
import { SearchIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/useScroll";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";
import ThemedLogo from "@/components/Common/ThemedLogo";
import ModeSwitcher from "@/components/Common/ModeSwitcher";

import StudyContent from "./Content/StudyContent";
import NewsContent from "./Content/NewsContent";
import AboutContent from "./Content/AboutContent";
import ActivityContent from "./Content/ActivityContent";

import {
  BERITA_INFORMASI,
  KAJIAN_BEM,
  PROFIL_BEM_UNIVERSITAS,
  PROGRAM_KEGIATAN,
} from "./Content/content";

export const navItems = [
  {
    name: "Kajian",
    content: StudyContent,
    childItems: KAJIAN_BEM,
    segments: ["/kajian"],
  },
  {
    name: "Berita",
    content: NewsContent,
    childItems: BERITA_INFORMASI,
    segments: ["/berita"],
  },
  {
    name: "Tentang Kami",
    content: AboutContent,
    childItems: PROFIL_BEM_UNIVERSITAS,
    segments: ["/tentang-kami"],
  },
  {
    name: "Kegiatan",
    content: ActivityContent,
    childItems: PROGRAM_KEGIATAN,
    segments: ["/kegiatan"],
  },
  {
    name: "Advokasi",
    href: "/advokasi",
    segments: ["/advokasi"],
  },
];

const navItemClassName = cn(
  "relative group/item flex items-center rounded-md px-4 py-2 text-sm rounded-lg font-medium text-neutral-700 hover:text-neutral-900 transition-colors",
  "dark:text-white/90 dark:hover:text-white",
  "hover:bg-neutral-900/5 dark:hover:bg-white/10",
  "data-[active=true]:bg-neutral-900/5 dark:data-[active=true]:bg-white/10",

  // Hide active state when another item is hovered
  "group-has-[:hover]:data-[active=true]:[&:not(:hover)]:bg-transparent",
);

export function Nav({
  maxWidthWrapperClassName,
}: {
  maxWidthWrapperClassName?: string;
}) {
  const layoutGroupId = useId();

  const scrolled = useScroll(40);
  const pathname = usePathname();

  return (
    <LayoutGroup id={layoutGroupId}>
      <div className={cn(`fixed inset-x-0 top-0 z-30 w-full transition-all`)}>
        {/* Scrolled background */}
        <div
          className={cn(
            "absolute inset-0 block border-b border-transparent transition-all",
            scrolled && "border-border bg-background/75 backdrop-blur-lg",
          )}
        />
        <MaxWidthWrapper className={cn("relative", maxWidthWrapperClassName)}>
          <div className="flex h-18 items-center">
            <Link href="/" className="mr-5 py-2 pr-5">
              <ThemedLogo height={40} width={104} alt="Logo" />
            </Link>

            <NavigationMenuPrimitive.Root
              delayDuration={0}
              className="relative hidden lg:block"
            >
              <NavigationMenuPrimitive.List className="group relative z-0 flex">
                {navItems.map(({ name, href, segments, content: Content }) => {
                  const isActive = segments.some((segment) =>
                    pathname?.startsWith(segment),
                  );
                  return (
                    <NavigationMenuPrimitive.Item key={name}>
                      <WithTrigger trigger={!!Content}>
                        {href !== undefined ? (
                          <Link
                            id={`nav-${href}`}
                            href="#"
                            className={navItemClassName}
                            data-active={isActive}
                          >
                            {name}
                          </Link>
                        ) : (
                          <button
                            className={navItemClassName}
                            data-active={isActive}
                          >
                            {name}
                            <AnimatedChevron className="ml-1.5 size-2.5 text-muted-foreground" />
                          </button>
                        )}
                      </WithTrigger>

                      {Content && (
                        <NavigationMenuPrimitive.Content className="absolute top-0 left-0 data-[motion=from-end]:animate-enter-from-right data-[motion=from-start]:animate-enter-from-left data-[motion=to-end]:animate-exit-to-right data-[motion=to-start]:animate-exit-to-left">
                          <Content />
                        </NavigationMenuPrimitive.Content>
                      )}
                    </NavigationMenuPrimitive.Item>
                  );
                })}
              </NavigationMenuPrimitive.List>
              <div className="absolute top-full left-0 mt-5">
                <NavigationMenuPrimitive.Viewport
                  className={cn(
                    "relative flex origin-[top_center] justify-start overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-md dark:border-white/[0.15] dark:bg-black",
                    "border border-border bg-background dark:bg-background",
                    "data-[state=closed]:animate-scale-out-content data-[state=open]:animate-scale-in-content",
                    "h-[var(--radix-navigation-menu-viewport-height)] w-[var(--radix-navigation-menu-viewport-width)] transition-[width,height]",
                  )}
                />
              </div>
            </NavigationMenuPrimitive.Root>

            <div className="ml-auto hidden items-center gap-6 lg:flex">
              <SearchIcon className="size-4 text-primary" />
              <ModeSwitcher />
            </div>
          </div>
        </MaxWidthWrapper>
      </div>
    </LayoutGroup>
  );
}

function AnimatedChevron(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="9"
      height="9"
      fill="none"
      viewBox="0 0 9 9"
      {...props}
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M7.278 3.389 4.5 6.167 1.722 3.389"
        className="[transform-origin:center] transition-transform duration-150 [transform-box:view-box] [vector-effect:non-scaling-stroke] group-data-[state=open]/item:-scale-y-100"
      />
    </svg>
  );
}

function WithTrigger({
  trigger,
  children,
}: PropsWithChildren<{ trigger: boolean }>) {
  return trigger ? (
    <NavigationMenuPrimitive.Trigger asChild>
      {children}
    </NavigationMenuPrimitive.Trigger>
  ) : (
    children
  );
}
