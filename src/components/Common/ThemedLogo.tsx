"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import type { ImageProps } from "next/image";

type ThemedLogoProps = Omit<ImageProps, "src" | "alt"> & {
  alt: string;
};

// TODO: fix hydration error
export default function ThemedLogo(props: ThemedLogoProps) {
  const { resolvedTheme } = useTheme();
  const logoSrc = resolvedTheme === "light" ? "/logo.png" : "/logo-dark.png";

  return <Image {...props} src={logoSrc} alt={props.alt} />;
}
