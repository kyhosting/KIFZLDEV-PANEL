import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import type { Bot } from "@shared/schema";
import { Plus, Play, Square, Trash2, Zap, AlertCircle } from "lucide-react";

const createBotSchema = z.object({
  name: z.string().min(1, "Nama bot required"),
  token: z.string().min(1, "Token required"),
  version: z.enum(["v1", "v2"], { errorMap: () => ({ message: "Pilih engine" }) }),
});

type CreateBotForm = z.infer<typeof createBotSchema>;

export default function BotManager() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<CreateBotForm>({
    resolver: zodResolver(createBotSchema),
    defaultValues: { name: "", token: "", version: "v1" },
  });

  const { data: bots, isLoading } = useQuery<Bot[]>({
    queryKey: ["/api/bots"],
  });

  const createBotMutation = useMutation({
    mutationFn: async (data: CreateBotForm) => {
      return await apiRequest("POST", "/api/bots", data);
    },
    onSuccess: () => {
      toast({ title: "Bot dibuat!", description: "Bot kamu sedang diinisialisasi..." });
      setIsOpen(false);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/bots"] });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const startBotMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("PATCH", `/api/bots/${botId}`, { status: "starting" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bots"] });
      toast({ title: "Bot dimulai" });
    },
  });

  const stopBotMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("PATCH", `/api/bots/${botId}`, { status: "offline" });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bots"] });
      toast({ title: "Bot dihentikan" });
    },
  });

  const deleteBotMutation = useMutation({
    mutationFn: async (botId: string) => {
      return await apiRequest("DELETE", `/api/bots/${botId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bots"] });
      toast({ title: "Bot dihapus" });
    },
  });

  const onSubmit = (data: CreateBotForm) => {
    createBotMutation.mutate(data);
  };

  return (
    <PageWrapper
      title="Kelola Bot"
      subtitle="Buat, jalankan, dan kelola bot Telegram kamu"
      showBackButton={true}
      backHref="/dashboard"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-display font-bold">Bot Kamu</h2>
            <p className="text-sm text-muted-foreground">
              {bots?.length || 0}/{user?.botLimit || 1} slot digunakan
            </p>
          </div>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0" data-testid="button-create-bot-modal">
                <Plus className="w-4 h-4 mr-2" />
                Buat Bot Baru
              </Button>
            </DialogTrigger>
            <DialogContent className="glass neon-border" data-testid="dialog-create-bot">
              <DialogHeader>
                <DialogTitle>Buat Bot Baru</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Bot</FormLabel>
                        <FormControl>
                          <Input placeholder="Nama bot..." className="glass" data-testid="input-bot-name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="token"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Token Bot</FormLabel>
                        <FormControl>
                          <Input placeholder="Token dari BotFather" type="password" className="glass" data-testid="input-bot-token" {...field} />
                        </FormControl>
                        <FormMessage />
                        <p className="text-xs text-muted-foreground mt-1">Token akan dienkripsi dan disimpan aman</p>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="version"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Engine Bot</FormLabel>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger className="glass" data-testid="select-bot-version">
                              <SelectValue />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="glass">
                            <SelectItem value="v1">
                              <div>
                                <div>Engine V1 (NodeJS)</div>
                                <div className="text-xs text-muted-foreground">Gratis, auto-restart</div>
                              </div>
                            </SelectItem>
                            <SelectItem value="v2" disabled={!user?.isPremium}>
                              <div>
                                <div>Engine V2 (Python) {!user?.isPremium && "- Premium Only"}</div>
                                <div className="text-xs text-muted-foreground">Multi-bot, CPU priority</div>
                              </div>
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-cyan-600" disabled={createBotMutation.isPending} data-testid="button-submit-create-bot">
                    {createBotMutation.isPending ? "Membuat..." : "Buat Bot"}
                  </Button>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
                <Card className="glass neon-border animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-6 bg-white/10 rounded w-2/3 mb-4" />
                    <div className="space-y-2">
                      <div className="h-4 bg-white/10 rounded w-1/2" />
                      <div className="h-4 bg-white/10 rounded w-1/3" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        ) : bots && bots.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bots.map((bot, idx) => (
              <div key={bot.id} className="animate-slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
                <Card className="glass neon-border card-glow hover-glow transition-all duration-300" data-testid={`card-bot-manager-${bot.id}`}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Zap className="w-4 h-4 text-purple-400" />
                        {bot.name}
                      </CardTitle>
                      <Badge variant="outline" className={`text-xs font-medium ${
                        bot.status === "online" ? "bg-green-500/20 text-green-300 border-green-500/30" :
                        bot.status === "starting" ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30 animate-pulse-neon" :
                        "bg-gray-500/20 text-gray-300 border-gray-500/30"
                      }`}>
                        <div className={`w-2 h-2 rounded-full mr-1.5 ${
                          bot.status === "online" ? "bg-green-400" :
                          bot.status === "starting" ? "bg-yellow-400 animate-pulse-neon" :
                          "bg-gray-400"
                        }`} />
                        {bot.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Engine:</span>
                        <Badge className={`text-xs font-medium ${bot.version === "v2" ? "bg-cyan-500/20 text-cyan-300" : "bg-purple-500/20 text-purple-300"}`}>
                          {bot.version?.toUpperCase() || "V1"}
                        </Badge>
                      </div>
                      {bot.lastCallback && (
                        <div className="text-muted-foreground">
                          <span className="text-xs">Last callback: {new Date(bot.lastCallback).toLocaleTimeString()}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 pt-2">
                      {bot.status === "online" ? (
                        <Button
                          size="sm"
                          className="flex-1 bg-red-600 hover:bg-red-500 transition-all duration-300"
                          onClick={() => stopBotMutation.mutate(bot.id)}
                          data-testid={`button-stop-bot-manager-${bot.id}`}
                        >
                          <Square className="w-4 h-4 mr-1" />
                          Stop
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          className="flex-1 bg-green-600 hover:bg-green-500 transition-all duration-300"
                          onClick={() => startBotMutation.mutate(bot.id)}
                          data-testid={`button-start-bot-manager-${bot.id}`}
                        >
                          <Play className="w-4 h-4 mr-1" />
                          Start
                        </Button>
                      )}
                      <Button
                        size="sm"
                        className="bg-red-600/20 hover:bg-red-600/40 text-red-400 border-red-500/20 transition-all duration-300"
                        variant="outline"
                        onClick={() => deleteBotMutation.mutate(bot.id)}
                        data-testid={`button-delete-bot-manager-${bot.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        ) : (
          <div className="animate-slide-up">
            <Card className="glass neon-border">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 rounded-lg bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-purple-400" />
                </div>
                <p className="text-foreground font-medium mb-1">Belum ada bot</p>
                <p className="text-muted-foreground text-sm">Buat bot pertama kamu sekarang!</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </PageWrapper>
  );
}
