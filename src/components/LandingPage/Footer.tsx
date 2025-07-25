import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-[oklch(0.2683_0.0279_150.7681)] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Contact Information */}
          <div>
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Image
                width={40}
                height={40}
                src="https://placehold.co/40x40?text=DEMA"
                alt="DEMA UIN Walisongo Logo"
              />
              <Button className="w-fit">Informasi DEMA</Button>

              {/* Social Media Icons */}
              <div className="flex space-x-3 sm:ml-auto">
                <a
                  href="#"
                  className="rounded-full border border-gray-600 p-2 transition-colors hover:bg-gray-700"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M13.029 2v1.979H12.03c-.656 0-1.102.062-1.336.187-.234.125-.351.329-.351.611v1.446h2.611l-.326 2.739H10.343v7.038H7.062V8.962H5v-2.739h2.062V4.772c0-1.056.292-1.878.876-2.466.584-.588 1.409-.882 2.475-.882.938 0 1.891.192 2.592.571z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="rounded-full border border-gray-600 p-2 transition-colors hover:bg-gray-700"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="rounded-full border border-gray-600 p-2 transition-colors hover:bg-gray-700"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.082.343-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.749-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012 0z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="rounded-full border border-gray-600 p-2 transition-colors hover:bg-gray-700"
                >
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold">Informasi Kontak</h3>

              <div>
                <p className="mb-2 font-semibold">📧 Email</p>
                <p>dema@walisongo.ac.id</p>
              </div>

              <div>
                <p className="mb-2 font-semibold">📞 Telepon</p>
                <p>+62 24 7604554</p>
                <p>+62 812 3456 7890 (Informasi Umum)</p>
              </div>

              <div>
                <p className="mb-2 font-semibold">📍 Alamat</p>
                <p>
                  Jl. Prof. Dr. Hamka, Tambakaji, Ngaliyan, Kota Semarang, Jawa
                  Tengah 50185
                </p>
                <a href="#" className="text-[#6591b4] hover:underline">
                  Informasi Lebih Lanjut
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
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
                  <label className="mb-2 block text-sm font-medium">
                    Email
                  </label>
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
        </div>

        <div className="pt-2">
          <p className="text-gray-400">© DEMA UIN Walisongo, 2024</p>
        </div>
      </div>
    </footer>
  );
}
