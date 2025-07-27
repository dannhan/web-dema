"use client";

import { toast } from "sonner";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTRPC } from "@/trpc/client";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import ArticleFormFields from "./ArticleFormFields";

import { articleFormSchema } from "./schema";

// TODO: try use drizzle-zod package for generating the form schema

export default function CreateArticleForm() {
  const router = useRouter();
  const trpc = useTRPC();
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof articleFormSchema>>({
    resolver: zodResolver(articleFormSchema),
    defaultValues: {
      title: "",
      contentJson: "",
      coverImageUrl: "",
      status: "draft",
    },
  });

  const { mutate, isPending } = useMutation(
    trpc.articles.create.mutationOptions({
      onSuccess: async () => {
        queryClient.invalidateQueries(trpc.articles.getAll.queryOptions());

        router.push("/admin/articles");
        toast.success("Article created successfully!");
      },
      onError: (err) => {
        console.error("Form submission error", err);
        toast.error(err.message || "Failed to create article.");
      },
    }),
  );

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(
          (values: z.infer<typeof articleFormSchema>) => mutate(values),
        )}
        className="space-y-6 py-8"
      >
        <ArticleFormFields />
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Create Article"}
        </Button>
      </form>
    </Form>
  );
}
