import Link from "next/link";

import { Button } from "@/components/ui/button";
import AdminArticlesPageClient from "./page-client";

// TODO:
// - add feedback: empty states, loading states, success toast and error toast
// - make the ui beauty
export default function AdminArticlesPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Articles</h1>
        <Button asChild>
          <Link href="/admin/articles/create">+ New Article</Link>
        </Button>
      </div>
      <AdminArticlesPageClient />
    </div>
  );
}
