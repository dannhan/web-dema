import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { format } from "date-fns";
import { id } from "date-fns/locale";
import sanitizeHtml from "sanitize-html";

import { caller } from "@/trpc/server";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";

type BlogPageProps = { params: Promise<{ slug: string }> };
export default async function BlogPage(props: BlogPageProps) {
  const { slug } = await props.params;
  const article = await caller.articles.getBySlug({ slug: slug });

  if (!article || !article.liveRevision) {
    return notFound();
  }

  const { title, subtitle, contentHtml, updatedAt } = article.liveRevision;
  const { coverImageUrl } = article;

  const cleanHtml = sanitizeHtml(contentHtml);

  return (
    <MaxWidthWrapper className="max-w-4xl pt-8 pb-16">
      <main>
        <div>
          <Button
            variant="ghost"
            size="lg"
            className="cursor-pointer text-muted-foreground hover:bg-transparent hover:text-foreground has-[>svg]:px-0 dark:hover:bg-transparent"
            asChild
          >
            <Link href="/">
              <ArrowLeftIcon />
              Back to Home
            </Link>
          </Button>

          <h1 className="pt-8 pb-2 text-3xl leading-tight font-bold md:text-4xl">
            {title}
          </h1>
          <p className="hidden">{subtitle}</p>
          <div className="pb-6 text-sm text-muted-foreground">
            <time dateTime={updatedAt.toISOString()}>
              {format(updatedAt, "eeee, dd MMMM yyyy", { locale: id })}
            </time>
          </div>

          <div className="relative hidden h-[40vh] min-h-[300px] w-full py-2">
            {coverImageUrl ? (
              <Image
                src={coverImageUrl}
                alt={title}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="h-full w-full" />
            )}
          </div>
        </div>

        <article
          className="prose prose-lg max-w-full dark:prose-invert prose-headings:font-bold prose-a:text-primary hover:prose-a:underline"
          dangerouslySetInnerHTML={{ __html: cleanHtml }}
        />
      </main>
    </MaxWidthWrapper>
  );
}
