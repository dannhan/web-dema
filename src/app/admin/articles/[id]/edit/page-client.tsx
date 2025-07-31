"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

import { useTRPC } from "@/trpc/client";
import ArticleEditor from "@/components/ArticleEditor";

export default function EditArticlePageClient() {
  const { id } = useParams<{ id: string }>();
  const trpc = useTRPC();

  const { data, isSuccess } = useQuery(
    trpc.articles.getById.queryOptions({ id }),
  );

  if (!isSuccess) {
    // TODO: Add a proper loading skeleton here
    return <div>Loading...</div>;
  }

  const hasDraftChanges = data.liveRevisionId !== data.draftRevisionId;

  return (
    <ArticleEditor
      initialData={{
        id: data.id,
        status: data.status,
        contentHtml: data.contentHtml,
        hasDraftChanges,
      }}
    />
  );
}
