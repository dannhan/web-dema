"use client";

import Link from "next/link";
import { toast } from "sonner";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTRPC } from "@/trpc/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { ArrowLeftIcon, SaveIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import ArticleFormFields from "./ArticleFormFields";
import { articleFormSchema } from "./schema";

export default function CreateArticleForm() {
  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof articleFormSchema>>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: { contentHtml: "" },
  });

  const { mutate, isPending } = useMutation(
    trpc.articles.create.mutationOptions({
      onSuccess: (data) => {
        queryClient.invalidateQueries(trpc.articles.getAll.queryOptions());
        // Redirect to the new article's edit page
        router.push(`/admin/articles/${data.id}/edit`);
        toast.success("Draft created successfully!");
      },
      onError: (err) => {
        toast.error(err.message || "Failed to create draft.");
      },
    }),
  );

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) => mutate(values))}
        className="space-y-6"
      >
        <div className="flex justify-between">
          <Button variant="outline" asChild>
            <Link href="/admin/articles">
              <ArrowLeftIcon />
              Back
            </Link>
          </Button>
          <Button
            type="submit"
            disabled={isPending || form.watch("contentHtml").trim() === ""}
          >
            <SaveIcon />
            {isPending ? "Saving..." : "Save Draft"}
          </Button>
        </div>
        <ArticleFormFields />
      </form>
    </Form>
  );
}
