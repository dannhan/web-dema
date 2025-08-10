import Link from "next/link";
export default function QuickLink() {
  return (
    <div>
      <h3 className="mb-6 text-lg font-bold">Link Cepat</h3>
      <ul className="space-y-3">
        <li>
          <Link
            href="/profil"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Tentang Kami
          </Link>
        </li>
        <li>
          <Link
            href="/profil/struktur"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Struktur Organisasi
          </Link>
        </li>
        <li>
          <Link
            href="/berita"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Berita Terbaru
          </Link>
        </li>
        <li>
          <Link
            href="/kajian"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Kajian
          </Link>
        </li>
        <li>
          <Link
            href="/galeri"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Galeri
          </Link>
        </li>
        <li>
          <Link
            href="/kontak"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            Kontak
          </Link>
        </li>
      </ul>
    </div>
  );
}
