import { Button } from "@/components/ui/button";

export default function ContactForm() {
  return (
    <div>
      <h3 className="mb-6 text-xl font-bold">Kirim Pesan</h3>
      <form className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Nama</label>
            <input
              type="text"
              className="w-full rounded-md border border-gray-600 bg-[#3a3548] px-3 py-2 text-white placeholder-gray-400"
              placeholder="Silakan masukkan nama Anda"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Email</label>
            <input
              type="email"
              className="w-full rounded-md border border-gray-600 bg-[#3a3548] px-3 py-2 text-white placeholder-gray-400"
              placeholder="Silakan masukkan email Anda"
            />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Pesan</label>
          <textarea
            rows={4}
            className="w-full rounded-md border border-gray-600 bg-[#3a3548] px-3 py-2 text-white placeholder-gray-400"
            placeholder="Silakan masukkan pesan Anda"
          ></textarea>
        </div>
        <Button>Kirim Pesan</Button>
      </form>
    </div>
  );
}
