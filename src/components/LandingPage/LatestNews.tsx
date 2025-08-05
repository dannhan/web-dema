import Link from "next/link";
import Image from "next/image";

import { format } from "date-fns";
import { id } from "date-fns/locale";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

import { newsData } from "@/lib/data/news";

export default function LatestNews() {
  return (
    <section className="pt-24">
      <MaxWidthWrapper className="flex flex-col items-center">
        <h2 className="mb-12 text-center text-4xl font-bold">Berita Terkini</h2>
        <div className="w-full space-y-6">
          {newsData.map((item, index) => (
            <Card
              key={item.id}
              className={cn(
                "flex flex-col overflow-hidden rounded-sm border-none p-0",
                index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row",
              )}
            >
              <div className="relative h-60 w-full flex-shrink-0 md:h-auto md:w-72">
                <Image
                  src={item.coverImageUrl || "/placeholder.svg"}
                  alt={item.title ?? ""}
                  width={285}
                  height={285}
                  className={cn(
                    "h-full w-full object-cover",
                    index % 2 === 0 ? "md:rounded-r-lg" : "md:rounded-l-lg",
                  )}
                />
              </div>
              <div className="flex-1 p-6">
                <div className="mb-4 flex h-5 items-center space-x-3 text-sm">
                  {item.tags?.map((tag) => (
                    <Badge key={tag} className="py-0.5 text-sm capitalize">
                      {tag}
                    </Badge>
                  ))}
                  <Separator orientation="vertical" className="h-full" />
                  <span className="text-sm text-muted-foreground/80">
                    {format(item.createdAt, "eeee, dd MMMM yyyy", {
                      locale: id,
                    })}
                  </span>
                </div>
                <h3 className="mb-4 text-2xl font-bold">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg" className="h-13 px-8 text-base" asChild>
            <Link href="/berita">Lihat Semua Berita</Link>
          </Button>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
