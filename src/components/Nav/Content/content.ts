import type { ElementType } from "react";

import {
  Newspaper,
  Megaphone,
  PenTool,
  Handshake,
  GraduationCap,
  FileText,
} from "lucide-react";
import {
  Book2Fill,
  FileContent,
  Users,
  Magnifier,
  BoxArchive,
  CalendarIcon,
  Book2,
  Photo,
  HeartFill,
} from "../icons";

export type NavItemChild = {
  title: string;
  description?: string;
  href: string;
  icon: ElementType;
  iconClassName?: string;
};

export type NavItemChildren = (
  | NavItemChild
  | { label: string; items: NavItemChild[] }
)[];

export const KAJIAN_BEM = [
  {
    icon: FileContent,
    title: "Kajian Kebijakan",
    href: "/kajian/kebijakan",
    description:
      "Analisis dan telaah terhadap kebijakan kampus dan pendidikan tinggi.",
  },
  {
    icon: Users,
    title: "Kajian Sosial Masyarakat",
    href: "/kajian/sosial",
    description: "Hasil kajian isu-isu sosial dan kemasyarakatan terkini.",
  },
  {
    icon: Magnifier,
    title: "Riset Mahasiswa",
    href: "/kajian/riset",
    description:
      "Publikasi hasil penelitian dan riset oleh mahasiswa universitas.",
  },
  {
    icon: Book2Fill,
    title: "Jurnal Mahasiswa",
    href: "/kajian/jurnal",
    description: "Publikasi jurnal ilmiah karya mahasiswa universitas.",
  },
  {
    icon: BoxArchive,
    title: "Arsip Kajian",
    href: "/kajian/arsip",
    description: "Kumpulan kajian terdahulu yang telah dipublikasikan BEM.",
  },
];

export const BERITA_INFORMASI = [
  {
    title: "Berita Terkini",
    href: "/berita/terkini",
    description: "Kabar terbaru seputar kegiatan dan kebijakan kampus.",
    icon: Newspaper,
  },
  {
    title: "Pengumuman",
    href: "/berita/pengumuman",
    description: "Informasi penting dan pengumuman resmi dari BEM Universitas.",
    icon: Megaphone,
  },
  {
    title: "Artikel Mahasiswa",
    href: "/berita/artikel",
    description:
      "Tulisan dan opini dari mahasiswa tentang isu-isu kampus dan masyarakat.",
    icon: PenTool,
  },
  {
    title: "Press Release",
    href: "/berita/press-release",
    description: "Pernyataan resmi BEM Universitas terkait isu-isu terkini.",
    icon: Newspaper,
  },
  {
    title: "Galeri",
    href: "/berita/galeri",
    description: "Dokumentasi foto dan video kegiatan BEM Universitas.",
    icon: Photo,
  },
];

export const PROFIL_BEM_UNIVERSITAS = [
  {
    title: "Profil BEM",
    href: "/tentang-kami/profil",
    description: "Mengenal struktur organisasi dan visi misi BEM Universitas.",
    icon: Users,
  },
  {
    title: "Kementerian & Departemen",
    href: "/tentang-kami/kementerian",
    description: "Informasi tentang kementerian dan departemen dalam BEM.",
    icon: Handshake,
  },
  {
    title: "Program Kerja",
    href: "/tentang-kami/program",
    description:
      "Mengenal program kerja utama BEM untuk periode kepengurusan saat ini.",
    icon: CalendarIcon,
  },
  {
    title: "Sejarah BEM",
    href: "/tentang-kami/sejarah",
    description: "Perjalanan dan sejarah BEM dari masa ke masa di universitas.",
    icon: Book2,
  },
  {
    title: "Kontak",
    href: "/tentang-kami/kontak",
    description: "Informasi kontak dan alamat sekretariat BEM Universitas.",
    icon: FileContent,
  },
];

export const PROGRAM_KEGIATAN = [
  {
    title: "Event Kampus",
    href: "/kegiatan/event",
    description:
      "Kegiatan dan acara yang diselenggarakan BEM di lingkungan kampus.",
    icon: CalendarIcon,
  },
  {
    title: "Pengabdian Masyarakat",
    href: "/kegiatan/pengabdian",
    description: "Program pengabdian dan bakti sosial di masyarakat.",
    icon: HeartFill,
  },
  {
    title: "Pendidikan & Pelatihan",
    href: "/kegiatan/pelatihan",
    description:
      "Workshop, seminar, dan pelatihan untuk pengembangan mahasiswa.",
    icon: GraduationCap,
  },
  {
    title: "Kalender Kegiatan",
    href: "/kegiatan/kalender",
    description: "Jadwal lengkap kegiatan BEM selama periode kepengurusan.",
    icon: CalendarIcon,
  },
  {
    title: "Pendaftaran",
    href: "/kegiatan/pendaftaran",
    description: "Informasi dan formulir pendaftaran untuk berbagai kegiatan.",
    icon: FileText,
  },
];
