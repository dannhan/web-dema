"use client";

import * as React from "react";
import { toast } from "sonner";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { useTRPC } from "@/trpc/client";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export default function DeleteArticleModal({
  articleId,
}: {
  articleId: string;
}) {
  const queryClient = useQueryClient();
  const trpc = useTRPC();
  const { mutate, isPending, isSuccess } = useMutation(
    trpc.articles.delete.mutationOptions({
      onSuccess: async () => {
        queryClient.invalidateQueries(trpc.articles.getAll.queryOptions());
        toast.success("Article deleted successfully!");
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }),
  );

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          size="sm"
          variant="destructive"
          className="ml-auto cursor-pointer"
        >
          Delete
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this
            article and remove its data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="cursor-pointer">
            Cancel
          </AlertDialogCancel>
          <Button
            onClick={() => mutate({ id: articleId })}
            disabled={isPending || isSuccess}
            variant="destructive"
            className="min-w-24 cursor-pointer"
          >
            {isPending || isSuccess ? (
              <Loader2 className="spin animate-spin" />
            ) : (
              "Continue"
            )}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
