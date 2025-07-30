"use client";

import { z } from "zod/v4";
import { useFormContext } from "react-hook-form";

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { MinimalTiptapEditor } from "@/components/ui/minimal-tiptap";

import { articleFormSchema } from "./schema";

export default function ArticleFormFields() {
  const form = useFormContext<z.infer<typeof articleFormSchema>>();

  return (
    <FormField
      control={form.control}
      name="contentJson"
      render={({ field }) => (
        // FormItem applies a "grid" layout by default, which causes overflow issues with Tiptap editor.
        // We override it with "block" here to ensure the editor stretches correctly without breaking layout.
        <FormItem className="block">
          <FormLabel className="sr-only">Content</FormLabel>
          <FormControl>
            <MinimalTiptapEditor
              value={field.value}
              onChange={field.onChange}
              className="font-merriweather w-full border-border focus-within:border-ring focus-within:ring-[2px] focus-within:ring-ring/50"
              placeholder="Start writing here..."
              editorContentClassName="p-5"
              output="html"
              autofocus={true}
              editable={true}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
