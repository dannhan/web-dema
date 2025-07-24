"use client";

import { z } from "zod/v4";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTRPC } from "@/trpc/client";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import TiptapEditor from "@/components/TiptapEditor";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  summary: z.string().optional(),
  contentJson: z.string().min(1, "Content is required"),
  coverImageUrl: z.url("Invalid URL").optional().or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]),
});

type ArticleFormValues = z.infer<typeof formSchema>;

interface CreateUpdateArticleFormProps {
  initialData?: ArticleFormValues;
  onSubmitSuccess?: () => void;
}

// NOTE:
// might pass id or useParams for getting the initialData id, or might not even
// pass the initialData at all by using query directly here
export default function CreateUpdateArticleForm({
  initialData,
  onSubmitSuccess,
}: CreateUpdateArticleFormProps) {
  const router = useRouter();
  const trpc = useTRPC();

  const form = useForm<ArticleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      title: "",
      summary: "",
      contentJson: "",
      coverImageUrl: "",
      status: "draft",
    },
  });

  const createMutation = useMutation(trpc.articles.create.mutationOptions());
  const updateMutation = useMutation(trpc.articles.update.mutationOptions());

  const onSubmit = async (values: ArticleFormValues) => {
    try {
      if (initialData) {
        // TODO: update this form to also handle update
        return;
      } else {
        // Create new article
        await createMutation.mutateAsync(values);
      }

      onSubmitSuccess?.();
      router.push("/admin/articles");
    } catch (err) {
      console.error("Form submission error", err);
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Article Title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="summary"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Summary</FormLabel>
              <FormControl>
                <Textarea placeholder="Article Summary (optional)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="coverImageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cover Image URL</FormLabel>
              <FormControl>
                <Input
                  placeholder="https://example.com/image.jpg (optional)"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="published">Published</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="contentJson"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Content</FormLabel>
              <FormControl>
                <TiptapEditor content={field.value} onChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isPending}>
          {isPending
            ? "Saving..."
            : initialData
            ? "Update Article"
            : "Create Article"}
        </Button>
      </form>
    </Form>
  );
}
