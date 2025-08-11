import React from "react";
import { useForm } from "react-hook-form";
import { Upload } from "lucide-react";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface StoryFormData {
  title: string;
  subtitle: string;
  tags: string[];
  allowMediumToShow: boolean;
}

const PublishArticleForm: React.FC = () => {
  const form = useForm<StoryFormData>({
    defaultValues: {
      title: "",
      subtitle: "",
      tags: [],
      allowMediumToShow: false,
    },
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) => console.log(values))}
        className="mx-auto my-auto grid h-full max-w-[1080px] lg:grid-cols-2"
      >
        {/* Left side - Image upload */}
        <div className="flex flex-col gap-2 p-10">
          <h1 className="mb-4 text-lg font-semibold">Story Preview</h1>
          <div className="mb-4 border-2 border-dashed p-12 text-center">
            <Upload className="mx-auto mb-4 size-6 text-muted-foreground" />
            <p className="text-muted-foreground">
              Include a high-quality image in your story
            </p>
          </div>
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="sr-only">Enter article title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Write a preview title"
                    className="col-span-3 rounded-none border-0 border-b-2 px-0 text-xl font-bold shadow-none focus-visible:ring-0"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="subtitle"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="sr-only">
                  Enter article sub-title
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Write a preview subtitle..."
                    className="col-span-3 rounded-none border-0 border-b-2 px-0 text-2xl shadow-none focus-visible:ring-0"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
                <FormDescription>
                  <strong>Note:</strong> Changes here will affect how your story
                  appears in public places like Medium&apos;s homepage and in
                  subscribers&apos; inboxes — not the contents of the story
                  itself.
                </FormDescription>
              </FormItem>
            )}
          />
        </div>

        {/* Right side - Publishing options */}
        <div className="flex flex-col gap-2 p-10">
          <h2 className="mb-4 text-lg text-gray-700">
            Publishing to: <strong>Untitled</strong>
          </h2>
          <p className="text-[15px] leading-5">
            Add or change topics (up to 5) so readers know what your story is
            about
          </p>

          <FormField
            control={form.control}
            name="subtitle"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="sr-only">
                  Enter article sub-title
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Write a preview subtitle..."
                    className="px-4 py-5 shadow-none focus-visible:ring-0"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex gap-2 pt-4">
            <Button
              type="submit"
              className="w-fit cursor-pointer rounded-full px-6 py-2 text-white"
            >
              Publish now
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="cursor-pointer text-muted-foreground hover:bg-transparent hover:text-foreground"
            >
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};

export default PublishArticleForm;
