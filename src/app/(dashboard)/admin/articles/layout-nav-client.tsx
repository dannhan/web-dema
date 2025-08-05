"use client";

import { Suspense } from "react";
import { useSelectedLayoutSegment } from "next/navigation";
import Link from "next/link";

import { useCreateArticleModal } from "@/components/Modals/CreateArticleModal";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AdminNav({ children }: React.PropsWithChildren) {
  const { CreateArticleModal, CreateArticleButton } = useCreateArticleModal();
  const segment = useSelectedLayoutSegment() as string;

  return (
    <div className="space-y-6 py-8">
      <Suspense>
        <CreateArticleModal />
      </Suspense>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <CreateArticleButton />
      </div>
      <Tabs value={segment}>
        <TabsList>
          <TabsTrigger value="drafts" asChild>
            <Link href="drafts">Drafts</Link>
          </TabsTrigger>
          <TabsTrigger value="published" disabled>
            <Link href="published">Published</Link>
          </TabsTrigger>
          <TabsTrigger value="archived" disabled>
            <Link href="archived">Archived</Link>
          </TabsTrigger>
        </TabsList>
      </Tabs>
      {children}
    </div>
  );
}
