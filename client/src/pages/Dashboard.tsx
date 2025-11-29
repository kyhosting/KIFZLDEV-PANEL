import { useEffect } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import type { Bot } from "@shared/schema";
import { 
  Bot as BotIcon, Plus, Crown, Settings, LogOut, 
  MessageSquare, Clock, Zap, Server, CheckCircle, 
  XCircle, AlertCircle, RefreshCw 
} from "lucide-react";

export default function Dashboard() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const { data: bots, isLoading: botsLoading } = useQuery<Bot[]>({
    queryKey: ["/api/bots"],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Akses Ditolak",
        description: "Silakan login dulu untuk akses dashboard.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1000);
    }
  }, [authLoading, isAuthenticated, toast]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const onlineBots = bots?.filter(b => b.status === "online").length || 0;
  const totalBots = bots?.length || 0;
  const isPremium = user?.isPremium || false;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return <CheckCircle className="w-4 h-4 text-green-400" />;
      case "offline": return <XCircle className="w-4 h-4 text-gray-400" />;
      case "error": return <AlertCircle className="w-4 h-4 text-red-400" />;
      case "starting": return <RefreshCw className="w-4 h-4 text-yellow-400 animate-spin" />;
      default: return <XCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-green-500/20 text-green-300 border-green-500/30";
      case "offline": return "bg-gray-500/20 text-gray-300 border-gray-500/30";
      case "error": return "bg-red-500/20 text-red-300 border-red-500/30";
      case "starting": return "bg-yellow-500/20 text-yellow-300 border-yellow-500/30";
      default: return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-20 md:pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16 border-2 border-purple-500/50">
                  <AvatarImage src={user?.profileImageUrl || undefined} alt={user?.firstName || "User"} />
                  <AvatarFallback className="bg-gradient-to-br from-purple-500 to-cyan-500 text-white text-xl">
                    {user?.firstName?.[0] || "U"}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h1 className="text-2xl font-display font-bold" data-testid="text-username">
                    Halo, {user?.firstName || "User"}!
                  </h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-muted-foreground" data-testid="text-user-id">
                      {user?.visibleId || `KIFZUSR-${user?.id?.slice(0, 6).toUpperCase()}`}
                    </span>
                    {isPremium && (
                      <Badge className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white border-0 text-xs">
                        <Crown className="w-3 h-3 mr-1" />
                        Premium
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Link href="/pricing">
                  <Button variant="outline" className="neon-border" data-testid="button-upgrade">
                    <Crown className="w-4 h-4 mr-2" />
                    {isPremium ? "Perpanjang" : "Upgrade Premium"}
                  </Button>
                </Link>
                <a href="/api/logout">
                  <Button variant="ghost" size="icon" data-testid="button-logout">
                    <LogOut className="w-4 h-4" />
                  </Button>
                </a>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="glass neon-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Bot</p>
                    <p className="text-2xl font-display font-bold" data-testid="stat-total-bots">{totalBots}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <BotIcon className="w-5 h-5 text-purple-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass neon-border-cyan">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Bot Online</p>
                    <p className="text-2xl font-display font-bold text-green-400" data-testid="stat-online-bots">{onlineBots}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <Server className="w-5 h-5 text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass neon-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Status Akun</p>
                    <p className="text-lg font-semibold" data-testid="stat-account-status">
                      {isPremium ? "Premium" : "Free"}
                    </p>
                  </div>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isPremium ? 'bg-purple-500/20' : 'bg-gray-500/20'}`}>
                    <Crown className={`w-5 h-5 ${isPremium ? 'text-purple-400' : 'text-gray-400'}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass neon-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Limit Bot</p>
                    <p className="text-2xl font-display font-bold" data-testid="stat-bot-limit">
                      {totalBots}/{user?.botLimit || 1}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-cyan-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-display font-bold">Daftar Bot Kamu</h2>
            <Link href="/bot-manager">
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0" data-testid="button-add-bot">
                <Plus className="w-4 h-4 mr-2" />
                Kelola Bot
              </Button>
            </Link>
          </div>

          {botsLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="glass neon-border animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-white/10 rounded w-2/3 mb-4" />
                    <div className="h-4 bg-white/10 rounded w-1/2 mb-2" />
                    <div className="h-4 bg-white/10 rounded w-1/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : bots && bots.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {bots.map((bot) => (
                <Card key={bot.id} className="glass neon-border card-glow" data-testid={`card-bot-${bot.id}`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <BotIcon className="w-5 h-5 text-purple-400" />
                        {bot.name}
                      </CardTitle>
                      <Badge variant="outline" className={getStatusColor(bot.status || "offline")}>
                        {getStatusIcon(bot.status || "offline")}
                        <span className="ml-1 capitalize">{bot.status || "offline"}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <span>Engine:</span>
                        <Badge variant="outline" className={bot.version === "v2" ? "border-cyan-500/30 text-cyan-300" : "border-purple-500/30 text-purple-300"}>
                          {bot.version?.toUpperCase() || "V1"}
                        </Badge>
                      </div>
                      {bot.lastCallback && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>Last callback: {new Date(bot.lastCallback).toLocaleString()}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 neon-border" data-testid={`button-manage-bot-${bot.id}`}>
                        <Settings className="w-4 h-4 mr-1" />
                        Kelola
                      </Button>
                      {bot.status === "online" ? (
                        <Button size="sm" variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10" data-testid={`button-stop-bot-${bot.id}`}>
                          Stop
                        </Button>
                      ) : (
                        <Button size="sm" className="bg-green-600 hover:bg-green-500" data-testid={`button-start-bot-${bot.id}`}>
                          Start
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="glass neon-border">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <BotIcon className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Belum Ada Bot</h3>
                <p className="text-muted-foreground mb-6">
                  Kamu belum punya bot. Yuk buat bot pertama kamu!
                </p>
                <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0" data-testid="button-create-first-bot">
                  <Plus className="w-4 h-4 mr-2" />
                  Buat Bot Pertama
                </Button>
              </CardContent>
            </Card>
          )}

          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <Card className="glass neon-border">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-purple-400" />
                  Pesan dari Admin
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Belum ada pesan baru dari admin.
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass neon-border-cyan">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  Aktivitas Terakhir
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Login terakhir: {user?.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : "Baru saja"}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
