"use client";

import * as React from "react";
import { useTheme } from "next-themes";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ModeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme();
  const [checked, setChecked] = React.useState(resolvedTheme === "dark");

  return (
    <div className="flex items-center">
      <Sun className="mr-2 hidden h-[1.2rem] w-[1.2rem] text-foreground/80 transition-colors sm:inline md:hidden lg:inline dark:text-foreground/40" />
      <label className="inline-flex cursor-pointer items-center">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={() => {
            setChecked(!checked);
            setTheme(resolvedTheme === "dark" ? "light" : "dark");
          }}
        />
        <div
          className={cn(
            "peer relative box-content h-6 w-11 rounded-full bg-primary shadow-[0_0.5rem_1rem_-0.5rem] shadow-primary",
            "peer-focus:outline-none after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-primary after:shadow-[inset_44px_0px_0px_0px_white] after:transition-all after:content-['']",
            "dark:after:translate-x-full dark:after:bg-primary dark:after:[box-shadow:inset_-8px_0px_0px_0px_white]",
          )}
        ></div>
      </label>
      <Moon className="ml-2 hidden h-[1.2rem] w-[1.2rem] text-foreground/40 transition-colors sm:inline md:hidden lg:inline dark:text-foreground/80" />
    </div>
  );
}
