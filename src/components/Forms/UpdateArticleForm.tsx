"use client";

import { toast } from "sonner";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import { Article } from "@/server/db/schema";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import ArticleFormFields from "./ArticleFormFields";

import { articleFormSchema } from "./schema";

// NOTE:
// might pass id or useParams for getting the initialData id, or might not even
// pass the initialData at all by using query directly here
// TODO: try use drizzle-zod package for generating the form schema

type Props = {
  initialData: Omit<Article, "createdAt" | "updatedAt" | "type">;
};
export default function UpdateArticleForm({ initialData }: Props) {
  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof articleFormSchema>>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      ...initialData,
      coverImageUrl: initialData.coverImageUrl || "",
    },
  });

  const { mutate, isPending } = useMutation(
    trpc.articles.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries(trpc.articles.getAll.queryOptions());
        queryClient.invalidateQueries(
          trpc.articles.getBySlug.queryOptions({ slug: initialData.slug }),
        );

        router.push("/admin/articles");
        toast.success("Article updated successfully!");
      },
      onError: (err) => {
        console.error("Form submission error", err);
        toast.error(err.message || "Failed to update article.");
      },
    }),
  );

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(
          async (values: z.infer<typeof articleFormSchema>) =>
            mutate({ ...values, id: initialData.id }),
        )}
        className="space-y-6 py-8"
      >
        <ArticleFormFields />
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Update Article"}
        </Button>
      </form>
    </Form>
  );
}
