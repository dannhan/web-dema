import { getCloudflareContext } from "@opennextjs/cloudflare";
import { drizzle } from "drizzle-orm/d1";

import * as schema from "@/server/db/schema";

export default async function Page() {
  const { env } = getCloudflareContext();
  const db = drizzle(env.DB, { schema });
  const data = await db.select().from(schema.articles);

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
