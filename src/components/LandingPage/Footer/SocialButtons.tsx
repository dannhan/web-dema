"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { type ReactNode } from "react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M11.999 7.377a4.623 4.623 0 1 0 0 9.248 4.623 4.623 0 0 0 0-9.248zm0 7.627a3.004 3.004 0 1 1 0-6.008 3.004 3.004 0 0 1 0 6.008z"></path>
    <path d="M16.949 6.89a1.2 1.2 0 1 0-1.199 1.201 1.2 1.2 0 0 0 1.199-1.201z"></path>
    <path d="M12 2c-2.717 0-3.056.01-4.122.06-1.065.05-1.79.217-2.428.465a4.898 4.898 0 0 0-1.772 1.153 4.902 4.902 0 0 0-1.153 1.772c-.247.637-.415 1.363-.465 2.428C2.013 8.944 2 9.283 2 12s.01 3.056.06 4.122c.05 1.065.217 1.79.465 2.428a4.898 4.898 0 0 0 1.153 1.772 4.902 4.902 0 0 0 1.772 1.153c.637.247 1.363.415 2.428.465C8.944 21.987 9.283 22 12 22s3.056-.01 4.122-.06c1.065-.05 1.79-.217 2.428-.465a4.898 4.898 0 0 0 1.772-1.153 4.902 4.902 0 0 0 1.153-1.772c.247-.637.415-1.363.465-2.428C21.987 15.056 22 14.717 22 12s-.01-3.056-.06-4.122c-.05-1.065-.217-1.79-.465-2.428a4.898 4.898 0 0 0-1.153-1.772 4.902 4.902 0 0 0-1.772-1.153c-.637-.247-1.363-.415-2.428-.465C15.056 2.013 14.717 2 12 2zm0 1.627c2.673 0 2.985.01 4.04.058.975.044 1.502.207 1.857.344.457.182.765.399 1.09.732.325.325.55.632.732 1.09.137.355.3.882.344 1.857.048 1.054.057 1.367.057 4.04s-.01 2.985-.058 4.04c-.044.975-.207 1.502-.344 1.857a3.29 3.29 0 0 1-.732 1.09c-.325.325-.632.55-1.09.732-.355.137-.882.3-1.857.344-1.054.048-1.367.057-4.04.057s-2.985-.01-4.04-.058c-.975-.044-1.502-.207-1.857-.344a3.29 3.29 0 0 1-.732-1.09c-.182-.457-.399-.765-.732-1.09-.137-.355-.3-.882-.344-1.857-.048-1.054-.057-1.367-.057-4.04s.01-2.985.058-4.04c.044-.975.207-1.502.344-1.857.182-.457.399-.765.732-1.09.325-.325.632-.55 1.09-.732.355-.137.882-.3 1.857-.344 1.054-.048 1.367-.057 4.04-.057z"></path>
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M19.633 7.997c.013.175.013.349.013.523 0 5.325-4.053 11.461-11.46 11.461-2.282 0-4.402-.661-6.186-1.809.324.037.636.05.973.05a8.07 8.07 0 0 0 5.001-1.721 4.036 4.036 0 0 1-3.767-2.793c.289.056.589.086.91.086.39 0 .774-.053 1.141-.154a4.03 4.03 0 0 1-3.23-3.953v-.05c.537.299 1.16.486 1.82.511a4.022 4.022 0 0 1-1.796-3.354c0-.748.199-1.434.548-2.032a11.457 11.457 0 0 0 8.306 4.215c-.062-.3-.1-.611-.1-.923a4.03 4.03 0 0 1 4.03-4.03c1.145 0 2.175.482 2.902 1.253a7.98 7.98 0 0 0 2.56-1.04c-.26.813-.813 1.5-1.548 1.923a8.03 8.03 0 0 0 2.31-.62-8.64 8.64 0 0 1-2.013 2.088z"></path>
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M21.593 7.203a2.506 2.506 0 0 0-1.762-1.766C18.265 5.007 12 5 12 5s-6.264.007-7.831.437a2.506 2.506 0 0 0-1.766 1.766C2.007 8.77 2 12 2 12s.007 3.23.437 4.797a2.506 2.506 0 0 0 1.766 1.766C5.736 18.993 12 19 12 19s6.264-.007 7.831-.437a2.506 2.506 0 0 0 1.766-1.766C21.993 15.23 22 12 22 12s-.007-3.23-.407-4.797zM9.546 15.581V8.419L15.818 12l-6.272 3.581z"></path>
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22 22 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202z"></path>
  </svg>
);

export default function SocialButtons() {
  const socialLinks = [
    {
      href: "https://www.instagram.com/",
      Icon: InstagramIcon,
      hoverColor:
        "hover:bg-[#E1306C] dark:hover:bg-[#E1306C] hover:border-[#E1306C]",
    },
    {
      href: "https://twitter.com/",
      Icon: TwitterIcon,
      hoverColor:
        "hover:bg-[#1DA1F2] dark:hover:bg-[#1DA1F2] hover:border-[#1DA1F2]",
    },
    {
      href: "https://www.youtube.com/",
      Icon: YoutubeIcon,
      hoverColor:
        "hover:bg-[#FF0000] dark:hover:bg-[#FF0000] hover:border-[#FF0000]",
    },
    {
      href: "https://www.facebook.com/",
      Icon: FacebookIcon,
      hoverColor:
        "hover:bg-[#1877F2] dark:hover:bg-[#1877F2] hover:border-[#1877F2]",
    },
  ];

  return (
    <div className="flex flex-wrap gap-4">
      {socialLinks.map((link, index) => (
        <SocialButton key={index} href={link.href} hoverColor={link.hoverColor}>
          <link.Icon className="size-5" />
        </SocialButton>
      ))}
    </div>
  );
}

function SocialButton({
  href,
  children,
  hoverColor,
}: {
  href: string;
  children?: ReactNode;
  hoverColor?: string;
}) {
  return (
    <Button
      asChild
      size="icon"
      variant="outline"
      className={cn(
        "border-gray-500 bg-[oklch(0.2683_0.0279_150.7681)] p-5 hover:text-primary-foreground",
        hoverColor,
      )}
    >
      <Link href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </Link>
    </Button>
  );
}
