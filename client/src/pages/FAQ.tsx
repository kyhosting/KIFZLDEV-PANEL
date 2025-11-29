import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { HelpCircle } from "lucide-react";

const faqItems = [
  {
    question: "Bot V1 itu apa?",
    answer: `Bot V1 adalah engine bot berbasis NodeJS. Cocok buat bot sederhana dengan performa cepat.

Fitur Bot V1:
• Runtime NodeJS dengan NPM package manager
• Auto restart jika crash
• Callback status tiap 5 detik ke panel
• Token validation otomatis
• Limit 1 bot per akun (free)

Bot V1 tersedia untuk semua user termasuk akun gratis.`
  },
  {
    question: "Bot V2 itu apa?",
    answer: `Bot V2 adalah engine bot berbasis Python dengan fitur premium lebih lengkap.

Fitur Bot V2:
• Runtime Python dengan virtual environment
• Multi-bot support (bisa jalankan banyak bot)
• CPU priority lebih tinggi
• Internal API key untuk integrasi
• Database connection langsung
• Advanced logging dan monitoring

Bot V2 hanya tersedia untuk user dengan akun Premium aktif.`
  },
  {
    question: "Kenapa bot saya offline?",
    answer: `Ada beberapa kemungkinan kenapa bot kamu offline:

1. Token Invalid - Cek apakah token masih valid di BotFather
2. Error di Kode - Lihat log error di dashboard
3. Server Maintenance - Cek pengumuman di halaman utama
4. Rate Limit - Telegram membatasi request karena spam
5. Premium Expired - Bot V2 akan off jika premium habis

Solusi:
• Cek status di dashboard
• Lihat error message
• Coba restart bot
• Jika masih error, hubungi support`
  },
  {
    question: "Apa keuntungan akun Premium?",
    answer: `Akun Premium memberikan banyak benefit:

Akses Bot V2 (Python):
• Multi-bot support
• CPU priority tinggi
• Advanced features

Limit Lebih Besar:
• Lebih banyak slot bot
• Request limit lebih tinggi
• Storage lebih besar

Support Prioritas:
• Response lebih cepat
• Akses channel premium
• Early access fitur baru

Fitur Eksklusif:
• Custom config
• API access lengkap
• Analytics dashboard`
  },
  {
    question: "Bagaimana cara upgrade ke Premium?",
    answer: `Langkah upgrade ke Premium:

1. Login ke Dashboard
2. Klik menu "Upgrade Premium"
3. Pilih paket: 7 hari / 30 hari / 90 hari
4. Transfer ke rekening/QRIS yang ditampilkan
5. Screenshot bukti pembayaran
6. Upload bukti di dashboard
7. Tunggu validasi admin (1-24 jam)
8. Setelah divalidasi, premium langsung aktif

Pembayaran saat ini masih manual via QRIS untuk keamanan.`
  },
  {
    question: "Kenapa pembayaran QRIS manual?",
    answer: `Kami menggunakan sistem QRIS manual karena:

Keamanan:
• Menghindari fraud dan chargeback
• Verifikasi manual lebih aman
• Tidak ada risiko payment gateway

Fleksibilitas:
• Support semua bank dan e-wallet
• Tidak ada fee tambahan untuk user
• Proses simple dan universal

Ke depannya kami akan integrasi payment gateway otomatis
saat volume transaksi sudah stabil.

Validasi biasanya selesai dalam 1-24 jam kerja.`
  },
  {
    question: "Apakah aman digunakan?",
    answer: `Ya, KIFZLDEV Aurora Panel sangat aman:

Enkripsi:
• Semua token dienkripsi AES-256
• Koneksi HTTPS end-to-end
• Password di-hash dengan bcrypt

Proteksi:
• Anti-cloning system
• Anti brute force
• Lockdown mode
• Firewall internal

Privasi:
• Tidak akses isi chat bot
• Tidak jual data ke pihak ketiga
• Data bisa dihapus kapan saja

Server:
• Infrastructure tier-1
• Daily backup
• 99.9% uptime guarantee`
  },
  {
    question: "Bisakah punya lebih dari satu bot?",
    answer: `Tergantung jenis akun:

Akun Free:
• Maksimal 1 bot V1
• Tidak bisa Bot V2

Akun Premium:
• Slot bot lebih banyak
• Bisa Bot V1 dan V2
• Multi-bot management

Jika butuh lebih banyak bot, upgrade ke Premium untuk
mendapatkan slot tambahan dan akses Bot V2 dengan
multi-bot support.`
  },
  {
    question: "Apa itu Auto Inject Config?",
    answer: `Auto Inject Config adalah fitur otomatis yang mengatur konfigurasi bot:

Yang di-inject otomatis:
• Token bot dari input user
• Owner ID (ID Telegram kamu)
• User ID panel
• Bot version (V1/V2)
• Path log dan config
• Limit request
• Premium status
• CPU priority (untuk V2)
• API key internal

Kamu tidak perlu edit file config manual sama sekali.
Sistem akan setup semua saat bot di-create.`
  },
  {
    question: "Kapan config bot di-reset?",
    answer: `Config bot di-reset dalam kondisi:

Otomatis:
• Saat kamu klik "Restore Bot"
• Saat upgrade/downgrade premium
• Saat ada update engine

Manual oleh Admin:
• Jika ada security issue
• Jika ada maintenance server
• Jika ada update mandatory

Config tidak di-reset saat:
• Bot restart normal
• Update minor
• Login/logout

Data callback history tetap tersimpan meski config di-reset.`
  },
  {
    question: "Bagaimana proteksi anti-cloning bekerja?",
    answer: `Sistem anti-cloning kami bekerja dengan:

Fingerprint:
• Setiap folder bot punya ID unik
• Hash file signature terenkripsi
• Domain binding ke server resmi

Monitoring:
• Scan file setiap 5 menit
• Deteksi perubahan mencurigakan
• Alert ke admin jika ada anomali

Action:
• Auto-shutdown jika terdeteksi clone
• Notifikasi ke owner
• Log detail untuk investigasi

Ini memastikan bot kamu tidak bisa dicopy atau dijalankan di server lain.`
  },
  {
    question: "Bagaimana cara hapus bot?",
    answer: `Langkah menghapus bot:

1. Buka Dashboard
2. Pilih bot yang mau dihapus
3. Klik "Stop Bot" dulu jika masih running
4. Klik tombol "Hapus Bot" (ikon tempat sampah)
5. Konfirmasi di dialog yang muncul
6. Bot akan dihentikan dan file dihapus

Penting:
• Data bot tidak bisa dikembalikan
• Slot bot kamu akan tersedia lagi
• Log history tetap tersimpan sementara

Jika hanya ingin stop bot tanpa hapus, gunakan tombol "Stop" saja.`
  }
];

