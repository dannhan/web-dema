import { PenSquareIcon, XIcon } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";

export default function CreateArticleModalHeader({
  onClose,
  children,
}: React.PropsWithChildren<{
  onClose?: () => void;
}>) {
  return (
    <div className="flex flex-col items-start gap-2 px-5 py-3 md:flex-row md:items-center md:justify-between">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbPage className="font-medium">Dashboard</BreadcrumbPage>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="text-foreground/90">
              <div className="flex items-center gap-2">
                <PenSquareIcon className="size-4" />
                <span>New Article</span>
              </div>
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center gap-4">
        {children}
        <Button
          type="button"
          size="icon"
          variant="ghost"
          className="hidden cursor-pointer rounded-full p-2 text-muted-foreground md:flex"
          onClick={onClose}
        >
          <XIcon className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
