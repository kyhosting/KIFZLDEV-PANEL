import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Shield, Database, Lock, Eye, Server, Clock, Mail, FileCheck } from "lucide-react";

const sections = [
  {
    icon: Database,
    title: "Pengumpulan Data",
    content: `Kami mengumpulkan data yang diperlukan untuk menyediakan layanan hosting bot:

• **Informasi Akun**: Email, nama, dan foto profil (dari Google OAuth)
• **ID Telegram**: Untuk verifikasi OTP dan notifikasi
• **Token Bot**: Disimpan terenkripsi untuk menjalankan bot kamu
• **Log Aktivitas**: Waktu login, aktivitas bot, dan error logs
• **Data Pembayaran**: Bukti transfer untuk validasi premium

Kami TIDAK mengumpulkan:
• Isi percakapan bot kamu dengan user
• Data pribadi user bot kamu
• Informasi sensitif di luar kebutuhan layanan`
  },
  {
    icon: Eye,
    title: "Penggunaan Data",
    content: `Data yang dikumpulkan digunakan untuk:

• **Menjalankan Layanan**: Hosting dan monitoring bot kamu
• **Verifikasi Identitas**: Proses login dan keamanan akun
• **Notifikasi**: Alert status bot dan informasi penting
• **Validasi Pembayaran**: Proses upgrade premium
• **Peningkatan Layanan**: Analisis performa dan perbaikan bug
• **Keamanan**: Deteksi aktivitas mencurigakan

Kami TIDAK akan:
• Menjual data kamu ke pihak ketiga
• Menggunakan data untuk iklan targeted
• Membagikan informasi tanpa izin`
  },
  {
    icon: Lock,
    title: "Keamanan Data",
    content: `Langkah keamanan yang kami terapkan:

• **Enkripsi Token**: Semua token bot dienkripsi dengan AES-256
• **HTTPS**: Semua komunikasi melalui koneksi terenkripsi
• **Password Hashing**: Password di-hash dengan bcrypt
• **Access Control**: Akses data dibatasi sesuai kebutuhan
• **Firewall**: Proteksi server dari serangan eksternal
• **Monitoring**: Deteksi real-time aktivitas mencurigakan
• **Backup Terenkripsi**: Data backup juga dienkripsi`
  },
  {
    icon: Shield,
    title: "Hak Pengguna",
    content: `Sebagai pengguna, kamu punya hak untuk:

• **Akses Data**: Minta salinan data yang kami simpan tentang kamu
• **Koreksi**: Perbaiki data yang salah atau tidak akurat
• **Hapus Akun**: Minta penghapusan akun dan semua data terkait
• **Portabilitas**: Ekspor data kamu dalam format yang umum
• **Keberatan**: Menolak penggunaan data untuk tujuan tertentu
• **Pembatasan**: Batasi bagaimana kami memproses data kamu

Untuk menggunakan hak ini, hubungi tim support kami.`
  },
  {
    icon: Server,
    title: "Penyimpanan Token Terenkripsi",
    content: `Detail teknis penyimpanan token:

• Token bot disimpan di database terenkripsi
• Menggunakan algoritma AES-256-GCM
• Key management dengan rotasi berkala
• Token hanya didekripsi saat diperlukan
• Akses ke token dibatasi hanya sistem internal
• Tidak ada akses manual ke token terenkripsi
• Log akses token dicatat untuk audit`
  },
  {
    icon: FileCheck,
    title: "Kebijakan Cookie",
    content: `Kami menggunakan cookie untuk:

• **Session Cookie**: Menjaga status login kamu
• **Preference Cookie**: Menyimpan pengaturan tampilan
• **Security Cookie**: Token CSRF dan keamanan

Cookie yang kami gunakan:
• Bersifat essential untuk fungsi website
• Tidak digunakan untuk tracking
• Tidak dibagikan ke pihak ketiga
• Expired otomatis setelah session berakhir

Kamu bisa menghapus cookie di browser kapan saja.`
  },
  {
    icon: Server,
    title: "Lokasi Server",
    content: `Informasi infrastruktur:

• Server utama berlokasi di Southeast Asia
• Menggunakan cloud provider terpercaya
• Data di-backup ke multiple region
• Comply dengan standar keamanan industri
• Regular security audit dan penetration testing
• Uptime guarantee 99.9%`
  },
  {
    icon: Clock,
    title: "Kebijakan Retensi Data",
    content: `Berapa lama kami menyimpan data:

• **Data Akun**: Selama akun aktif + 30 hari setelah dihapus
• **Log Bot**: 30 hari rolling window
• **Bukti Pembayaran**: 1 tahun untuk keperluan audit
• **Security Logs**: 90 hari
• **Backup**: 7 hari rolling backup

Setelah periode retensi, data dihapus permanen dari semua sistem kami.`
  },
  {
    icon: Mail,
    title: "Kontak Privasi",
    content: `Untuk pertanyaan terkait privasi:

• **Email**: Hubungi via form kontak
• **Telegram**: Kirim pesan ke admin
• **Response Time**: Maksimal 48 jam kerja

Tim privasi kami siap membantu dengan:
• Permintaan akses data
• Permintaan penghapusan
• Pertanyaan tentang kebijakan
• Laporan pelanggaran privasi`
  }
];

export default function Privacy() {
  return (
    <PageWrapper
      title="Kebijakan Privasi"
      subtitle="Bagaimana kami melindungi dan mengelola data kamu"
    >
      <div className="mb-8 p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Terakhir diperbarui:</strong> November 2025. 
          Kebijakan ini menjelaskan bagaimana KIFZLDEV Aurora Panel mengumpulkan, menggunakan, 
          dan melindungi informasi pengguna.
        </p>
      </div>

      <div className="space-y-6">
        {sections.map((section, index) => (
          <Card key={section.title} className="glass neon-border" data-testid={`card-privacy-${index}`}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-purple-400" />
                </div>
                <h2 className="text-xl font-display font-bold">{section.title}</h2>
              </div>
              <div className="prose prose-sm prose-invert max-w-none">
                {section.content.split('\n\n').map((paragraph, pIndex) => (
                  <div key={pIndex} className="mb-4 last:mb-0">
                    {paragraph.split('\n').map((line, lIndex) => {
                      if (line.startsWith('•')) {
                        return (
                          <div key={lIndex} className="flex items-start gap-2 ml-2 text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                            <span dangerouslySetInnerHTML={{ __html: line.slice(2).replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
                          </div>
                        );
                      }
                      return (
                        <p key={lIndex} className="text-muted-foreground" dangerouslySetInnerHTML={{ __html: line.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
                      );
                    })}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </PageWrapper>
  );
}