export default function FAQ() {
  return (
    <PageWrapper
      title="FAQ"
      subtitle="Pertanyaan yang sering ditanyakan tentang KIFZLDEV Aurora Panel"
    >
      <div className="animate-slide-up">
        <Card className="glass neon-border mb-8 hover-glow transition-all duration-300">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h3 className="font-semibold">Tidak menemukan jawaban?</h3>
              <p className="text-sm text-muted-foreground">
                Hubungi tim support kami melalui <a href="/kontak" className="text-purple-400 hover:underline">halaman kontak</a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="animate-slide-up" style={{ animationDelay: "100ms" }}>
        <Card className="glass neon-border hover-glow transition-all duration-300">
          <CardContent className="p-6">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-white/10 last:border-0">
                  <AccordionTrigger className="hover:no-underline py-4 text-left hover:text-purple-400 transition-colors duration-200" data-testid={`faq-trigger-${index}`}>
                  <span className="font-medium pr-4">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-4">
                  <div className="prose prose-sm prose-invert max-w-none">
                    {item.answer.split('\n\n').map((paragraph, pIndex) => (
                      <div key={pIndex} className="mb-3 last:mb-0">
                        {paragraph.split('\n').map((line, lIndex) => {
                          if (line.startsWith('•')) {
                            return (
                              <div key={lIndex} className="flex items-start gap-2 ml-2 text-muted-foreground text-sm">
                                <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                                {line.slice(2)}
                              </div>
                            );
                          }
                          if (line.includes(':') && !line.startsWith('•') && line.length < 50) {
                            return <p key={lIndex} className="font-medium text-foreground mt-2">{line}</p>;
                          }
                          return <p key={lIndex} className="text-muted-foreground text-sm">{line}</p>;
                        })}
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
