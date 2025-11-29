import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { Crown, Zap, Check, Upload, AlertCircle } from "lucide-react";

const plans = [
  {
    name: "7 Hari",
    price: "Rp 15.000",
    features: ["3 Bot", "Bot V2 Access", "Support Email"],
  },
  {
    name: "30 Hari",
    price: "Rp 50.000",
    features: ["5 Bot", "Bot V2 Access", "Priority Support", "Analytics"],
  },
  {
    name: "90 Hari",
    price: "Rp 120.000",
    features: ["10 Bot", "Bot V2 Access", "24/7 Support", "Advanced Analytics"],
  },
];

export default function PremiumUpgrade() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [step, setStep] = useState(1);

  const uploadMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await fetch("/api/payments", { method: "POST", body: formData });
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Pembayaran terkirim!",
        description: "Admin akan memvalidasi dalam 1-24 jam. Notifikasi akan dikirim ke Telegram.",
      });
      setStep(1);
      setSelectedPlan(null);
      setProofFile(null);
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
    },
    onError: () => {
      toast({ title: "Error", description: "Gagal mengirim bukti pembayaran", variant: "destructive" });
    },
  });

  const handleSubmit = async () => {
    if (!selectedPlan || !proofFile) {
      toast({ title: "Error", description: "Pilih paket dan upload bukti pembayaran" });
      return;
    }

    const formData = new FormData();
    formData.append("plan", selectedPlan);
    formData.append("proof", proofFile);
    uploadMutation.mutate(formData);
  };

  if (user?.isPremium) {
    return (
      <PageWrapper
        title="Akun Premium"
        subtitle="Kamu sudah memiliki akun premium"
      >
        <Card className="glass neon-border">
          <CardContent className="p-8 text-center">
            <Crown className="w-16 h-16 mx-auto mb-4 text-purple-400" />
            <h2 className="text-2xl font-semibold mb-2">Premium Aktif</h2>
            <p className="text-muted-foreground mb-4">
              Premium kamu akan expired: {user.premiumExpiresAt ? new Date(user.premiumExpiresAt).toLocaleDateString() : "Unlimited"}
            </p>
            <Button className="bg-gradient-to-r from-purple-600 to-cyan-600" data-testid="button-renew-premium">
              Perpanjang Premium
            </Button>
          </CardContent>
        </Card>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper
      title="Upgrade ke Premium"
      subtitle="Unlock fitur eksklusif dan bot unlimited dengan V2 Python Engine"
    >
      <div className="space-y-8">
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <Card
              key={plan.name}
              className={`glass neon-border cursor-pointer transition-all ${selectedPlan === plan.name ? "ring-2 ring-purple-500" : ""}`}
              onClick={() => { setSelectedPlan(plan.name); setStep(2); }}
              data-testid={`card-plan-${index}`}
            >
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  {plan.name}
                  {selectedPlan === plan.name && <Check className="w-5 h-5 text-purple-400" />}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-2xl font-display font-bold gradient-text">{plan.price}</div>
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${selectedPlan === plan.name ? "bg-gradient-to-r from-purple-600 to-cyan-600" : "variant-outline"}`}
                  onClick={() => { setSelectedPlan(plan.name); setStep(2); }}
                >
                  Pilih Paket
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {step === 2 && selectedPlan && (
          <Card className="glass neon-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Upload Bukti Pembayaran QRIS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex gap-3">
                <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Transfer ke QRIS</p>
                  <p>Lakukan pembayaran terlebih dahulu, kemudian upload bukti screenshot yang jelas menunjukkan nominal, tanggal, dan status berhasil.</p>
                </div>
              </div>

              <div className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center hover:border-white/40 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setProofFile(e.currentTarget.files?.[0] || null)}
                  className="hidden"
                  id="proof-upload"
                  data-testid="input-proof-file"
                />
                <label htmlFor="proof-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                  <p className="font-medium mb-1">Klik untuk upload bukti pembayaran</p>
                  <p className="text-xs text-muted-foreground">{proofFile?.name || "PNG, JPG, max 5MB"}</p>
                </label>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Ringkasan Pesanan</p>
                <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Paket Premium:</span>
                    <span className="font-medium">{selectedPlan}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge className="bg-yellow-500/20 text-yellow-300">Pending Validasi</Badge>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => { setStep(1); setSelectedPlan(null); }} data-testid="button-back-plan">
                  Kembali
                </Button>
                <Button
                  className="flex-1 bg-gradient-to-r from-purple-600 to-cyan-600"
                  onClick={handleSubmit}
                  disabled={!proofFile || uploadMutation.isPending}
                  data-testid="button-submit-payment"
                >
                  {uploadMutation.isPending ? "Mengirim..." : "Kirim Bukti Pembayaran"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </PageWrapper>
  );
}
