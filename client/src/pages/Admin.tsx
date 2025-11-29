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
  Server, Zap, Code
} from "lucide-react";
import type { User, Bot as BotType, Payment } from "@shared/schema";

export default function Admin() {
  const { toast } = useToast();
  const [userPassword, setUserPassword] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  // Check admin access
  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await fetch("/api/admin/verify");
        if (!res.ok) {
          window.location.href = "/";
        }
      } catch (error) {
        window.location.href = "/";
      }
    };
    checkAdmin();
  }, []);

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
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold gradient-text">Admin Panel</h1>
              <p className="text-muted-foreground mt-1">Kelola sistem KIFZLDEV Aurora</p>
            </div>
            <a href="/api/logout">
              <Button variant="ghost" size="icon" data-testid="button-admin-logout">
                <LogOut className="w-5 h-5" />
              </Button>
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="glass neon-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total User</p>
                    <p className="text-2xl font-display font-bold">{users?.length || 0}</p>
                  </div>
                  <Users className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass neon-border-cyan">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Bot</p>
                    <p className="text-2xl font-display font-bold">{allBots?.length || 0}</p>
                  </div>
                  <Bot className="w-8 h-8 text-cyan-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass neon-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pembayaran Pending</p>
                    <p className="text-2xl font-display font-bold">{pendingPayments?.length || 0}</p>
                  </div>
                  <CreditCard className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass neon-border-cyan">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Bot Online</p>
                    <p className="text-2xl font-display font-bold">{allBots?.filter(b => b.status === "online").length || 0}</p>
                  </div>
                  <Zap className="w-8 h-8 text-cyan-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="payments" className="space-y-6">
            <TabsList className="glass border border-white/10">
              <TabsTrigger value="payments" data-testid="tab-payments">Validasi QRIS</TabsTrigger>
              <TabsTrigger value="users" data-testid="tab-users">User Management</TabsTrigger>
              <TabsTrigger value="bots" data-testid="tab-bots">Semua Bot</TabsTrigger>
              <TabsTrigger value="security" data-testid="tab-security">Keamanan</TabsTrigger>
            </TabsList>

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

            <TabsContent value="bots">
              <Card className="glass neon-border">
                <CardHeader>
                  <CardTitle>Monitoring Bot</CardTitle>
                </CardHeader>
                <CardContent>
                  {allBots && allBots.length > 0 ? (
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {allBots.map((bot) => (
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
                            <Badge variant="outline">{bot.version}</Badge>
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
