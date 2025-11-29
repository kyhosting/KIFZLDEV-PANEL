import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { 
  Shield, Lock, AlertTriangle, Flame, KeyRound, Clock, 
  FileWarning, Eye, Database, Cpu, CheckCircle 
} from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "Anti Cloning",
    status: "active",
    description: "Proteksi lengkap terhadap duplikasi dan pencurian bot",
    details: [
      "Fingerprint folder unik untuk setiap bot",
      "Hash file signature yang terenkripsi",
      "Domain binding - bot hanya jalan di server resmi",
      "Deteksi otomatis jika ada modifikasi ilegal",
      "Auto-shutdown jika terdeteksi clone"
    ]
  },
  {
    icon: Shield,
    title: "Anti Rename Developer",
    status: "active",
    description: "Mencegah perubahan kredit developer dalam kode bot",
    details: [
      "Monitoring file-file kritis bot",
      "Hash checking untuk file utama",
      "Alert ke admin jika ada modifikasi",
      "Auto-restore ke versi original",
      "Log semua percobaan modifikasi"
    ]
  },
  {
    icon: Flame,
    title: "Lockdown Mode",
    status: "active",
    description: "Sistem freeze otomatis saat terdeteksi ancaman",
    details: [
      "Aktif setelah 3x gagal login",
      "Deteksi brute force attack",
      "Deteksi file tampering",
      "Freeze akun selama 5 menit",
      "Notifikasi otomatis ke admin",
      "Log detail aktivitas mencurigakan"
    ]
  },
  {
    icon: AlertTriangle,
    title: "Firewall Internal",
    status: "active",
    description: "Layer keamanan multi-level untuk proteksi server",
    details: [
      "Rate limiting untuk login (5 request/menit)",
      "Rate limiting untuk OTP (1 request/30 detik)",
      "Proteksi anti-DDoS ringan",
      "Auto-block IP mencurigakan",
      "Unblock otomatis setelah cooldown",
      "Whitelist untuk IP trusted"
    ]
  },
  {
    icon: KeyRound,
    title: "Anti Brute Force OTP",
    status: "active",
    description: "Proteksi khusus untuk sistem verifikasi OTP",
    details: [
      "OTP valid hanya 5 menit",
      "Cooldown 30 detik antar request",
      "Maksimal 3x percobaan salah",
      "Lockdown setelah melebihi limit",
      "OTP baru invalidate yang lama",
      "Notifikasi Telegram untuk setiap OTP"
    ]
  },
  {
    icon: Clock,
    title: "Auto Logout 24 Jam",
    status: "active",
    description: "Session management untuk keamanan akun",
    details: [
      "Session expired otomatis setelah 24 jam",
      "Force logout jika ada login dari device baru",
      "Notifikasi setiap ada login baru",
      "Opsi 'Ingat Saya' dengan token aman",
      "Revoke semua session dari dashboard"
    ]
  },
  {
    icon: FileWarning,
    title: "File Tamper Detection",
    status: "active",
    description: "Monitoring perubahan file bot secara real-time",
    details: [
      "Hash checking setiap 5 menit",
      "Deteksi perubahan file konfigurasi",
      "Alert jika ada file baru mencurigakan",
      "Log history perubahan file",
      "Auto-quarantine file berbahaya"
    ]
  },
  {
    icon: Eye,
    title: "Bot Monitoring",
    status: "active",
    description: "Pemantauan status dan aktivitas bot 24/7",
    details: [
      "Callback status setiap 5 detik",
      "Deteksi crash dan auto-restart",
      "Memory usage monitoring",
      "CPU usage tracking",
      "Network activity logging",
      "Error alerting via Telegram"
    ]
  },
  {
    icon: Database,
    title: "Automatic Backup",
    status: "active",
    description: "Backup otomatis untuk data penting",
    details: [
      "Daily backup ke cloud storage",
      "Backup sebelum maintenance",
      "Enkripsi AES-256 untuk backup",
      "Retensi 7 hari rolling backup",
      "Restore point available",
      "Backup verification check"
    ]
  },
  {
    icon: Cpu,
    title: "SQL Optimize",
    status: "active",
    description: "Optimisasi database untuk performa maksimal",
    details: [
      "Query optimization otomatis",
      "Index management",
      "Connection pooling",
      "Slow query detection",
      "Auto vacuum scheduling",
      "Performance monitoring"
    ]
  }
];

export default function Security() {
  return (
    <PageWrapper
      title="Keamanan Sistem"
      subtitle="Dokumentasi lengkap sistem keamanan KIFZLDEV Aurora Panel"
    >
      <div className="mb-8">
        <Card className="glass neon-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Status Keamanan: Aktif</h3>
                <p className="text-sm text-muted-foreground">
                  Semua sistem keamanan berjalan normal. Last scan: Just now
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {securityFeatures.map((feature, index) => (
          <Card key={feature.title} className="glass neon-border card-glow" data-testid={`card-security-${index}`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{feature.title}</h3>
                    <span className="inline-flex items-center gap-1 text-xs text-green-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      Active
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
              <ul className="space-y-2">
                {feature.details.map((detail, dIndex) => (
                  <li key={dIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12">
        <Card className="glass neon-border">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4">Laporan Keamanan</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Jika kamu menemukan kerentanan keamanan atau bug, silakan laporkan ke tim kami 
              melalui halaman kontak. Kami menghargai setiap kontribusi untuk keamanan platform.
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Responsible disclosure</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Bug bounty program</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Quick response time</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
