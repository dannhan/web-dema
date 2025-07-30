"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/client";
import UpdateArticleForm from "@/components/Forms/UpdateArticleForm";

export default function EditArticlePageClient() {
  const { id } = useParams<{ id: string }>();
  const trpc = useTRPC();
  const { data, isSuccess } = useQuery(
    trpc.articles.getById.queryOptions({ id }),
  );

  if (!isSuccess) return;

  const { slug, title, coverImageUrl, contentHtml, status } = data;

  return (
    <UpdateArticleForm
      initialData={{ id, slug, title, coverImageUrl, contentHtml, status }}
    />
  );
}
