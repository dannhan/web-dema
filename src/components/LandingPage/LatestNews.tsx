"use client";

import Link from "next/link";
import Image from "next/image";

import { motion } from "motion/react";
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
    <section id="berita-terkini" className="relative pt-24">
      <div className="absolute -top-0 left-0 h-24 w-full bg-gradient-to-b from-primary/5 to-transparent" />
      <MaxWidthWrapper className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 pt-12"
        >
          <h2 className="text-3xl font-bold md:text-4xl">Berita Terkini</h2>
        </motion.div>

        <div className="w-full space-y-6">
          {newsData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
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
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <Button size="lg" className="h-13 px-8 text-base" asChild>
            <Link href="/berita">Lihat Semua Berita</Link>
          </Button>
        </motion.div>
      </MaxWidthWrapper>
    </section>
  );
}
