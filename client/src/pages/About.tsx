import { Zap, Target, Eye, Users, Server, Shield, Code, Rocket, Bot, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";

const teamMembers = [
  {
    role: "Lead Developer",
    description: "Arsitektur sistem dan core engine",
    icon: Code,
  },
  {
    role: "Backend Engineer",
    description: "API development dan database",
    icon: Server,
  },
  {
    role: "Security Specialist",
    description: "Proteksi sistem dan firewall",
    icon: Shield,
  },
  {
    role: "Bot Engineer",
    description: "Engine V1 & V2 development",
    icon: Bot,
  },
];

const technologies = [
  "Node.js", "Python", "PostgreSQL", "Redis", "Docker", 
  "Telegram API", "Express.js", "React", "TypeScript"
];

export default function About() {
  return (
    <PageWrapper
      title="Tentang Kami"
      subtitle="Kenalan sama tim di balik KIFZLDEV Aurora Panel"
    >
      <div className="space-y-16">
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-display font-bold mb-4 gradient-text">Sejarah KIFZLDEV</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                KIFZLDEV didirikan pada tahun 2024 oleh sekelompok developer yang punya passion 
                di bidang automation dan bot Telegram. Kami melihat banyak orang kesulitan 
                hosting bot mereka sendiri — ribet, mahal, dan sering error.
              </p>
              <p>
                Dari situlah ide Aurora Panel lahir. Platform yang bikin hosting bot jadi 
                gampang banget. Tinggal masukin token, klik start, beres. Semua proses teknis 
                kami yang urus.
              </p>
              <p>
                Sekarang di tahun 2025, Aurora Panel udah jadi platform hosting bot terpercaya 
                dengan ratusan user aktif. Kami terus develop fitur baru dan ningkatin keamanan 
                biar user makin nyaman.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-2xl blur-2xl" />
            <Card className="relative glass neon-border">
              <CardContent className="p-8 text-center">
                <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center mb-6">
                  <Zap className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-display font-bold gradient-text mb-2">KIFZLDEV HQ</h3>
                <p className="text-muted-foreground">Building the Future of Bot Hosting</p>
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="text-3xl font-display font-bold text-purple-400">2025</div>
                  <div className="text-sm text-muted-foreground">Established</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="glass neon-border">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <Eye className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-display font-bold">Visi Kami</h3>
                </div>
                <p className="text-muted-foreground">
                  Jadi platform hosting bot Telegram nomor satu di Indonesia dan Asia Tenggara. 
                  Kami pengen setiap developer bisa jalankan bot mereka dengan mudah, aman, 
                  dan terjangkau. Teknologi canggih yang accessible buat semua orang.
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass neon-border-cyan">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <Target className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-display font-bold">Misi Kami</h3>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2" />
                    <span>Sediakan infrastruktur hosting yang stabil dan reliable</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2" />
                    <span>Develop fitur keamanan tingkat enterprise</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2" />
                    <span>Buat interface yang user-friendly buat semua level</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2" />
                    <span>Support developer dengan dokumentasi lengkap</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="animate-slide-up">
          <h2 className="text-2xl font-display font-bold mb-8 text-center gradient-text">
            Tim Developer
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div key={member.role} className="animate-slide-up" style={{ animationDelay: `${index * 75}ms` }}>
                <Card className="glass neon-border card-glow hover-glow transition-all duration-300 h-full" data-testid={`card-team-${index}`}>
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 mx-auto rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center mb-4 border border-white/10">
                    <member.icon className="w-10 h-10 text-purple-400" />
                  </div>
                  <h3 className="font-semibold mb-1">{member.role}</h3>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-6">
            Tim kami bekerja remote dari berbagai kota di Indonesia
          </p>
        </section>

        <section className="animate-slide-up" style={{ animationDelay: "200ms" }}>
          <h2 className="text-2xl font-display font-bold mb-8 text-center gradient-text">
            Teknologi yang Kami Pakai
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, idx) => (
              <div 
                key={tech}
                className="px-4 py-2 rounded-full glass neon-border text-sm font-medium hover-glow transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {tech}
              </div>
            ))}
          </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-8">
          <Card className="glass neon-border">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Rocket className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-xl font-display font-bold">Kenapa Platform Ini Dibuat</h3>
              </div>
              <p className="text-muted-foreground">
                Dulu hosting bot itu ribet banget. Harus sewa VPS, setup server, install 
                dependencies, configure environment — banyak yang nyerah di tengah jalan. 
                Kami bikin Aurora Panel supaya semua orang bisa hosting bot tanpa perlu 
                jago server. Cukup punya token bot, sisanya kami yang handle.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass neon-border-cyan">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-xl font-display font-bold">Komitmen Keamanan & Privasi</h3>
              </div>
              <p className="text-muted-foreground">
                Data kamu adalah prioritas kami. Semua token bot disimpan dengan enkripsi 
                tingkat tinggi. Kami gak pernah akses atau baca isi percakapan bot kamu. 
                Sistem monitoring kami cuma buat mastiin bot jalan lancar, bukan buat 
                ngintip data pribadi.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="text-center">
          <Card className="glass neon-border inline-block">
            <CardContent className="p-8">
              <h3 className="text-xl font-display font-bold mb-4">Brand Identity</h3>
              <div className="flex items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-display font-bold text-2xl gradient-text">KIFZLDEV</div>
                  <div className="text-sm text-muted-foreground">Aurora Panel 2025</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </PageWrapper>
  );
}
