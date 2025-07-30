"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

import { useTRPC } from "@/trpc/client";
import UpdateArticleForm from "@/components/Forms/UpdateArticleForm";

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

  const { status, contentHtml } = data;

  // Determine if there are unpublished changes
  const hasDraftChanges = data.liveRevisionId !== data.draftRevisionId;

  return (
    <UpdateArticleForm
      initialData={{ id, status, contentHtml, hasDraftChanges }}
    />
  );
}
