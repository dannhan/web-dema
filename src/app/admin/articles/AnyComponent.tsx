"use client";

import Link from "next/link";
import type { Article } from "@/server/db/schema";

import { Button } from "@/components/ui/button";
import DeleteArticleForm from "@/components/Forms/DeleteArticleForm";

export default function AnyComponent({ article }: { article: Article }) {
  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" asChild>
        <Link href={`articles/${article.slug}/edit`}>Edit</Link>
      </Button>
      <DeleteArticleForm articleId={article.id} />
    </div>
  );
}
