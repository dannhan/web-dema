import Image from "next/image";

import { Button } from "@/components/ui/button";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-primary/5">
      <MaxWidthWrapper className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <h1 className="mb-6 text-4xl font-bold">
            Dewan Eksekutif Mahasiswa
            <br />
            UIN Walisongo Semarang
          </h1>
          <p className="leading-relaxed text-muted-foreground">
            Wadah aspirasi mahasiswa dalam berdemokrasi, berinovasi, dan
            berprestasi.
          </p>
          <div className="mt-8">
            <Button size="lg">Pelajari Lebih Lanjut</Button>
          </div>
        </div>
        <div className="flex justify-center">
          <Image
            width={600}
            height={400}
            src="https://placehold.co/600x400?text=DEMA+UIN+Walisongo"
            alt="DEMA UIN Walisongo"
            className="h-auto max-w-full"
          />
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
