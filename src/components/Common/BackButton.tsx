import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function BackButton() {
  return (
    <Button
      variant="ghost"
      size="lg"
      className="has-[>svg]:px-0 dark:hover:bg-transparent hover:bg-transparent text-muted-foreground hover:text-foreground cursor-pointer"
      asChild
    >
      <Link href="/">
        <ArrowLeftIcon />
        Back to Home
      </Link>
    </Button>
  );
}