import { notFound } from "next/navigation";

import { BERITA_INFORMASI } from "@/components/Nav/Content/content";

import { Separator } from "@/components/ui/separator";
import BackButton from "@/components/Common/BackButton";
import PageSelect from "@/components/Common/PageSelect";
import Search from "@/components/Common/Search";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

type Props = { params: Promise<{ tag?: string[] }> };

export function generateStaticParams() {
  const params = BERITA_INFORMASI.map(({ href }) => ({
    tag: [href.split("/")[2]],
  }));

  return [{ tag: [] }, ...params];
}

export default async function BeritaListPage(props: Props) {
  const params = await props.params;

  const tag = params.tag?.[0];
  const kajian = tag
    ? BERITA_INFORMASI.find((item) => item.href.endsWith(tag))
    : null;

  if (kajian === undefined) return notFound();
  const title = kajian?.title ?? "Berita dan Informasi";

  return (
    <MaxWidthWrapper className="pt-8 pb-16">
      <main>
        <BackButton />
        <div className="flex flex-col justify-between gap-6 pt-8 pb-3 sm:flex-row md:items-center">
          <h1 className="text-3xl leading-tight font-bold md:text-4xl">
            {title}
          </h1>
          <div className="flex gap-4">
            <div className="w-full sm:w-68">
              <Search placeholder="Cari Berita" />
            </div>
            <PageSelect
              placeholder="Kategori Berita"
              items={BERITA_INFORMASI.map(({ title, href }) => ({
                title,
                href,
              }))}
            />
          </div>
        </div>
        <Separator />
        <section className="mb-48 flex min-h-[20vh] items-center justify-center text-muted-foreground">
          <p>No Result Found.</p>
        </section>
      </main>
    </MaxWidthWrapper>
  );
}
