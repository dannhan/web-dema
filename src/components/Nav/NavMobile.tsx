"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";

import { ChevronDown, Menu, SearchIcon, X } from "lucide-react";
import { type NavItemChild, type NavItemChildren } from "./Content/content";

import { navItems } from "./Nav";

import { cn } from "@/lib/utils";
import ModeSwitcher from "@/components/Common/ModeSwitcher";

import { AnimatedSizeContainer } from "./AnimatedSizeContainer";
import {
  DubAnalyticsIcon,
  DubApiIcon,
  DubLinksIcon,
  DubPartnersIcon,
} from "./icons";

const specialIcons: Record<string, ReactNode> = {
  "Dub Links": (
    <div className="flex size-5 items-center justify-center rounded bg-orange-400">
      <DubLinksIcon className="size-3 text-orange-900" />
    </div>
  ),
  "Dub Partners": (
    <div className="flex size-5 items-center justify-center rounded bg-violet-400">
      <DubPartnersIcon className="size-3 text-violet-900" />
    </div>
  ),
  "Dub Analytics": (
    <div className="flex size-5 items-center justify-center rounded bg-green-400">
      <DubAnalyticsIcon className="size-3 text-green-900" />
    </div>
  ),
  "Dub API": (
    <div className="flex size-5 items-center justify-center rounded bg-neutral-400">
      <DubApiIcon className="size-3 text-neutral-900" />
    </div>
  ),
};

export function NavMobile() {
  const [open, setOpen] = useState(false);
  // prevent body scroll when modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  return (
    <div
      className={cn(
        "fixed top-0 right-0 z-40 flex h-18 items-center gap-4 p-2.5 lg:hidden",
      )}
    >
      <div className="ml-auto flex items-center gap-6">
        <SearchIcon className="size-4 text-primary" />
        <ModeSwitcher />
      </div>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "z-30 rounded-full p-2 transition-colors duration-200 hover:bg-neutral-200 focus:outline-none active:bg-neutral-300 dark:hover:bg-white/20 dark:active:bg-white/30",
          open && "hover:bg-neutral-100 active:bg-neutral-200",
        )}
      >
        {open ? (
          <X className="h-5 w-5 text-neutral-600 dark:text-white/70" />
        ) : (
          <Menu className="h-5 w-5 text-neutral-600 dark:text-white/70" />
        )}
      </button>
      <nav
        className={cn(
          "fixed inset-0 z-20 hidden max-h-screen w-full overflow-y-auto bg-background px-5 py-16 lg:hidden dark:text-white/70",
          open && "block",
        )}
      >
        <ul className="grid divide-y divide-neutral-200 dark:divide-white/[0.15]">
          {navItems.map(({ name, href, childItems }, idx) => (
            <MobileNavItem
              key={idx}
              name={name}
              href={href}
              childItems={childItems}
              setOpen={setOpen}
            />
          ))}
        </ul>
      </nav>
    </div>
  );
}

const MobileNavItem = ({
  name,
  href,
  childItems,
  setOpen,
}: {
  name: string;
  href?: string;
  childItems?: NavItemChildren;
  setOpen: (open: boolean) => void;
}) => {
  const [expanded, setExpanded] = useState(false);

  if (childItems) {
    return (
      <li className="py-3">
        <AnimatedSizeContainer
          height
          transition={{ type: "tween", duration: 0.2 }}
        >
          <button
            className="flex w-full justify-between"
            onClick={() => setExpanded(!expanded)}
          >
            <p className="font-semibold">{name}</p>
            <ChevronDown
              className={cn(
                "h-5 w-5 text-neutral-500 transition-all dark:text-white/50",
                expanded && "rotate-180",
              )}
            />
          </button>
          {expanded && (
            <div className="grid grid-cols-1 gap-4 overflow-hidden py-4">
              {childItems.map((item, idx) =>
                "items" in item ? (
                  <div key={idx} className="grid grid-cols-1 gap-3">
                    <span className="text-xs font-medium text-neutral-500 uppercase dark:text-white/50">
                      {item.label}
                    </span>
                    {item.items.map((childItem, childIdx) => (
                      <ChildItem
                        key={childIdx}
                        item={childItem}
                        setOpen={setOpen}
                        size="small"
                      />
                    ))}
                  </div>
                ) : (
                  <ChildItem key={idx} item={item} setOpen={setOpen} />
                ),
              )}
            </div>
          )}
        </AnimatedSizeContainer>
      </li>
    );
  }

  if (!href) {
    return null;
  }

  return (
    <li className="py-3">
      <Link
        href={href}
        onClick={() => setOpen(false)}
        className="flex w-full font-semibold capitalize"
      >
        {name}
      </Link>
    </li>
  );
};

const ChildItem = ({
  item: { title, description, href, icon: Icon },
  setOpen,
  size = "normal",
}: {
  item: NavItemChild;
  setOpen: (open: boolean) => void;
  size?: "normal" | "small";
}) => {
  const SpecialIcon = specialIcons?.[title];

  return (
    <Link
      href={href}
      onClick={() => setOpen(false)}
      className="flex w-full items-center gap-3"
    >
      <div
        className={cn(
          "flex size-10 min-w-10 items-center justify-center rounded-lg border border-neutral-200 bg-gradient-to-t from-neutral-100",
          "shrink-0 rounded-md border border-neutral-200 bg-white/50 p-2.5 dark:border-white/20 dark:bg-white/10",
          size === "small" && "size-8",
        )}
      >
        {SpecialIcon ?? (
          <Icon
            className={cn(
              "size-5 text-neutral-700 grayscale dark:text-muted-foreground",
              size === "small" && "size-4",
            )}
          />
        )}
      </div>
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-medium dark:text-foreground">{title}</h2>
        </div>
        {description && (
          <p className="line-clamp-1 text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </Link>
  );
};
