import "server-only";
import slugify from "slugify";

export function generateSlug({ id, title }: { id: string; title: string }) {
  if (title === "") return null;

  const baseSlug = slugify(title, { lower: true, strict: true });
  const slug = `${baseSlug}-${id.slice(-12).toLowerCase()}`;

  return slug;
}
