"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/client";
import CreateUpdateArticleForm from "@/components/CreateUpdateArticleForm";

export default function EditArticlePageClient() {
  const { slug } = useParams<{ slug: string }>();
  const trpc = useTRPC();
  const { data, isSuccess } = useQuery(
    trpc.articles.getBySlug.queryOptions({ slug })
  );

  if (!isSuccess) return;

  const initialData = {
    ...data,
    createdAt: new Date(data.createdAt),
    updatedAt: new Date(data.updatedAt),
  };

  return <CreateUpdateArticleForm initialData={initialData} />;
}
