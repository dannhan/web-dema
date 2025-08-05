"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Spotlight from "@/components/Effects/Spotlight";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center bg-primary/5">
      <MaxWidthWrapper className="relative isolate mx-auto w-full py-20 md:py-32 lg:py-40">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Spotlight
            className="top-0 left-0 -translate-x-1/3 -translate-y-1/3 opacity-50"
            fill="white"
          />
        </motion.div>

        <div className="relative z-10 px-4 md:px-6">
          <div className="grid items-center gap-12">
            {/* Left Column - Text Content */}
            <div className="mx-auto text-left lg:mx-0">
              <h1 className="bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text pb-6 font-serif text-4xl font-bold tracking-tight text-transparent md:text-4xl lg:text-5xl">
                Dewan Eksekutif Mahasiswa <br />
                UIN Walisongo Semarang
              </h1>
              <p className="mb-8 max-w-3xl text-lg leading-relaxed text-muted-foreground md:text-xl">
                Organisasi mahasiswa yang berkomitmen untuk menjadi wadah
                aspirasi dan pengembangan potensi mahasiswa dalam berbagai
                bidang.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a href="#berita-terkini">
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-12 cursor-pointer rounded-full border-primary/20 px-8 text-base transition-transform duration-300 hover:translate-y-[-2px] hover:border-primary/50"
                  >
                    Temukan Lebih Banyak
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Right Column - Preview Card */}
            <div className="relative hidden">
              <Card className="relative overflow-hidden rounded-2xl border-border/40 bg-gradient-to-b from-background to-background/95 shadow-xl backdrop-blur"></Card>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_70%,var(--muted),transparent_10%)] blur-3xl"></div>
      </MaxWidthWrapper>
    </section>
  );
}
