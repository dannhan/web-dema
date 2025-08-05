import Image from "next/image";
import type { ImageProps } from "next/image";
import { cn } from "@/lib/utils";

type ThemedLogoProps = Omit<ImageProps, "src" | "alt"> & { alt: string };
export default function ThemedLogo(props: ThemedLogoProps) {
  return (
    <>
      <Image
        {...props}
        className={cn(props.className, "dark:hidden")}
        src="/logo.png"
        alt={props.alt}
      />
      <Image
        {...props}
        className={cn(props.className, "hidden dark:block")}
        src="/logo-dark.png"
        alt={props.alt}
      />
    </>
  );
}
