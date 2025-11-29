import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { 
  Bot, Shield, Zap, Settings, Code, Lock, Server, Cpu, 
  Database, RefreshCw, Bell, Clock, Key, Globe, 
  Terminal, FileCode, BarChart3, Users
} from "lucide-react";

const mainFeatures = [
  {
    icon: Bot,
    title: "Hosting Bot Telegram",
    description: "Jalankan bot Telegram kamu 24/7 tanpa ribet. Server stabil dengan uptime 99.9%. Support NodeJS (V1) dan Python (V2).",
    highlights: ["Auto restart", "24/7 uptime", "Multi-engine support"],
    color: "purple"
  },
  {
    icon: Settings,
    title: "Panel User Premium",
    description: "Dashboard canggih buat kelola semua bot kamu. Interface modern, responsive, dan gampang dipake. Real-time monitoring.",
    highlights: ["Real-time status", "Easy management", "Mobile friendly"],
    color: "cyan"
  },
  {
    icon: Shield,
    title: "Panel Admin Private",
    description: "Kontrol penuh buat admin. Kelola user, validasi pembayaran, monitor sistem keamanan, dan backup database.",
    highlights: ["User management", "Payment validation", "System monitoring"],
    color: "purple"
  },
  {
    icon: Zap,
    title: "Auto Inject Config",
    description: "Konfigurasi bot otomatis. Token, owner ID, limit request, CPU priority — semua diatur sistem tanpa manual.",
    highlights: ["Zero config hassle", "Auto environment", "Smart defaults"],
    color: "cyan"
  },
  {
    icon: Code,
    title: "Developer Mode",
    description: "Akses API lengkap buat developer. Endpoint untuk integrasi, callback system, dan custom configuration.",
    highlights: ["REST API", "Webhook support", "Full documentation"],
    color: "purple"
  },
  {
    icon: Lock,
    title: "Anti Cloning",
    description: "Proteksi tingkat tinggi. Fingerprint folder, hash file signature, domain binding — bot kamu aman dari pencurian.",
    highlights: ["File protection", "Domain lock", "Tamper detection"],
    color: "cyan"
  }
];

const technicalFeatures = [
  { icon: Server, title: "Server Premium", desc: "Infrastructure tier-1 dengan SSD NVMe" },
  { icon: Cpu, title: "CPU Priority", desc: "Prioritas prosesor untuk user premium" },
  { icon: Database, title: "Auto Backup", desc: "Backup otomatis harian ke cloud storage" },
  { icon: RefreshCw, title: "Auto Restart", desc: "Restart otomatis jika bot crash" },
  { icon: Bell, title: "Notifikasi Telegram", desc: "Alert real-time ke Telegram kamu" },
  { icon: Clock, title: "Uptime Monitoring", desc: "Monitor 24/7 dengan callback 5 detik" },
  { icon: Key, title: "Token Encryption", desc: "Semua token dienkripsi AES-256" },
  { icon: Globe, title: "Global CDN", desc: "Response cepat dari mana aja" },
  { icon: Terminal, title: "Log Viewer", desc: "Lihat log bot real-time dari panel" },
  { icon: FileCode, title: "Config Editor", desc: "Edit config langsung dari dashboard" },
  { icon: BarChart3, title: "Statistics", desc: "Statistik penggunaan dan performa" },
  { icon: Users, title: "Multi User", desc: "Satu akun bisa kelola banyak bot" },
];

const engineComparison = [
  { feature: "Bahasa", v1: "NodeJS", v2: "Python" },
  { feature: "Multi Bot", v1: "1 bot/akun", v2: "Unlimited (premium)" },
  { feature: "CPU Priority", v1: "Standard", v2: "High Priority" },
  { feature: "Callback", v1: "5 detik", v2: "5 detik" },
  { feature: "Virtual Env", v1: "NPM", v2: "Python venv" },
  { feature: "Auto Restart", v1: "Ya", v2: "Ya" },
  { feature: "Log Monitoring", v1: "Ya", v2: "Ya + Advanced" },
  { feature: "API Access", v1: "Basic", v2: "Full Access" },
];

export default function Features() {
  return (
    <PageWrapper
      title="Fitur Platform"
      subtitle="Semua fitur canggih yang bikin hosting bot jadi gampang"
    >
      <div className="space-y-16">
        <section>
          <h2 className="text-2xl font-display font-bold mb-8 gradient-text">Fitur Utama</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mainFeatures.map((feature, index) => (
              <div key={feature.title} className="animate-slide-up" style={{ animationDelay: `${index * 75}ms` }}>
                <Card 
                  className={`glass ${feature.color === 'purple' ? 'neon-border' : 'neon-border-cyan'} card-glow hover-glow transition-all duration-300 h-full`}
                  data-testid={`card-main-feature-${index}`}
                >
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color === 'purple' ? 'from-purple-500 to-purple-600' : 'from-cyan-500 to-cyan-600'} flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {feature.highlights.map((highlight) => (
                      <span 
                        key={highlight}
                        className={`text-xs px-2 py-1 rounded-full ${feature.color === 'purple' ? 'bg-purple-500/20 text-purple-300' : 'bg-cyan-500/20 text-cyan-300'}`}
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-display font-bold mb-8 gradient-text">Fitur Teknis</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {technicalFeatures.map((feature, index) => (
              <div key={feature.title} className="animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                <Card className="glass neon-border hover-glow transition-all duration-300 h-full" data-testid={`card-tech-feature-${index}`}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <feature.icon className="w-5 h-5 text-purple-400" />
                    <span className="font-medium text-sm">{feature.title}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{feature.desc}</p>
                </CardContent>
              </Card>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-display font-bold mb-8 gradient-text">Perbandingan Engine</h2>
          <Card className="glass neon-border overflow-hidden">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-4 font-semibold">Fitur</th>
                      <th className="text-center p-4 font-semibold">
                        <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300">Engine V1</span>
                      </th>
                      <th className="text-center p-4 font-semibold">
                        <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300">Engine V2</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {engineComparison.map((row, index) => (
                      <tr key={row.feature} className="border-b border-white/5 last:border-0">
                        <td className="p-4 text-muted-foreground">{row.feature}</td>
                        <td className="p-4 text-center">{row.v1}</td>
                        <td className="p-4 text-center">{row.v2}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Engine V2 memerlukan akun Premium aktif
          </p>
        </section>
      </div>
    </PageWrapper>
  );
}
