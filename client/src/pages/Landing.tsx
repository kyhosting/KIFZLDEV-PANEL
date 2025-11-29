import { Link } from "wouter";
import { Bot, Shield, Zap, Settings, Code, Lock, Rocket, ChevronRight, ArrowRight, Server, Globe, Cpu, Database, Terminal, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const features = [
  {
    icon: Bot,
    title: "Hosting Bot Telegram",
    description: "Jalankan bot Telegram kamu 24/7 tanpa ribet. Server stabil dengan uptime tinggi.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Settings,
    title: "Panel User Premium",
    description: "Dashboard canggih buat kelola semua bot kamu. Interface modern dan gampang dipake.",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: Shield,
    title: "Panel Admin Private",
    description: "Kontrol penuh buat admin. Kelola user, validasi pembayaran, monitor sistem.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Zap,
    title: "Auto Inject Config",
    description: "Konfigurasi bot otomatis. Token, owner, limit - semua diatur sistem tanpa manual.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Code,
    title: "Developer Mode",
    description: "Akses API lengkap buat developer. Integrasi mudah dengan sistem kamu.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Lock,
    title: "Anti Cloning",
    description: "Proteksi tingkat tinggi. Bot kamu aman dari pencurian dan duplikasi ilegal.",
    color: "from-red-500 to-rose-500",
  },
];

const engineFeatures = [
  {
    version: "V1",
    tech: "NodeJS",
    icon: Terminal,
    features: ["Auto restart", "Callback realtime", "Log monitoring", "Token validation"],
    color: "purple",
  },
  {
    version: "V2",
    tech: "Python",
    icon: Cpu,
    features: ["Multi bot support", "CPU priority", "Virtual environment", "Premium features"],
    color: "cyan",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 aurora-bg" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
          <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-purple-400/10 rounded-full blur-2xl animate-float" style={{ animationDelay: "-1.5s" }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border mb-8">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm font-medium">Platform Hosting Bot Terbaik 2025</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
              <span className="gradient-text neon-text">KIFZLDEV</span>
              <br />
              <span className="text-foreground">Aurora Panel 2025</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Platform Hosting Bot Telegram Modern & Futuristik.
              <br className="hidden sm:block" />
              Dibangun oleh KIFZLDEV HQ — 2025
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="/api/login">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0 text-lg px-8 py-6 rounded-full neon-button" data-testid="button-mulai-sekarang">
                  <Rocket className="w-5 h-5 mr-2" />
                  Mulai Sekarang
                </Button>
              </a>
              <Link href="/fitur">
                <Button variant="outline" size="lg" className="w-full sm:w-auto neon-border text-lg px-8 py-6 rounded-full" data-testid="button-lihat-fitur">
                  Lihat Fitur
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="mt-16 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative mx-auto max-w-4xl">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-2xl blur-xl" />
              <div className="relative glass rounded-2xl p-6 md:p-8 border border-white/10">
                <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
                  <div>
                    <div className="text-2xl md:text-4xl font-display font-bold text-purple-400">99.9%</div>
                    <div className="text-xs md:text-sm text-muted-foreground mt-1">Uptime Server</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-4xl font-display font-bold text-cyan-400">24/7</div>
                    <div className="text-xs md:text-sm text-muted-foreground mt-1">Bot Online</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-4xl font-display font-bold gradient-text">V1 & V2</div>
                    <div className="text-xs md:text-sm text-muted-foreground mt-1">Engine Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-6 h-6 rotate-90 text-muted-foreground" />
        </div>
      </section>

      <section className="py-20 md:py-32 relative" id="features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold gradient-text mb-4">
              Fitur Lengkap & Modern
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Semua yang kamu butuhkan buat jalankan bot Telegram dengan profesional
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={feature.title} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <Card 
                  className="glass neon-border card-glow group transition-all duration-300 hover-glow h-full"
                  data-testid={`card-feature-${index}`}
                >
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Apa itu <span className="gradient-text">KIFZLDEV Aurora Panel</span>?
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  KIFZLDEV Aurora Panel adalah platform hosting bot Telegram terbaik di Indonesia. 
                  Kami menyediakan infrastruktur canggih buat jalankan bot kamu dengan stabil dan aman.
                </p>
                <p>
                  Dengan teknologi terkini, panel kami mendukung dua jenis engine bot — 
                  V1 berbasis NodeJS untuk performa cepat, dan V2 berbasis Python untuk fitur premium dengan multi-bot support.
                </p>
                <p>
                  Semua proses hosting ditangani otomatis. Mulai dari clone repository, install dependencies, 
                  inject konfigurasi, sampai monitoring realtime — kamu tinggal duduk manis.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <Server className="w-4 h-4 text-purple-400" />
                  <span>Server Premium</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="w-4 h-4 text-cyan-400" />
                  <span>Global CDN</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Database className="w-4 h-4 text-purple-400" />
                  <span>Auto Backup</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {engineFeatures.map((engine) => (
                <Card key={engine.version} className={`glass ${engine.color === 'purple' ? 'neon-border' : 'neon-border-cyan'}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${engine.color === 'purple' ? 'from-purple-500 to-purple-600' : 'from-cyan-500 to-cyan-600'} flex items-center justify-center`}>
                        <engine.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-display font-bold text-lg">Engine {engine.version}</div>
                        <div className="text-xs text-muted-foreground">{engine.tech}</div>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {engine.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className={`w-1.5 h-1.5 rounded-full ${engine.color === 'purple' ? 'bg-purple-400' : 'bg-cyan-400'}`} />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <Card className="glass neon-border overflow-hidden">
                <CardContent className="p-0">
                  <div className="p-4 border-b border-white/10 flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="ml-4 text-xs text-muted-foreground font-mono">security_system.py</span>
                  </div>
                  <div className="p-6 font-mono text-sm">
                    <div className="text-purple-400"># KIFZLDEV Security System</div>
                    <div className="mt-2">
                      <span className="text-cyan-400">class</span>
                      <span className="text-yellow-400"> SecurityCore</span>
                      <span className="text-white">:</span>
                    </div>
                    <div className="ml-4 mt-1">
                      <span className="text-cyan-400">def</span>
                      <span className="text-green-400"> __init__</span>
                      <span className="text-white">(self):</span>
                    </div>
                    <div className="ml-8 text-muted-foreground">
                      self.anti_cloning = <span className="text-green-400">True</span>
                    </div>
                    <div className="ml-8 text-muted-foreground">
                      self.anti_brute = <span className="text-green-400">True</span>
                    </div>
                    <div className="ml-8 text-muted-foreground">
                      self.lockdown = <span className="text-green-400">Enabled</span>
                    </div>
                    <div className="ml-8 text-muted-foreground">
                      self.firewall = <span className="text-yellow-400">"Active"</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Kenapa Harus <span className="gradient-text">KIFZLDEV</span>?
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Keamanan Tingkat Tinggi</h3>
                    <p className="text-sm text-muted-foreground">
                      Anti cloning, anti brute force, lockdown mode, firewall internal — 
                      bot kamu terlindungi dari segala ancaman.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Teknologi Otomatis</h3>
                    <p className="text-sm text-muted-foreground">
                      Auto inject config, auto restart, auto backup — 
                      semuanya berjalan tanpa perlu campur tangan manual.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <Cpu className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Performa Premium</h3>
                    <p className="text-sm text-muted-foreground">
                      Server kencang dengan CPU priority untuk user premium. 
                      Bot kamu bakal responsif dan cepat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-purple-500/10" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Siap Jalankan Bot Kamu?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Daftar sekarang dan rasakan pengalaman hosting bot Telegram paling keren. 
            Gratis untuk mulai!
          </p>
          <a href="/api/login">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0 text-lg px-12 py-6 rounded-full neon-button" data-testid="button-cta-coba-sekarang">
              Coba Sekarang — Gratis
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
