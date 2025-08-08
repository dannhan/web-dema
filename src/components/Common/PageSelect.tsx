"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  placeholder: string;
  items: { href: string; title: string }[];
};
export default function PageSelect({ placeholder, items }: Props) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Select
      value={pathname.split("/")[2] ? pathname : undefined}
      onValueChange={(value) => router.push(value)}
    >
      <SelectTrigger className="w-60 focus-visible:border-border focus-visible:ring-transparent data-[size=default]:h-10">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{placeholder}</SelectLabel>
          {items.map(({ href, title }) => {
            return (
              <SelectItem key={href} value={href} className="[&_svg]:hidden">
                {title}
              </SelectItem>
            );
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
