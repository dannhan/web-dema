"use client";

import Link from "next/link";
import { toast } from "sonner";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import { ArrowLeftIcon, Send } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import ArticleFormFields from "@/components/Forms/ArticleFormFields";
import { articleFormSchema } from "@/components/Forms/schema";
import { useDebounce } from "@/hooks/useDebounce";
import RevisionHistory from "@/components/RevisionHistory";

type ArticleData = {
  id: string;
  status: "draft" | "published" | "archived";
  contentHtml: string | null | undefined;
  hasDraftChanges: boolean;
};

type Props = {
  initialData?: ArticleData;
};

export default function ArticleEditor({ initialData }: Props) {
  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const [article, setArticle] = useState<ArticleData | undefined>(initialData);

  const form = useForm<z.infer<typeof articleFormSchema>>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      contentHtml: initialData?.contentHtml ?? "",
    },
  });

  const { mutate: create, isPending: isCreating } = useMutation(
    trpc.articles.create.mutationOptions({
      onSuccess: (data) => {
        toast.success("Draft created!");
        const queryKey = trpc.articles.getById.queryOptions({
          id: data.id,
        }).queryKey;
        queryClient.setQueryData(queryKey, {
          ...data,
          liveRevision: null,
          draftRevision: null,
        });

        setArticle({ ...data, hasDraftChanges: true } as ArticleData);
        router.replace(`/admin/articles/${data.id}/edit`);
        queryClient.invalidateQueries(trpc.articles.getAll.queryOptions());
      },
      onError: (err) => toast.error(err.message || "Failed to create draft."),
    }),
  );

  const { mutate: update, isPending: isUpdating } = useMutation(
    trpc.articles.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(
          trpc.articles.getById.queryOptions({ id: article!.id }),
        );
        toast.success("Draft saved!");
      },
      onError: (err) => toast.error(err.message || "Failed to save draft."),
    }),
  );

  const { mutate: publish, isPending: isPublishing } = useMutation(
    trpc.articles.publish.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(trpc.articles.getAll.queryOptions());
        queryClient.invalidateQueries(
          trpc.articles.getById.queryOptions({ id: article!.id }),
        );
        router.push("/admin/articles");
        toast.success("Article published successfully!");
      },
      onError: (err) => toast.error(err.message || "Failed to publish."),
    }),
  );

  // --- AUTOSAVE LOGIC ---
  const watchedContent = useWatch({
    control: form.control,
    name: "contentHtml",
  });
  const debouncedContent = useDebounce(watchedContent, 2000);

  useEffect(() => {
    if (debouncedContent.trim() === (initialData?.contentHtml ?? "")) return;

    if (!article) {
      create({ contentHtml: debouncedContent });
    } else {
      update({ id: article.id, contentHtml: debouncedContent });
    }
  }, [debouncedContent, article, initialData, create, update]);
  // --- END AUTOSAVE LOGIC ---

  const isPending = isCreating || isUpdating || isPublishing;

  return (
    <Form {...form}>
      <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
        <div className="flex h-10 items-center justify-between">
          <Button variant="outline" asChild>
            <Link href="/admin/articles">
              <ArrowLeftIcon />
              Back
            </Link>
          </Button>
          <div className="flex items-center gap-4">
            {isCreating || isUpdating ? (
              <span className="text-sm text-muted-foreground">Saving...</span>
            ) : null}
            {article && (
              <div className="flex items-center gap-2">
                <RevisionHistory articleId={article.id} />
                <Button
                  type="button"
                  onClick={() => publish({ id: article.id })}
                  disabled={isPending || !article.hasDraftChanges}
                >
                  <Send />
                  {isPublishing ? "Publishing..." : "Publish Changes"}
                </Button>
              </div>
            )}
          </div>
        </div>
        <ArticleFormFields />
      </form>
    </Form>
  );
}
