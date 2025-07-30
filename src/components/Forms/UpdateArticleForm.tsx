"use client";

import Link from "next/link";
import { toast } from "sonner";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { ArrowLeftIcon, SaveIcon, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import ArticleFormFields from "./ArticleFormFields";
import { articleFormSchema } from "./schema";

// A type for the initial data, which now includes revision details
type InitialData = {
  id: string;
  status: "draft" | "published" | "archived";
  contentHtml: string | null | undefined;
  hasDraftChanges: boolean;
};

type Props = {
  initialData: InitialData;
};

export default function UpdateArticleForm({ initialData }: Props) {
  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof articleFormSchema>>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      contentHtml: initialData.contentHtml ?? "",
    },
  });

  const { mutate: update, isPending: isUpdating } = useMutation(
    trpc.articles.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(
          trpc.articles.getById.queryOptions({ id: initialData.id }),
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
          trpc.articles.getById.queryOptions({ id: initialData.id }),
        );
        router.push("/admin/articles");
        toast.success("Article published successfully!");
      },
      onError: (err) => toast.error(err.message || "Failed to publish."),
    }),
  );

  const isPending = isUpdating || isPublishing;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) =>
          update({ ...values, id: initialData.id }),
        )}
        className="space-y-6"
      >
        <div className="flex justify-between">
          <Button variant="outline" asChild>
            <Link href="/admin/articles">
              <ArrowLeftIcon />
              Back
            </Link>
          </Button>
          <div className="flex gap-2">
            <Button
              type="submit"
              variant="outline"
              disabled={
                isPending ||
                form.watch("contentHtml").trim() ===
                  (initialData.contentHtml ?? "")
              }
            >
              <SaveIcon />
              {isUpdating ? "Saving..." : "Save Draft"}
            </Button>
            <Button
              type="button"
              onClick={() => publish({ id: initialData.id })}
              disabled={isPending || !initialData.hasDraftChanges}
            >
              <Send />
              {isPublishing ? "Publishing..." : "Publish Changes"}
            </Button>
          </div>
        </div>
        <ArticleFormFields />
      </form>
    </Form>
  );
}
