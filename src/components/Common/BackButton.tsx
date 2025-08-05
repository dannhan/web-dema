import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function BackButton() {
  return (
    <Button
      variant="ghost"
      size="lg"
      className="cursor-pointer text-muted-foreground hover:bg-transparent hover:text-foreground has-[>svg]:px-0 dark:hover:bg-transparent"
      asChild
    >
      <Link href="/">
        <ArrowLeftIcon />
        Back to Home
      </Link>
    </Button>
  );
}
