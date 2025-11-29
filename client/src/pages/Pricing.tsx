import { Link } from "wouter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Check, X, Zap, Crown, Rocket, Star } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const pricingPlans = [
  {
    name: "Free",
    price: "Rp 0",
    period: "Selamanya",
    description: "Untuk mulai coba platform",
    icon: Zap,
    color: "gray",
    features: [
      { text: "1 Bot V1 (NodeJS)", included: true },
      { text: "Auto restart", included: true },
      { text: "Dashboard basic", included: true },
      { text: "Callback 5 detik", included: true },
      { text: "Bot V2 (Python)", included: false },
      { text: "Multi-bot support", included: false },
      { text: "CPU Priority", included: false },
      { text: "Developer API", included: false },
      { text: "Priority support", included: false },
    ],
    cta: "Daftar Gratis",
    popular: false,
  },
  {
    name: "Premium 7 Hari",
    price: "Rp 15.000",
    period: "7 hari",
    description: "Cocok untuk trial premium",
    icon: Crown,
    color: "purple",
    features: [
      { text: "Semua fitur Free", included: true },
      { text: "3 Bot V1 atau V2", included: true },
      { text: "Bot V2 (Python)", included: true },
      { text: "CPU Priority medium", included: true },
      { text: "Developer API basic", included: true },
      { text: "Email support", included: true },
      { text: "Multi-bot support", included: false },
      { text: "CPU Priority high", included: false },
      { text: "Priority support 24/7", included: false },
    ],
    cta: "Upgrade Now",
    popular: false,
  },
  {
    name: "Premium 30 Hari",
    price: "Rp 50.000",
    period: "30 hari",
    description: "Paling populer untuk user aktif",
    icon: Rocket,
    color: "cyan",
    features: [
      { text: "Semua fitur Premium 7 Hari", included: true },
      { text: "5 Bot V1 atau V2", included: true },
      { text: "Multi-bot support", included: true },
      { text: "CPU Priority high", included: true },
      { text: "Developer API full", included: true },
      { text: "Priority support", included: true },
      { text: "Custom config", included: true },
      { text: "Analytics dashboard", included: true },
      { text: "Early access fitur baru", included: false },
    ],
    cta: "Upgrade Now",
    popular: true,
  },
  {
    name: "Premium 90 Hari",
    price: "Rp 120.000",
    period: "90 hari",
    description: "Best value untuk power user",
    icon: Star,
    color: "gold",
    features: [
      { text: "Semua fitur Premium 30 Hari", included: true },
      { text: "10 Bot V1 atau V2", included: true },
      { text: "CPU Priority highest", included: true },
      { text: "Priority support 24/7", included: true },
      { text: "Early access fitur baru", included: true },
      { text: "Custom branding (logo)", included: true },
      { text: "Dedicated resources", included: true },
      { text: "Direct admin contact", included: true },
      { text: "Backup priority", included: true },
    ],
    cta: "Upgrade Now",
    popular: false,
    bestValue: true,
  },
];

export default function Pricing() {
  const { isAuthenticated } = useAuth();

  const handleUpgrade = (plan: string) => {
    if (!isAuthenticated) {
      window.location.href = "/api/login";
    } else {
      window.location.href = `/dashboard?upgrade=${plan}`;
    }
  };

  return (
    <PageWrapper
      title="Harga & Paket"
      subtitle="Pilih paket yang sesuai dengan kebutuhan kamu"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {pricingPlans.map((plan, index) => (
          <div key={plan.name} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <Card 
              className={`relative glass ${plan.popular ? 'neon-border-cyan ring-2 ring-cyan-500/50 hover-glow' : 'neon-border hover-glow'} ${plan.bestValue ? 'ring-2 ring-yellow-500/50' : ''} transition-all duration-300 h-full`}
              data-testid={`pricing-card-${index}`}
            >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white border-0 px-4">
                  Paling Populer
                </Badge>
              </div>
            )}
            {plan.bestValue && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0 px-4">
                  Best Value
                </Badge>
              </div>
            )}
            <CardHeader className="text-center pb-2">
              <div className={`w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4 ${
                plan.color === 'gray' ? 'bg-gray-500/20' :
                plan.color === 'purple' ? 'bg-purple-500/20' :
                plan.color === 'cyan' ? 'bg-cyan-500/20' :
                'bg-yellow-500/20'
              }`}>
                <plan.icon className={`w-7 h-7 ${
                  plan.color === 'gray' ? 'text-gray-400' :
                  plan.color === 'purple' ? 'text-purple-400' :
                  plan.color === 'cyan' ? 'text-cyan-400' :
                  'text-yellow-400'
                }`} />
              </div>
              <h3 className="text-lg font-display font-bold">{plan.name}</h3>
              <p className="text-sm text-muted-foreground">{plan.description}</p>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="text-center mb-6">
                <span className="text-3xl font-display font-bold gradient-text">{plan.price}</span>
                <span className="text-muted-foreground text-sm">/{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center gap-2 text-sm">
                    {feature.included ? (
                      <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-muted-foreground/50 flex-shrink-0" />
                    )}
                    <span className={feature.included ? 'text-foreground' : 'text-muted-foreground/50'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.color === 'gray' ? 'bg-gray-600 hover:bg-gray-500' :
                  plan.popular ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400' :
                  plan.bestValue ? 'bg-gradient-to-r from-yellow-600 to-orange-500 hover:from-yellow-500 hover:to-orange-400' :
                  'bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400'
                } border-0`}
                onClick={() => handleUpgrade(plan.name)}
                data-testid={`button-upgrade-${index}`}
              >
                {plan.cta}
              </Button>
            </CardContent>
          </Card>
            </div>
        ))}
      </div>

      <div className="mt-12">
        <Card className="glass neon-border">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-center">Metode Pembayaran</h3>
            <div className="grid sm:grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-lg bg-white/5">
                <div className="font-medium mb-1">QRIS</div>
                <p className="text-sm text-muted-foreground">Semua e-wallet & bank</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <div className="font-medium mb-1">Transfer Bank</div>
                <p className="text-sm text-muted-foreground">BCA, BRI, Mandiri, dll</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <div className="font-medium mb-1">E-Wallet</div>
                <p className="text-sm text-muted-foreground">GoPay, OVO, DANA, dll</p>
              </div>
            </div>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Pembayaran divalidasi manual oleh admin dalam 1-24 jam kerja
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 text-center">
        <p className="text-muted-foreground mb-4">
          Punya pertanyaan tentang paket?
        </p>
        <Link href="/faq">
          <Button variant="outline" className="neon-border" data-testid="button-faq-link">
            Lihat FAQ
          </Button>
        </Link>
      </div>
    </PageWrapper>
  );
}
