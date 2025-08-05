"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";

import { motion } from "motion/react";
import { format } from "date-fns";
import { id } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

import { studiesData } from "@/lib/data/studies";

export default function LatestStudies() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <section className="pt-24 pb-12">
      <MaxWidthWrapper className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex flex-col items-center justify-center space-y-4 text-center"
        >
          <h2 className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
            Kajian Terkini
          </h2>
        </motion.div>
        <Carousel
          className="w-full px-6 md:px-4 xl:px-2 2xl:px-0"
          opts={{ align: "start" }}
          setApi={setApi}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <CarouselContent>
              {studiesData.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="flex h-[450px] flex-col overflow-hidden rounded-lg border-none py-0 pb-4">
                      <div className="relative h-48 w-full flex-shrink-0">
                        <Image
                          src={item.coverImageUrl || "/placeholder.svg"}
                          alt={item.title ?? ""}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          style={{ objectFit: "cover" }}
                          className="rounded-t-lg"
                        />
                      </div>
                      <CardContent className="flex flex-grow flex-col justify-between p-6">
                        <div>
                          <span className="mb-2 block text-sm text-gray-400">
                            {format(item.createdAt, "eeee, dd MMMM yyyy", {
                              locale: id,
                            })}
                          </span>
                          <h3 className="line-clamp-3 text-xl leading-tight font-bold">
                            {item.title}
                          </h3>
                        </div>
                        <Separator />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-0 xl:-left-2 2xl:-left-12" />
            <CarouselNext className="-right-0 xl:-right-2 2xl:-right-12" />
            <div className="mt-8 flex justify-center">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  className={`mx-1 h-2 w-2 rounded-full ${index + 1 === current ? "bg-primary dark:bg-white" : "bg-muted-foreground/40"}`}
                  onClick={() => api?.scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </motion.div>
        </Carousel>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center"
        >
          <Button size="lg" className="h-13 px-8 text-base" asChild>
            <Link href="/kajian">Lihat Semua Kajian</Link>
          </Button>
        </motion.div>
      </MaxWidthWrapper>
    </section>
  );
}
