export interface NewsItem {
  id: string;
  imageSrc: string;
  imageAlt: string;
  badgeText: string;
  date: string;
  title: string;
  description: string;
  imagePosition: "left" | "right";
}

export const newsData: NewsItem[] = [
  {
    id: "1",
    imageSrc: "https://ext.same-assets.com/185867027/4258007157.jpeg",
    imageAlt: "Kegiatan DEMA",
    badgeText: "Rilis Pers",
    date: "Jumat, 20 Juli 2024",
    title: "DEMA UIN Walisongo Gelar Seminar Kepemimpinan Mahasiswa",
    description:
      "Dewan Eksekutif Mahasiswa UIN Walisongo sukses menyelenggarakan seminar kepemimpinan yang diikuti oleh ratusan mahasiswa. Acara ini bertujuan untuk meningkatkan kapasitas kepemimpinan dan soft skill mahasiswa dalam menghadapi tantangan global.",
    imagePosition: "right",
  },
  {
    id: "2",
    imageSrc: "https://ext.same-assets.com/185867027/4258007157.jpeg",
    imageAlt: "Kegiatan DEMA",
    badgeText: "Rilis Pers",
    date: "Selasa, 15 Juli 2024",
    title: "DEMA UIN Walisongo Adakan Bakti Sosial di Desa Binaan",
    description:
      "Sebagai bentuk pengabdian kepada masyarakat, DEMA UIN Walisongo mengadakan bakti sosial di desa binaan. Kegiatan ini meliputi penyuluhan kesehatan, bantuan sembako, dan perbaikan fasilitas umum.",
    imagePosition: "left",
  },
];
