import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/client";
import { useConfirmationStore } from "@/store/confirmation";
import { Button } from "@/components/ui/button";

export default function DeleteArticleDraftForm({
  articleId,
}: {
  articleId: string;
}) {
  const { openConfirmation } = useConfirmationStore();
  const queryClient = useQueryClient();
  const trpc = useTRPC();
  const { mutateAsync } = useMutation(
    trpc.articles.drafts.delete.mutationOptions({
      onSuccess: async () => {
        queryClient.invalidateQueries(
          trpc.articles.drafts.getAll.queryOptions(),
        );
        toast.success("Article deleted successfully!");
      },
      onError: (error) => {
        toast.error(error.message);
      },
    }),
  );

  return (
    <Button
      size="sm"
      variant="destructive"
      className="ml-auto cursor-pointer"
      onClick={() => {
        openConfirmation({
          title: "Are you absolutely sure?",
          description:
            "This action cannot be undone. This will permanently delete this article and remove its data from our servers.",
          onAction: async () => {
            await mutateAsync({ id: articleId });
          },
        });
      }}
    >
      Delete
    </Button>
  );
}
