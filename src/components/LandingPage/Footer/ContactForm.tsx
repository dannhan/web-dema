import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactForm() {
  return (
    <div>
      <h3 className="mb-6 text-xl font-bold">Kirim Pesan</h3>
      <form className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">Nama</label>
            <Input
              type="text"
              className="w-full rounded-md border px-3 py-2"
              placeholder="Silakan masukkan nama Anda"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Email</label>
            <Input
              type="email"
              className="w-full rounded-md border px-3 py-2"
              placeholder="Silakan masukkan email Anda"
            />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Pesan</label>
          <Textarea
            rows={4}
            className="w-full rounded-md border px-3 py-2"
            placeholder="Silakan masukkan pesan Anda"
          />
        </div>
        <Button>Kirim Pesan</Button>
      </form>
    </div>
  );
}
