"use client";

import Link from "next/link";

import { toast } from "sonner";
import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTRPC } from "@/trpc/client";
import { useQueryClient, useMutation } from "@tanstack/react-query";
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
        onSubmit={form.handleSubmit((values) => mutate(values))}
        className="space-y-6"
      >
        <div className="flex justify-between">
          <Button variant="outline" asChild>
            <Link href="/admin/articles">
              <ArrowLeftIcon />
              Kembali
            </Link>
          </Button>
          <Button
            type="submit"
            disabled={isPending || form.watch("contentJson") === ""}
          >
            <SaveIcon />
            {isPending ? "Menyimpan..." : "Simpan"}
          </Button>
        </div>
        <ArticleFormFields />
      </form>
    </Form>
  );
}
