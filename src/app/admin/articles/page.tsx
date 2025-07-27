import Link from "next/link";
import { SquarePenIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import AdminArticlesPageClient from "./page-client";

// TODO:
// - add feedback: empty states, loading states, success toast and error toast
// - make the ui beauty
export default function AdminArticlesPage() {
  return (
    <div className="space-y-6 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold">Dashboard</h1>
        <Button asChild>
          <Link href="/admin/articles/create">
            <SquarePenIcon /> Write Article
          </Link>
        </Button>
      </div>
      <AdminArticlesPageClient />
    </div>
  );
}
