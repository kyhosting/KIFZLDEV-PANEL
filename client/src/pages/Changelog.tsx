import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Shield, Paintbrush, Bug, Zap, Box } from "lucide-react";

const changelogData = [
  {
    version: "V2025.5",
    date: "November 2025",
    type: "major",
    title: "Aurora Panel 2025 Launch",
    changes: [
      { type: "new", text: "Launch resmi Aurora Panel 2025 dengan desain baru" },
      { type: "new", text: "Tema neon futuristik dengan animasi aurora" },
      { type: "new", text: "Dokumentasi lengkap dan Developer API" },
      { type: "new", text: "Sistem keamanan tingkat enterprise" },
      { type: "improved", text: "Performa callback bot 50% lebih cepat" },
    ]
  },
  {
    version: "V2025.4",
    date: "Oktober 2025",
    type: "feature",
    title: "Bot Engine V2 Release",
    changes: [
      { type: "new", text: "Engine V2 berbasis Python dengan fitur premium" },
      { type: "new", text: "Multi-bot support untuk user premium" },
      { type: "new", text: "CPU priority system untuk performa lebih baik" },
      { type: "new", text: "Internal API key untuk integrasi developer" },
      { type: "improved", text: "Virtual environment otomatis untuk setiap bot" },
    ]
  },
  {
    version: "V2025.3",
    date: "September 2025",
    type: "security",
    title: "Security Enhancement",
    changes: [
      { type: "security", text: "Anti-cloning system dengan fingerprint folder" },
      { type: "security", text: "Lockdown mode untuk proteksi brute force" },
      { type: "security", text: "File tamper detection real-time" },
      { type: "security", text: "Auto-logout setelah 24 jam inaktif" },
      { type: "fixed", text: "Fix vulnerability pada endpoint callback" },
    ]
  },
  {
    version: "V2025.2",
    date: "Agustus 2025",
    type: "ui",
    title: "Dashboard Redesign",
    changes: [
      { type: "new", text: "Dashboard baru dengan glassmorphism effect" },
      { type: "new", text: "Real-time status monitoring dengan chart" },
      { type: "improved", text: "Mobile responsive design" },
      { type: "improved", text: "Navigation lebih smooth tanpa reload" },
      { type: "fixed", text: "Fix layout issue di Safari browser" },
    ]
  },
  {
    version: "V2025.1",
    date: "Juli 2025",
    type: "feature",
    title: "Premium System Launch",
    changes: [
      { type: "new", text: "Sistem premium dengan 3 tier paket" },
      { type: "new", text: "Pembayaran via QRIS dengan validasi admin" },
      { type: "new", text: "Notifikasi Telegram untuk status premium" },
      { type: "new", text: "Dashboard admin untuk validasi pembayaran" },
      { type: "improved", text: "User ID dengan format KIFZUSR-XXXXXX" },
    ]
  },
  {
    version: "V2024.12",
    date: "Desember 2024",
    type: "bugfix",
    title: "Stability Improvements",
    changes: [
      { type: "fixed", text: "Fix memory leak pada long-running bots" },
      { type: "fixed", text: "Fix callback timeout pada high traffic" },
      { type: "fixed", text: "Fix duplicate OTP submission" },
      { type: "improved", text: "Optimasi query database" },
      { type: "improved", text: "Logging system lebih detail" },
    ]
  },
  {
    version: "V2024.11",
    date: "November 2024",
    type: "major",
    title: "Initial Beta Release",
    changes: [
      { type: "new", text: "Launch beta KIFZLDEV Panel" },
      { type: "new", text: "Bot Engine V1 berbasis NodeJS" },
      { type: "new", text: "Login dengan Google OAuth" },
      { type: "new", text: "Dashboard user basic" },
      { type: "new", text: "Auto restart bot system" },
    ]
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case "major": return <Sparkles className="w-4 h-4" />;
    case "security": return <Shield className="w-4 h-4" />;
    case "ui": return <Paintbrush className="w-4 h-4" />;
    case "bugfix": return <Bug className="w-4 h-4" />;
    case "feature": return <Zap className="w-4 h-4" />;
    default: return <Box className="w-4 h-4" />;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "major": return "bg-purple-500/20 text-purple-300 border-purple-500/30";
    case "security": return "bg-red-500/20 text-red-300 border-red-500/30";
    case "ui": return "bg-cyan-500/20 text-cyan-300 border-cyan-500/30";
    case "bugfix": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
    case "feature": return "bg-green-500/20 text-green-300 border-green-500/30";
    default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
  }
};

const getChangeColor = (type: string) => {
  switch (type) {
    case "new": return "text-green-400";
    case "improved": return "text-cyan-400";
    case "fixed": return "text-yellow-400";
    case "security": return "text-red-400";
    default: return "text-muted-foreground";
  }
};

const getChangeLabel = (type: string) => {
  switch (type) {
    case "new": return "BARU";
    case "improved": return "UPGRADE";
    case "fixed": return "FIX";
    case "security": return "SECURITY";
    default: return type.toUpperCase();
  }
};

export default function Changelog() {
  return (
    <PageWrapper
      title="Changelog"
      subtitle="Riwayat update dan perubahan KIFZLDEV Aurora Panel"
    >
      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-cyan-500 to-purple-500 hidden md:block" />
        
        <div className="space-y-8">
          {changelogData.map((release, index) => (
            <div key={release.version} className="relative" data-testid={`changelog-item-${index}`}>
              <div className="hidden md:block absolute left-6 w-4 h-4 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 border-4 border-background" />
              
              <Card className="glass neon-border md:ml-16">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <h2 className="text-xl font-display font-bold gradient-text">
                      {release.version}
                    </h2>
                    <Badge variant="outline" className={`gap-1.5 ${getTypeColor(release.type)}`}>
                      {getTypeIcon(release.type)}
                      {release.type.toUpperCase()}
                    </Badge>
                    <span className="text-sm text-muted-foreground">{release.date}</span>
                  </div>
                  
                  <h3 className="font-semibold mb-4">{release.title}</h3>
                  
                  <ul className="space-y-2">
                    {release.changes.map((change, cIndex) => (
                      <li key={cIndex} className="flex items-start gap-3 text-sm">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded ${getChangeColor(change.type)} bg-current/10`}>
                          {getChangeLabel(change.type)}
                        </span>
                        <span className="text-muted-foreground">{change.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-muted-foreground">
          Lebih banyak update akan datang. Stay tuned!
        </p>
      </div>
    </PageWrapper>
  );
}
