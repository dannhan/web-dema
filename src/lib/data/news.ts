import type { Article, ArticleRevision } from "@/server/db/schema";

export type NewsArticle = Article &
  Partial<ArticleRevision> & { type: "news" | "study"; tags?: string[] };

export const newsData: NewsArticle[] = [
  {
    id: "1",
    slug: "dema-uin-walisongo-gelar-seminar-kepemimpinan-mahasiswa",
    coverImageUrl: "https://ext.same-assets.com/185867027/4258007157.jpeg",
    status: "published",
    liveRevisionId: "1",
    draftRevisionId: "1",
    type: "news",
    tags: ["Rilis Pers"],
    createdAt: new Date("2024-07-20T10:00:00Z"),
    updatedAt: new Date("2024-07-20T10:00:00Z"),
    title: "DEMA UIN Walisongo Gelar Seminar Kepemimpinan Mahasiswa",
    subtitle:
      "Dewan Eksekutif Mahasiswa UIN Walisongo sukses menyelenggarakan seminar kepemimpinan yang diikuti oleh ratusan mahasiswa. Acara ini bertujuan untuk meningkatkan kapasitas kepemimpinan dan soft skill mahasiswa dalam menghadapi tantangan global.",
    contentHtml: `<p>Dewan Eksekutif Mahasiswa UIN Walisongo sukses menyelenggarakan seminar kepemimpinan yang diikuti oleh ratusan mahasiswa. Acara ini bertujuan untuk meningkatkan kapasitas kepemimpinan dan soft skill mahasiswa dalam menghadapi tantangan global.</p>`,
  },
  {
    id: "2",
    slug: "dema-uin-walisongo-adakan-bakti-sosial-di-desa-binaan",
    coverImageUrl: "https://ext.same-assets.com/185867027/4258007157.jpeg",
    status: "published",
    liveRevisionId: "2",
    draftRevisionId: "2",
    type: "news",
    tags: ["Rilis Pers"],
    createdAt: new Date("2024-07-15T10:00:00Z"),
    updatedAt: new Date("2024-07-15T10:00:00Z"),
    title: "DEMA UIN Walisongo Adakan Bakti Sosial di Desa Binaan",
    subtitle:
      "Sebagai bentuk pengabdian kepada masyarakat, DEMA UIN Walisongo mengadakan bakti sosial di desa binaan. Kegiatan ini meliputi penyuluhan kesehatan, bantuan sembako, dan perbaikan fasilitas umum.",
    contentHtml: `<p>Sebagai bentuk pengabdian kepada masyarakat, DEMA UIN Walisongo mengadakan bakti sosial di desa binaan. Kegiatan ini meliputi penyuluhan kesehatan, bantuan sembako, dan perbaikan fasilitas umum.</p>`,
  },
];
