import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

export default function LatestNews() {
  return (
    <section className="pt-24">
      <MaxWidthWrapper className="flex flex-col items-center">
        <h2 className="mb-12 text-center text-4xl font-bold">Berita Terkini</h2>
        <div className="space-y-6">
          <Card className="flex flex-row justify-around overflow-hidden rounded-sm border-none p-0">
            <div className="p-6">
              <div className="mb-4 flex h-5 items-center space-x-3 text-sm">
                <Badge className="py-0.5 text-sm">Rilis Pers</Badge>
                <Separator orientation="vertical" className="h-full" />
                <span className="text-sm text-muted-foreground/80">
                  Jumat, 20 Juli 2024
                </span>
              </div>
              <h3 className="mb-4 text-2xl font-bold">
                DEMA UIN Walisongo Gelar Seminar Kepemimpinan Mahasiswa
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Dewan Eksekutif Mahasiswa UIN Walisongo sukses menyelenggarakan
                seminar kepemimpinan yang diikuti oleh ratusan mahasiswa. Acara
                ini bertujuan untuk meningkatkan kapasitas kepemimpinan dan soft
                skill mahasiswa dalam menghadapi tantangan global.
              </p>
            </div>
            <Image
              width={285}
              height={285}
              src="https://ext.same-assets.com/185867027/4258007157.jpeg"
              alt="Kegiatan DEMA"
              className="rounded-l-lg"
            />
          </Card>
          <Card className="flex flex-row justify-around overflow-hidden rounded-sm border-none p-0">
            <Image
              width={285}
              height={285}
              src="https://ext.same-assets.com/185867027/4258007157.jpeg"
              alt="Kegiatan DEMA"
              className="rounded-r-lg"
            />
            <div className="p-6">
              <div className="mb-4 flex h-5 items-center space-x-3 text-sm">
                <Badge className="py-0.5 text-sm">Rilis Pers</Badge>
                <Separator orientation="vertical" className="h-full" />
                <span className="text-sm text-muted-foreground/80">
                  Selasa, 15 Juli 2024
                </span>
              </div>
              <h3 className="mb-4 text-2xl font-bold">
                DEMA UIN Walisongo Adakan Bakti Sosial di Desa Binaan
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                Sebagai bentuk pengabdian kepada masyarakat, DEMA UIN Walisongo
                mengadakan bakti sosial di desa binaan. Kegiatan ini meliputi
                penyuluhan kesehatan, bantuan sembako, dan perbaikan fasilitas
                umum.
              </p>
            </div>
          </Card>
        </div>
        <div className="mt-8 text-center">
          <Button size="lg" className="h-13 px-8 text-base">
            Lihat Semua Berita
          </Button>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
