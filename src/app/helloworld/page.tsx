import { caller } from "@/trpc/server";

export default async function Page() {
  const data = await caller.articles.getAll();

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
