import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, Bot, CreditCard, LogOut, Settings, Eye, EyeOff, 
  CheckCircle, XCircle, Clock, AlertCircle, Shield, Database, 
  Server, Zap, Code, Trash2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import type { User, Bot as BotType, Payment } from "@shared/schema";

export default function Admin() {
  const { toast } = useToast();
  const [adminPassword, setAdminPassword] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Check admin access on mount
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await fetch("/api/admin/verify");
        if (res.ok) {
          setIsVerified(true);
        }
      } catch (error) {
        // Not verified, will show login form
      }
    };
    checkAdmin();
  }, []);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminPassword) {
      toast({ title: "Masukkan password admin", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password: adminPassword }),
      });

      if (res.ok) {
        setIsVerified(true);
        setAdminPassword("");
        toast({ title: "Login admin berhasil!" });
      } else {
        const data = await res.json();
        toast({ title: "Password admin salah!", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error login admin", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST", credentials: "include" });
      setIsVerified(false);
      setAdminPassword("");
      toast({ title: "Logout admin berhasil" });
    } catch (error) {
      toast({ title: "Error logout", variant: "destructive" });
    }
  };

  const { data: stats } = useQuery({
    queryKey: ["/api/admin/stats"],
    enabled: isVerified,
  });

  const { data: users } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
    enabled: isVerified,
  });

  const { data: allBots } = useQuery<BotType[]>({
    queryKey: ["/api/admin/bots"],
    enabled: isVerified,
  });

  const { data: botsV1 } = useQuery<BotType[]>({
    queryKey: ["/api/admin/bots/v1"],
    enabled: isVerified,
  });

  const { data: botsV2 } = useQuery<BotType[]>({
    queryKey: ["/api/admin/bots/v2"],
    enabled: isVerified,
  });

  const { data: pendingPayments } = useQuery<Payment[]>({
    queryKey: ["/api/admin/payments/pending"],
    enabled: isVerified,
  });

  const validatePaymentMutation = useMutation({
    mutationFn: async (paymentId: string) => {
      return await apiRequest("PATCH", `/api/admin/payments/${paymentId}`, { status: "approved" });
    },
    onSuccess: () => {
      toast({ title: "Pembayaran divalidasi" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/payments/pending"] });
    },
  });

  const rejectPaymentMutation = useMutation({
    mutationFn: async (paymentId: string) => {
      return await apiRequest("PATCH", `/api/admin/payments/${paymentId}`, { status: "rejected" });
    },
    onSuccess: () => {
      toast({ title: "Pembayaran ditolak" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/payments/pending"] });
    },
  });

  const lockUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      return await apiRequest("PATCH", `/api/admin/users/${userId}`, { isLocked: true });
    },
    onSuccess: () => {
      toast({ title: "User di-lock" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
    },
  });

  const deleteBotAdminMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("DELETE", `/api/admin/bots/${botId}`, {});
    },
    onSuccess: () => {
      toast({ title: "Bot dihapus" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots/v1"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots/v2"] });
    },
  });

  const activateV1BotMutation = useMutation({
    mutationFn: async (data: { telegramId: string; token: string }) => {
      return await apiRequest("POST", "/api/admin/bots/activate-v1", data);
    },
    onSuccess: () => {
      toast({ title: "Bot V1 berhasil diaktifkan" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots/v1"] });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const activateV2Option1Mutation = useMutation({
    mutationFn: async (data: { userId: string; token: string; telegramId: string }) => {
      return await apiRequest("POST", "/api/admin/bots/activate-v2/option1", data);
    },
    onSuccess: () => {
      toast({ title: "Bot V2 (Opsi 1) berhasil diaktifkan" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots/v2"] });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const activateV2Option2Mutation = useMutation({
    mutationFn: async (data: { token: string; telegramId: string }) => {
      return await apiRequest("POST", "/api/admin/bots/activate-v2/option2", data);
    },
    onSuccess: () => {
      toast({ title: "Bot V2 (Opsi 2) berhasil diaktifkan" });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/bots/v2"] });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  if (!isVerified) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="glass neon-border w-96">
          <CardContent className="p-8">
            <h2 className="text-2xl font-display font-bold mb-6 gradient-text text-center">Admin Panel</h2>
            <input
              type="password"
              placeholder="Admin Password"
              value={userPassword}
              onChange={(e) => setUserPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-lg glass border border-white/10 bg-white/5 mb-4"
              data-testid="input-admin-password"
            />
            <Button 
              onClick={() => {
                if (userPassword === process.env.VITE_ADMIN_PASSWORD) {
                  setIsVerified(true);
                } else {
                  toast({ title: "Password salah", variant: "destructive" });
                }
              }}
              className="w-full bg-gradient-to-r from-purple-600 to-cyan-600"
              data-testid="button-verify-admin"
            >
              Masuk Admin Panel
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20 md:pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 animate-slide-up">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl md:text-5xl font-display font-bold gradient-text mb-2">Admin Panel</h1>
                <p className="text-muted-foreground flex items-center gap-2">
                  <Shield className="w-4 h-4 text-purple-400" />
                  Kelola sistem KIFZLDEV Aurora dengan kontrol penuh
                </p>
              </div>
              <a href="/api/logout">
                <Button variant="ghost" size="icon" className="hover:bg-red-500/20 hover:text-red-400 transition-all duration-300" data-testid="button-admin-logout">
                  <LogOut className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total User", value: users?.length || 0, icon: Users, color: "purple" },
              { label: "Total Bot", value: allBots?.length || 0, icon: Bot, color: "cyan" },
              { label: "Pembayaran Pending", value: pendingPayments?.length || 0, icon: CreditCard, color: "purple" },
              { label: "Bot Online", value: allBots?.filter(b => b.status === "online").length || 0, icon: Zap, color: "cyan" },
            ].map((stat, idx) => (
              <div key={idx} className="animate-slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
                <Card className={`glass ${stat.color === "cyan" ? "neon-border-cyan" : "neon-border"} hover-glow transition-all duration-300 h-full`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">{stat.label}</p>
                        <p className="text-3xl font-display font-bold mt-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">{stat.value}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-lg ${stat.color === "cyan" ? "bg-cyan-500/20" : "bg-purple-500/20"} flex items-center justify-center`}>
                        <stat.icon className={`w-6 h-6 ${stat.color === "cyan" ? "text-cyan-400" : "text-purple-400"}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          <Tabs defaultValue="payments" className="space-y-6">
            <TabsList className="glass border border-white/10">
              <TabsTrigger value="payments" data-testid="tab-payments">Validasi QRIS</TabsTrigger>
              <TabsTrigger value="bot-activate" data-testid="tab-bot-activate">Aktifkan Bot</TabsTrigger>
              <TabsTrigger value="users" data-testid="tab-users">User Management</TabsTrigger>
              <TabsTrigger value="bots-all" data-testid="tab-bots-all">Semua Bot</TabsTrigger>
              <TabsTrigger value="bots-v1" data-testid="tab-bots-v1">Bot V1</TabsTrigger>
              <TabsTrigger value="bots-v2" data-testid="tab-bots-v2">Bot V2</TabsTrigger>
              <TabsTrigger value="security" data-testid="tab-security">Keamanan</TabsTrigger>
            </TabsList>

            <TabsContent value="bot-activate">
              <div className="space-y-6">
                <Card className="glass neon-border">
                  <CardHeader>
                    <CardTitle>Aktifkan Bot V1 (NodeJS)</CardTitle>
                    <p className="text-sm text-muted-foreground mt-2">Masukan ID Telegram & Bot Token</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-1 block">ID Telegram</label>
                        <Input 
                          id="v1-telegram" 
                          placeholder="Contoh: 123456789"
                          className="glass"
                          data-testid="input-v1-telegram"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Bot Token</label>
                        <Input 
                          id="v1-token" 
                          type="password"
                          placeholder="Contoh: 123456:ABC-DEF..."
                          className="glass"
                          data-testid="input-v1-token"
                        />
                      </div>
                      <Button
                        onClick={() => {
                          const telegramId = (document.getElementById("v1-telegram") as HTMLInputElement).value;
                          const token = (document.getElementById("v1-token") as HTMLInputElement).value;
                          if (telegramId && token) {
                            activateV1BotMutation.mutate({ telegramId, token });
                            (document.getElementById("v1-telegram") as HTMLInputElement).value = "";
                            (document.getElementById("v1-token") as HTMLInputElement).value = "";
                          }
                        }}
                        className="w-full bg-gradient-to-r from-purple-600 to-cyan-600"
                        disabled={activateV1BotMutation.isPending}
                        data-testid="button-activate-v1"
                      >
                        {activateV1BotMutation.isPending ? "Mengaktifkan..." : "Aktifkan Bot V1"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass neon-border">
                  <CardHeader>
                    <CardTitle>Aktifkan Bot V2 (Python) - Opsi 1</CardTitle>
                    <p className="text-sm text-muted-foreground mt-2">Admin tentukan User → Auto aktif (User status tetap FREE)</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-1 block">ID User (dari DB)</label>
                        <Input 
                          id="v2op1-userid" 
                          placeholder="Contoh: 550e8400-e29b-41d4-a716-446655440000"
                          className="glass"
                          data-testid="input-v2op1-userid"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">Bot Token</label>
                        <Input 
                          id="v2op1-token" 
                          type="password"
                          placeholder="Contoh: 123456:ABC-DEF..."
                          className="glass"
                          data-testid="input-v2op1-token"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">ID Telegram</label>
                        <Input 
                          id="v2op1-telegram" 
                          placeholder="Contoh: 123456789"
                          className="glass"
                          data-testid="input-v2op1-telegram"
                        />
                      </div>
                      <Button
                        onClick={() => {
                          const userId = (document.getElementById("v2op1-userid") as HTMLInputElement).value;
                          const token = (document.getElementById("v2op1-token") as HTMLInputElement).value;
                          const telegramId = (document.getElementById("v2op1-telegram") as HTMLInputElement).value;
                          if (userId && token && telegramId) {
                            activateV2Option1Mutation.mutate({ userId, token, telegramId });
                            (document.getElementById("v2op1-userid") as HTMLInputElement).value = "";
                            (document.getElementById("v2op1-token") as HTMLInputElement).value = "";
                            (document.getElementById("v2op1-telegram") as HTMLInputElement).value = "";
                          }
                        }}
                        className="w-full bg-gradient-to-r from-purple-600 to-cyan-600"
                        disabled={activateV2Option1Mutation.isPending}
                        data-testid="button-activate-v2op1"
                      >
                        {activateV2Option1Mutation.isPending ? "Mengaktifkan..." : "Aktifkan Bot V2 (Opsi 1)"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass neon-border">
                  <CardHeader>
                    <CardTitle>Aktifkan Bot V2 (Python) - Opsi 2</CardTitle>
                    <p className="text-sm text-muted-foreground mt-2">Admin masukan Bot Token & ID Telegram saja</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm font-medium mb-1 block">Bot Token</label>
                        <Input 
                          id="v2op2-token" 
                          type="password"
                          placeholder="Contoh: 123456:ABC-DEF..."
                          className="glass"
                          data-testid="input-v2op2-token"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-1 block">ID Telegram</label>
                        <Input 
                          id="v2op2-telegram" 
                          placeholder="Contoh: 123456789"
                          className="glass"
                          data-testid="input-v2op2-telegram"
                        />
                      </div>
                      <Button
                        onClick={() => {
                          const token = (document.getElementById("v2op2-token") as HTMLInputElement).value;
                          const telegramId = (document.getElementById("v2op2-telegram") as HTMLInputElement).value;
                          if (token && telegramId) {
                            activateV2Option2Mutation.mutate({ token, telegramId });
                            (document.getElementById("v2op2-token") as HTMLInputElement).value = "";
                            (document.getElementById("v2op2-telegram") as HTMLInputElement).value = "";
                          }
                        }}
                        className="w-full bg-gradient-to-r from-purple-600 to-cyan-600"
                        disabled={activateV2Option2Mutation.isPending}
                        data-testid="button-activate-v2op2"
                      >
                        {activateV2Option2Mutation.isPending ? "Mengaktifkan..." : "Aktifkan Bot V2 (Opsi 2)"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="payments">
              <Card className="glass neon-border">
                <CardHeader>
                  <CardTitle>Pembayaran Menunggu Validasi</CardTitle>
                </CardHeader>
                <CardContent>
                  {pendingPayments && pendingPayments.length > 0 ? (
                    <div className="space-y-4">
                      {pendingPayments.map((payment) => (
                        <div key={payment.id} className="p-4 border border-white/10 rounded-lg flex items-start justify-between">
                          <div>
                            <p className="font-medium">{payment.plan}</p>
                            <p className="text-sm text-muted-foreground">Rp {payment.amount?.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground mt-1">User ID: {payment.userId}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="bg-green-600 hover:bg-green-500"
                              onClick={() => validatePaymentMutation.mutate(payment.id)}
                              disabled={validatePaymentMutation.isPending}
                              data-testid={`button-approve-payment-${payment.id}`}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => rejectPaymentMutation.mutate(payment.id)}
                              disabled={rejectPaymentMutation.isPending}
                              data-testid={`button-reject-payment-${payment.id}`}
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">Tidak ada pembayaran pending</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="users">
              <Card className="glass neon-border">
                <CardHeader>
                  <CardTitle>Daftar User</CardTitle>
                </CardHeader>
                <CardContent>
                  {users && users.length > 0 ? (
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {users.map((user) => (
                        <div key={user.id} className="p-3 border border-white/10 rounded-lg flex items-center justify-between text-sm">
                          <div>
                            <p className="font-medium">{user.firstName} {user.lastName}</p>
                            <p className="text-xs text-muted-foreground">{user.email}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {user.isPremium && <Badge className="bg-purple-500/20 text-purple-300">Premium</Badge>}
                            {user.isLocked && <Badge className="bg-red-500/20 text-red-300">Locked</Badge>}
                            <Button size="sm" variant="ghost" onClick={() => lockUserMutation.mutate(user.id)} data-testid={`button-lock-user-${user.id}`}>
                              <Shield className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">Tidak ada user</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bots-all">
              <Card className="glass neon-border">
                <CardHeader>
                  <CardTitle>Semua Bot</CardTitle>
                </CardHeader>
                <CardContent>
                  {allBots && allBots.length > 0 ? (
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {allBots.map((bot) => (
                        <div key={bot.id} className="p-3 border border-white/10 rounded-lg flex items-center justify-between text-sm">
                          <div>
                            <p className="font-medium">{bot.name}</p>
                            <p className="text-xs text-muted-foreground">User: {bot.userId?.slice(0, 8)} | Version: {bot.version?.toUpperCase()}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={
                              bot.status === "online" ? "bg-green-500/20 text-green-300" :
                              bot.status === "offline" ? "bg-gray-500/20 text-gray-300" :
                              "bg-red-500/20 text-red-300"
                            }>
                              {bot.status}
                            </Badge>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => deleteBotAdminMutation.mutate(bot.id)}
                              data-testid={`button-delete-bot-admin-${bot.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">Tidak ada bot</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bots-v1">
              <Card className="glass neon-border">
                <CardHeader>
                  <CardTitle>Semua Bot V1 (NodeJS)</CardTitle>
                </CardHeader>
                <CardContent>
                  {botsV1 && botsV1.length > 0 ? (
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {botsV1.map((bot) => (
                        <div key={bot.id} className="p-3 border border-white/10 rounded-lg flex items-center justify-between text-sm">
                          <div>
                            <p className="font-medium">{bot.name}</p>
                            <p className="text-xs text-muted-foreground">User: {bot.userId?.slice(0, 8)}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={
                              bot.status === "online" ? "bg-green-500/20 text-green-300" :
                              bot.status === "offline" ? "bg-gray-500/20 text-gray-300" :
                              "bg-red-500/20 text-red-300"
                            }>
                              {bot.status}
                            </Badge>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => deleteBotAdminMutation.mutate(bot.id)}
                              data-testid={`button-delete-v1-bot-${bot.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">Tidak ada bot V1</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="bots-v2">
              <Card className="glass neon-border">
                <CardHeader>
                  <CardTitle>Semua Bot V2 (Python)</CardTitle>
                </CardHeader>
                <CardContent>
                  {botsV2 && botsV2.length > 0 ? (
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {botsV2.map((bot) => (
                        <div key={bot.id} className="p-3 border border-white/10 rounded-lg flex items-center justify-between text-sm">
                          <div>
                            <p className="font-medium">{bot.name}</p>
                            <p className="text-xs text-muted-foreground">User: {bot.userId?.slice(0, 8)}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className={
                              bot.status === "online" ? "bg-green-500/20 text-green-300" :
                              bot.status === "offline" ? "bg-gray-500/20 text-gray-300" :
                              "bg-red-500/20 text-red-300"
                            }>
                              {bot.status}
                            </Badge>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => deleteBotAdminMutation.mutate(bot.id)}
                              data-testid={`button-delete-v2-bot-${bot.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">Tidak ada bot V2</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="security">
              <div className="space-y-4">
                <Card className="glass neon-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      Sistem Keamanan
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <p className="font-medium text-green-300">Anti-Brute Force: Aktif</p>
                      <p className="text-sm text-muted-foreground mt-1">Rate limiting untuk login dan OTP diaktifkan</p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <p className="font-medium text-green-300">Anti-Cloning: Aktif</p>
                      <p className="text-sm text-muted-foreground mt-1">Fingerprint folder dan file signature validation</p>
                    </div>
                    <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                      <p className="font-medium text-green-300">Firewall: Aktif</p>
                      <p className="text-sm text-muted-foreground mt-1">Auto-block dan IP reputation checking</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}
