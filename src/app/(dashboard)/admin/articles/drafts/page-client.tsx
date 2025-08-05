"use client";

import { Suspense } from "react";
import Link from "next/link";

import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { useTRPC } from "@/trpc/client";
import { useCreateArticleModal } from "@/components/Modals/CreateArticleModal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/DataTable";
import DataTableColumnHeader from "@/components/DataTable/DataTableColumnHeader";
import DeleteArticleForm from "@/components/Forms/DeleteArticleDraftForm";
import LayoutLoader from "@/components/Common/LayoutLoader";

//  TODO:
// - Add a Skeleton or Spinner While Loading
// - Suggest Adding Pagination, Search, Filter Next
export default function PageClient() {
  const queryClient = useQueryClient();
  const trpc = useTRPC();
  const { data: drafts, isSuccess: isDraftsSuccess } = useQuery(
    trpc.articles.drafts.getAll.queryOptions(),
  );

  const { CreateArticleModal, setShowModal } = useCreateArticleModal();

  const columns: ColumnDef<NonNullable<typeof drafts>[number]>[] = [
    {
      id: "no",
      accessorKey: "position",
      enableSorting: false,
      enableHiding: false,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="No." />
      ),
      cell: ({ row }) => (
        <Badge
          variant="outline"
          className="truncate bg-muted/40 text-center font-medium"
        >
          {row.index + 1}
        </Badge>
      ),
      meta: {
        headerClassName:
          "flex h-[50px] w-full max-w-[50px] items-center justify-center",
        cellClassName: "w-10 p-2.5 text-center",
      },
    },
    {
      accessorKey: "title",
      header: "Title",
      cell: ({ row }) => {
        const title = row.getValue("title") as string;
        return title === "" ? (
          <span className="text-muted-foreground">Untitled</span>
        ) : (
          title
        );
      },
    },
    {
      accessorKey: "type",
      header: "Type",
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = row.getValue("status") as string;
        return <span className="capitalize">{status}</span>;
      },
    },
    {
      accessorKey: "createdAt",
      header: "Created",
      cell: ({ row }) => {
        const date = row.getValue("createdAt") as number;
        return format(new Date(date), "PPP");
      },
    },
    {
      id: "actions",
      header: "Actions",
      meta: { cellClassName: "w-10 py-0 text-center" },
      cell: ({ row }) => {
        const drafts = row.original;
        const draftRevisionId = drafts.draftRevisionId!;

        queryClient.setQueryData(
          trpc.articles.drafts.getById.queryKey({ id: draftRevisionId }),
          drafts,
        );

        return (
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link
                href={`?edit=${draftRevisionId}`}
                onNavigate={() => setShowModal(true)}
              >
                Edit
              </Link>
            </Button>
            <DeleteArticleForm articleId={drafts.id} />
          </div>
        );
      },
    },
  ];

  return isDraftsSuccess ? (
    <>
      <Suspense>
        <CreateArticleModal />
      </Suspense>
      <DataTable data={drafts} columns={columns} />
    </>
  ) : (
    <LayoutLoader className="h-80" />
  );
}
