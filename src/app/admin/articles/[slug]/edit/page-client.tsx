"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/client";
import UpdateArticleForm from "@/components/Forms/UpdateArticleForm";

export default function EditArticlePageClient() {
  const { slug } = useParams<{ slug: string }>();
  const trpc = useTRPC();
  const { data, isSuccess } = useQuery(
    trpc.articles.getBySlug.queryOptions({ slug }),
  );

  if (!isSuccess) return;

  const { id, title, coverImageUrl, contentJson, status } = data;

  return (
    <UpdateArticleForm
      initialData={{ id, slug, title, coverImageUrl, contentJson, status }}
    />
  );
}
