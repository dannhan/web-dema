import { MailIcon, MapPinnedIcon, PhoneIcon } from "lucide-react";

export default function ContactInformation() {
  return (
    <div className="space-y-6">
      <h3 className="text-xl font-bold">Informasi Kontak</h3>
      <div>
        <p className="ledaing-none mb-2 flex items-center gap-1 text-sm">
          <MailIcon className="size-3.5" />
          <span>Email</span>
        </p>
        <p className="leading-none">info@bemuinws.ac.id</p>
      </div>
      <div>
        <p className="mb-2 flex items-center gap-1 text-sm leading-none">
          <PhoneIcon className="size-3.5" />
          <span>Telepon</span>
        </p>
        <p className="leading-none">+62 274 123456</p>
      </div>
      <div>
        <p className="mb-2 flex items-center gap-1 text-sm leading-none">
          <MapPinnedIcon className="size-3.5" />
          <span>Alamat</span>
        </p>
        <p>
          Jl. Prof. Dr. Hamka Km 02, Tambakaji, Ngaliyan, Kota Semarang 50185{" "}
          <br />
          Jawa Tengah, Indonesia.
        </p>
      </div>
    </div>
  );
}
