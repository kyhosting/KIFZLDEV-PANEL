import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import type { Affiliate } from "@shared/schema";
import { Copy, Users, TrendingUp, DollarSign, Share2, CheckCircle } from "lucide-react";

export default function Reseller() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [copiedCode, setCopiedCode] = useState(false);

  const { data: affiliate, isLoading } = useQuery<Affiliate>({
    queryKey: ["/api/affiliates/me"],
    enabled: isAuthenticated,
  });

  const copyReferralCode = () => {
    if (affiliate?.referralCode) {
      navigator.clipboard.writeText(affiliate.referralCode);
      setCopiedCode(true);
      toast({
        title: "Berhasil",
        description: "Kode referral sudah disalin ke clipboard!",
      });
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const getReferralLink = () => {
    if (!affiliate?.referralCode) return "";
    return `${window.location.origin}?ref=${affiliate.referralCode}`;
  };

  const copyReferralLink = () => {
    navigator.clipboard.writeText(getReferralLink());
    toast({
      title: "Berhasil",
      description: "Link referral sudah disalin!",
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Silakan login untuk akses halaman ini</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col dark">
      <Header />
      <main className="flex-1 py-8 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              Program Reseller
            </h1>
            <p className="text-muted-foreground">
              Dapatkan komisi hingga 20% dari setiap referral yang berhasil
            </p>
          </div>

          {/* Main Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-purple-300">
                  Kode Referral
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-400 font-mono">
                  {affiliate?.referralCode || "Loading..."}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-cyan-300">
                  <Users className="w-4 h-4" />
                  Total Referral
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-cyan-400">
                  {affiliate?.totalReferrals || 0}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-green-300">
                  <DollarSign className="w-4 h-4" />
                  Total Komisi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-400">
                  Rp {(affiliate?.totalCommission || 0).toLocaleString("id-ID")}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-orange-300">
                  <TrendingUp className="w-4 h-4" />
                  Komisi Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-orange-400">
                  {affiliate?.commissionRate || 10}%
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Referral Link Section */}
          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 mb-8">
            <CardHeader>
              <CardTitle className="text-purple-300 flex items-center gap-2">
                <Share2 className="w-5 h-5" />
                Bagikan Referral Link
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-background/50 p-4 rounded-lg border border-purple-500/20">
                  <p className="text-xs text-muted-foreground mb-2">Link Referral Anda:</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={getReferralLink()}
                      readOnly
                      className="flex-1 px-3 py-2 rounded-md bg-background border border-purple-500/30 text-foreground text-sm font-mono"
                      data-testid="input-referral-link"
                    />
                    <Button
                      onClick={copyReferralLink}
                      className="gap-2 bg-purple-600 hover:bg-purple-700"
                      data-testid="button-copy-link"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="bg-background/50 p-4 rounded-lg border border-cyan-500/20">
                  <p className="text-xs text-muted-foreground mb-2">Kode Referral:</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={affiliate?.referralCode || ""}
                      readOnly
                      className="flex-1 px-3 py-2 rounded-md bg-background border border-cyan-500/30 text-foreground text-sm font-mono"
                      data-testid="input-referral-code"
                    />
                    <Button
                      onClick={copyReferralCode}
                      className="gap-2 bg-cyan-600 hover:bg-cyan-700"
                      data-testid="button-copy-code"
                    >
                      <Copy className="w-4 h-4" />
                      {copiedCode ? "Disalin!" : "Salin"}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* How It Works */}
          <Card className="bg-background/50 border-purple-500/30 mb-8">
            <CardHeader>
              <CardTitle className="text-purple-300">Cara Kerja Program Reseller</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-purple-500/20 border border-purple-500/50">
                      <span className="text-purple-300 font-bold">1</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Bagikan Link Referral</h3>
                    <p className="text-sm text-muted-foreground">
                      Bagikan link atau kode referral Anda kepada teman dan keluarga
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-purple-500/20 border border-purple-500/50">
                      <span className="text-purple-300 font-bold">2</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Mereka Mendaftar</h3>
                    <p className="text-sm text-muted-foreground">
                      Ketika mereka mendaftar melalui link/kode Anda, mereka akan terhubung dengan akun Anda
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-purple-500/20 border border-purple-500/50">
                      <span className="text-purple-300 font-bold">3</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Mereka Subscribe Premium</h3>
                    <p className="text-sm text-muted-foreground">
                      Ketika referral Anda membeli paket premium, Anda akan mendapat komisi otomatis
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-purple-500/20 border border-purple-500/50">
                      <span className="text-purple-300 font-bold">4</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Komisi Masuk Otomatis</h3>
                    <p className="text-sm text-muted-foreground">
                      Komisi akan langsung ditambahkan ke akun Anda dan bisa dicairkan kapan saja
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Komisi Tiers */}
          <Card className="bg-background/50 border-green-500/30">
            <CardHeader>
              <CardTitle className="text-green-300">Komisi Berdasarkan Tier</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30">
                  <h3 className="font-bold text-purple-300 mb-2">Silver Tier</h3>
                  <p className="text-sm text-muted-foreground mb-3">1-10 referral aktif</p>
                  <Badge className="bg-purple-600/20 text-purple-300 border-purple-500/50">10% Komisi</Badge>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30">
                  <h3 className="font-bold text-cyan-300 mb-2">Gold Tier</h3>
                  <p className="text-sm text-muted-foreground mb-3">11-50 referral aktif</p>
                  <Badge className="bg-cyan-600/20 text-cyan-300 border-cyan-500/50">15% Komisi</Badge>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30">
                  <h3 className="font-bold text-green-300 mb-2">Platinum Tier</h3>
                  <p className="text-sm text-muted-foreground mb-3">50+ referral aktif</p>
                  <Badge className="bg-green-600/20 text-green-300 border-green-500/50">20% Komisi</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
