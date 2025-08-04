import Image from "next/image";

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
          {newsData.map((item) => (
            <Card
              key={item.id}
              className={cn(
                "flex flex-col overflow-hidden rounded-sm border-none p-0",
                item.imagePosition === "left"
                  ? "md:flex-row"
                  : "md:flex-row-reverse",
              )}
            >
              <div className="relative h-60 w-full flex-shrink-0 md:h-auto md:w-72">
                <Image
                  src={item.imageSrc || "/placeholder.svg"}
                  alt={item.imageAlt}
                  width={285}
                  height={285}
                  className={cn(
                    "h-full w-full object-cover",
                    item.imagePosition === "left"
                      ? "md:rounded-l-lg"
                      : "md:rounded-r-lg",
                  )}
                />
              </div>
              <div className="flex-1 p-6">
                <div className="mb-4 flex h-5 items-center space-x-3 text-sm">
                  <Badge className="py-0.5 text-sm">{item.badgeText}</Badge>
                  <Separator orientation="vertical" className="h-full" />
                  <span className="text-sm text-muted-foreground/80">
                    {item.date}
                  </span>
                </div>
                <h3 className="mb-4 text-2xl font-bold">{item.title}</h3>
                <p className="leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button size="lg" className="h-13 px-8 text-base">
            Lihat Semua Berita
          </Button>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
