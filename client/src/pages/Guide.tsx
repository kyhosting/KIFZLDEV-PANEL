import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { UserPlus, LogIn, Mail, Bot, Rocket, Crown, Upload, CheckCircle, Trash2, RotateCcw } from "lucide-react";

const guideCategories = [
  {
    id: "register",
    title: "Cara Mendaftar",
    icon: UserPlus,
    steps: [
      "Buka halaman utama KIFZLDEV Aurora Panel",
      "Klik tombol 'Mulai Sekarang' atau 'Login'",
      "Pilih metode login yang kamu mau (Google/Email)",
      "Ikuti proses verifikasi yang diminta",
      "Setelah berhasil, kamu otomatis diarahkan ke Dashboard",
      "User ID kamu akan digenerate otomatis dengan format KIFZUSR-XXXXXX"
    ]
  },
  {
    id: "login-google",
    title: "Cara Login dengan Google",
    icon: LogIn,
    steps: [
      "Di halaman login, klik tombol 'Login dengan Google'",
      "Pilih akun Google yang mau dipakai",
      "Berikan izin akses yang diminta",
      "Tunggu proses verifikasi selesai",
      "Kamu akan otomatis masuk ke Dashboard"
    ]
  },
  {
    id: "login-email",
    title: "Cara Login Email + OTP",
    icon: Mail,
    steps: [
      "Masukkan alamat email kamu di form login",
      "Masukkan ID Telegram kamu (untuk menerima OTP)",
      "Klik 'Kirim OTP' dan tunggu kode masuk ke Telegram",
      "Masukkan 6 digit kode OTP yang diterima",
      "OTP valid selama 5 menit dengan cooldown 30 detik",
      "Jika 3x salah input, akun akan di-lockdown sementara"
    ]
  },
  {
    id: "create-bot-v1",
    title: "Cara Membuat Bot V1",
    icon: Bot,
    steps: [
      "Masuk ke Dashboard dan klik 'Tambah Bot'",
      "Pilih versi 'V1 (NodeJS)'",
      "Masukkan nama bot dan token dari BotFather",
      "Sistem akan otomatis clone repository dan setup environment",
      "Config akan di-inject otomatis (token, owner ID, dll)",
      "Klik 'Start Bot' untuk menjalankan",
      "Monitor status bot di dashboard real-time"
    ]
  },
  {
    id: "create-bot-v2",
    title: "Cara Membuat Bot V2",
    icon: Rocket,
    steps: [
      "Bot V2 memerlukan akun Premium aktif",
      "Masuk ke Dashboard dan klik 'Tambah Bot'",
      "Pilih versi 'V2 (Python)'",
      "Masukkan nama bot dan token dari BotFather",
      "Sistem akan setup virtual environment otomatis",
      "Config premium akan di-inject (CPU priority, multi-bot, dll)",
      "Klik 'Start Bot' dan tunggu inisialisasi selesai",
      "Bot V2 support callback realtime ke panel tiap 5 detik"
    ]
  },
  {
    id: "upgrade-premium",
    title: "Cara Upgrade Premium",
    icon: Crown,
    steps: [
      "Buka menu 'Upgrade Premium' di Dashboard",
      "Pilih paket yang diinginkan (7/30/90 hari)",
      "Lihat detail harga dan fitur yang termasuk",
      "Klik 'Upgrade Now' untuk lanjut ke pembayaran",
      "Transfer ke rekening/QRIS yang ditampilkan",
      "Upload bukti pembayaran",
      "Tunggu admin memvalidasi (biasanya 1-24 jam)",
      "Setelah divalidasi, akun premium aktif otomatis"
    ]
  },
  {
    id: "upload-qris",
    title: "Cara Upload Bukti QRIS",
    icon: Upload,
    steps: [
      "Setelah pilih paket premium, lakukan pembayaran via QRIS",
      "Screenshot bukti pembayaran yang jelas",
      "Pastikan terlihat: nominal, tanggal, status berhasil",
      "Klik 'Upload Bukti Pembayaran'",
      "Pilih file screenshot dari device kamu",
      "Tambahkan catatan jika perlu",
      "Klik 'Submit' dan tunggu validasi admin",
      "Kamu akan dapat notifikasi di Telegram saat diproses"
    ]
  },
  {
    id: "check-status",
    title: "Cara Cek Status Bot",
    icon: CheckCircle,
    steps: [
      "Buka Dashboard dan lihat daftar bot kamu",
      "Setiap bot menampilkan status: Online/Offline/Error",
      "Klik bot untuk melihat detail lengkap",
      "Lihat log terakhir, waktu callback, dan error message",
      "Status diupdate realtime via callback tiap 5 detik",
      "Jika offline, cek bagian 'Error Message' untuk penyebab"
    ]
  },
  {
    id: "delete-bot",
    title: "Cara Hapus Bot",
    icon: Trash2,
    steps: [
      "Buka Dashboard dan pilih bot yang mau dihapus",
      "Klik tombol 'Stop Bot' dulu kalau masih running",
      "Klik tombol 'Hapus Bot' (ikon tempat sampah)",
      "Konfirmasi penghapusan di dialog yang muncul",
      "Bot akan dihentikan dan file dihapus dari server",
      "Data bot tidak bisa dikembalikan setelah dihapus",
      "Slot bot kamu akan tersedia lagi untuk bot baru"
    ]
  },
  {
    id: "restore-bot",
    title: "Cara Restore Bot",
    icon: RotateCcw,
    steps: [
      "Fitur restore tersedia jika bot mengalami error",
      "Buka detail bot dan klik 'Restore Bot'",
      "Sistem akan re-clone repository dari source",
      "Config akan di-inject ulang dengan data terakhir",
      "Dependencies akan di-install fresh",
      "Klik 'Start Bot' untuk menjalankan ulang",
      "Restore tidak menghapus data callback history"
    ]
  }
];

export default function Guide() {
  return (
    <PageWrapper
      title="Panduan Pengguna"
      subtitle="Panduan lengkap cara pakai KIFZLDEV Aurora Panel dari A sampai Z"
    >
      <Card className="glass neon-border">
        <CardContent className="p-6">
          <Accordion type="single" collapsible className="w-full">
            {guideCategories.map((category, index) => (
              <AccordionItem key={category.id} value={category.id} className="border-b border-white/10 last:border-0">
                <AccordionTrigger className="hover:no-underline py-6" data-testid={`accordion-trigger-${index}`}>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                      <category.icon className="w-5 h-5 text-purple-400" />
                    </div>
                    <span className="font-semibold text-left">{category.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="ml-14 space-y-3">
                    {category.steps.map((step, stepIndex) => (
                      <div key={stepIndex} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0 text-xs font-bold text-white">
                          {stepIndex + 1}
                        </div>
                        <p className="text-muted-foreground pt-0.5">{step}</p>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>

      <div className="mt-12 text-center">
        <p className="text-muted-foreground mb-4">
          Masih bingung atau butuh bantuan lebih lanjut?
        </p>
        <a href="/kontak" className="text-purple-400 hover:text-purple-300 font-medium">
          Hubungi Tim Support Kami
        </a>
      </div>
    </PageWrapper>
  );
}
