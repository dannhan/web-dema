"use client";

import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "@/trpc/client";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function RevisionHistory({ articleId }: { articleId: string }) {
  const trpc = useTRPC();
  const { data: revisions, isSuccess } = useQuery(
    trpc.articles.getRevisions.queryOptions({ id: articleId }),
  );

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Revision History</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Revision History</SheetTitle>
          <SheetDescription>
            Here you can see all the past versions of this article.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 py-4">
          {isSuccess &&
            revisions.map((revision) => (
              <div key={revision.id} className="rounded-md border p-4">
                <p className="text-sm font-medium">
                  {revision.name || "Autosaved Draft"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {format(new Date(revision.createdAt), "PPP p")}
                </p>
              </div>
            ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
