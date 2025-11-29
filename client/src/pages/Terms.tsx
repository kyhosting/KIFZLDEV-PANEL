import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { FileCheck, AlertTriangle, Scale, Users, Shield, Trash2, Ban, Clock, Zap } from "lucide-react";

const sections = [
  {
    icon: FileCheck,
    title: "Aturan Platform",
    content: `Dengan menggunakan KIFZLDEV Aurora Panel, kamu setuju untuk:

• Menggunakan layanan sesuai dengan hukum yang berlaku
• Tidak melakukan aktivitas ilegal melalui bot yang dihosting
• Menjaga kerahasiaan kredensial akun kamu
• Memberikan informasi yang akurat saat registrasi
• Mematuhi Terms of Service Telegram
• Tidak menyalahgunakan sumber daya server
• Melaporkan bug atau kerentanan yang ditemukan`
  },
  {
    icon: AlertTriangle,
    title: "Larangan Penggunaan",
    content: `Aktivitas yang DILARANG keras:

• **Spam & Abuse**: Mengirim pesan massal tanpa izin
• **Scam & Fraud**: Penipuan dalam bentuk apapun
• **Malware**: Menyebarkan virus atau software berbahaya
• **Phishing**: Mencuri kredensial user lain
• **Adult Content**: Konten dewasa atau pornografi
• **Hate Speech**: Ujaran kebencian atau diskriminasi
• **Copyright**: Melanggar hak cipta pihak lain
• **Hacking**: Mencoba meretas sistem atau user lain
• **Cryptomining**: Menggunakan server untuk mining crypto
• **DDoS**: Melakukan serangan ke server lain

Pelanggaran akan berakibat ban permanen tanpa refund.`
  },
  {
    icon: Scale,
    title: "Hak Developer",
    content: `KIFZLDEV berhak untuk:

• Memodifikasi, mengupdate, atau menghentikan layanan
• Mengubah harga dan paket premium
• Membatasi fitur tertentu tanpa pemberitahuan
• Menghapus akun yang melanggar aturan
• Mengakses sistem untuk maintenance
• Menolak registrasi dari user tertentu
• Mengubah Terms of Service kapan saja

Perubahan signifikan akan diinformasikan melalui email atau notifikasi.`
  },
  {
    icon: Users,
    title: "Hak Pengguna",
    content: `Sebagai pengguna, kamu berhak:

• Menggunakan layanan sesuai paket yang dipilih
• Mendapatkan support untuk masalah teknis
• Mengakses dashboard dan fitur yang tersedia
• Mengupgrade atau downgrade paket
• Menghapus akun dan data kapan saja
• Mendapatkan informasi tentang status bot
• Mengajukan komplain melalui channel resmi
• Mendapatkan refund sesuai kebijakan (jika eligible)`
  },
  {
    icon: Shield,
    title: "Tanggung Jawab",
    content: `Pembagian tanggung jawab:

**Tanggung Jawab KIFZLDEV:**
• Menyediakan infrastruktur yang stabil
• Menjaga keamanan server dan data
• Memberikan support teknis
• Melakukan maintenance berkala

**Tanggung Jawab User:**
• Menjaga keamanan akun sendiri
• Memastikan bot tidak melanggar aturan
• Backup data penting secara mandiri
• Melaporkan masalah yang ditemukan

KIFZLDEV tidak bertanggung jawab atas:
• Kerugian akibat bot yang dibuat user
• Data yang hilang karena kelalaian user
• Downtime karena force majeure
• Tindakan user yang melanggar hukum`
  },
  {
    icon: Trash2,
    title: "Penghapusan Akun",
    content: `Ketentuan penghapusan akun:

**User bisa hapus akun:**
• Kapan saja melalui dashboard
• Semua data akan dihapus dalam 30 hari
• Premium yang tersisa tidak di-refund

**KIFZLDEV bisa hapus akun jika:**
• User melanggar Terms of Service
• Akun tidak aktif lebih dari 1 tahun
• Terdapat aktivitas mencurigakan
• Permintaan dari pihak berwenang

Setelah dihapus, username/email bisa didaftarkan ulang.`
  },
  {
    icon: Ban,
    title: "Penyalahgunaan Bot",
    content: `Jika bot kamu disalahgunakan:

• Tim kami akan investigasi laporan
• Bot bisa di-suspend sementara
• Kamu akan dihubungi untuk klarifikasi
• Jika terbukti, akun akan di-ban

Kategori penyalahgunaan:
• Bot spam yang mengganggu user
• Bot yang melakukan fraud
• Bot dengan konten ilegal
• Bot yang menyerang sistem lain

User bertanggung jawab penuh atas bot yang dibuat.`
  },
  {
    icon: Clock,
    title: "Sistem Ban",
    content: `Level sanksi yang diterapkan:

**Warning (Peringatan):**
• Pelanggaran ringan pertama kali
• Notifikasi via email/Telegram
• Tidak ada pembatasan akses

**Suspend (Penangguhan):**
• Pelanggaran sedang atau berulang
• Akses dashboard dibatasi
• Bot di-stop sementara
• Durasi: 1-7 hari

**Ban Permanen:**
• Pelanggaran berat
• Akun dihapus total
• Tidak ada refund
• IP bisa di-block`
  },
  {
    icon: Zap,
    title: "Sistem Auto Delete Idle",
    content: `Kebijakan akun tidak aktif:

• Akun free yang tidak login 90 hari: Warning
• Akun free yang tidak login 180 hari: Dihapus
• Bot yang offline 30 hari tanpa aktivitas: Di-stop
• Bot yang offline 60 hari: Dihapus dari server

Akun premium tidak terkena auto-delete selama masa berlaku.

Sebelum penghapusan, kami akan:
• Kirim notifikasi email 7 hari sebelum
• Kirim reminder via Telegram
• Berikan kesempatan untuk login/aktivasi ulang`
  }
];

export default function Terms() {
  return (
    <PageWrapper
      title="Kebijakan Layanan"
      subtitle="Syarat dan ketentuan penggunaan KIFZLDEV Aurora Panel"
    >
      <div className="mb-8 p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Berlaku sejak:</strong> November 2025. 
          Dengan menggunakan layanan kami, kamu dianggap telah membaca dan menyetujui 
          seluruh ketentuan di bawah ini.
        </p>
      </div>

      <div className="space-y-6">
        {sections.map((section, index) => (
          <Card key={section.title} className="glass neon-border" data-testid={`card-terms-${index}`}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-cyan-400" />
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
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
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
