import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import MaxWidthWrapper from "@/components/Common/MaxWidthWrapper";

export default function LatestPublications() {
  return (
    <section className="mb-12 pt-24">
      <MaxWidthWrapper className="flex flex-col items-center">
        <h2 className="mb-12 text-center text-4xl font-bold">
          Publikasi Terbaru
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="gap-3 overflow-hidden p-0 transition-shadow hover:shadow-lg">
            <Image
              width={302}
              height={160}
              src="https://placehold.co/302x160?text=Laporan+Kegiatan+1"
              alt="Laporan Kegiatan"
            />
            <CardContent className="px-4 pb-4">
              <p className="mb-2 text-sm text-muted-foreground">Juli 2024</p>
              <h3 className="mb-2 text-lg font-semibold">
                Laporan Tahunan Kegiatan DEMA UIN Walisongo 2023/2024
              </h3>
            </CardContent>
          </Card>
          <Card className="gap-3 overflow-hidden p-0 transition-shadow hover:shadow-lg">
            <Image
              width={302}
              height={160}
              src="https://placehold.co/302x160?text=Jurnal+Mahasiswa"
              alt="Laporan Kegiatan"
            />
            <CardContent className="px-4 pb-4">
              <p className="mb-2 text-sm text-muted-foreground">Juni 2024</p>
              <h3 className="mb-2 text-lg font-semibold">
                Jurnal Mahasiswa: Isu-isu Kontemporer Kampus
              </h3>
            </CardContent>
          </Card>
          <Card className="gap-3 overflow-hidden p-0 transition-shadow hover:shadow-lg">
            <Image
              width={302}
              height={160}
              src="https://placehold.co/302x160?text=Panduan+Organisasi"
              alt="Laporan Kegiatan"
            />
            <CardContent className="px-4 pb-4">
              <p className="mb-2 text-sm text-muted-foreground">Mei 2024</p>
              <h3 className="mb-2 text-lg font-semibold">
                Panduan Organisasi Kemahasiswaan UIN Walisongo
              </h3>
            </CardContent>
          </Card>
          <Card className="gap-3 overflow-hidden p-0 transition-shadow hover:shadow-lg">
            <Image
              width={302}
              height={160}
              src="https://placehold.co/302x160?text=Buletin+DEMA"
              alt="Buletin DEMA"
            />
            <CardContent className="px-4 pb-4">
              <p className="mb-2 text-sm text-muted-foreground">April 2024</p>
              <h3 className="mb-2 text-lg font-semibold">
                Buletin DEMA: Suara Mahasiswa Edisi Terbaru
              </h3>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 text-center">
          <Button size="lg" className="h-13 px-8 text-base">
            Lihat Semua Publikasi
          </Button>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}
