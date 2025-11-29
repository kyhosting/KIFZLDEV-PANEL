import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import type { Backup, Bot } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Download, Upload, RefreshCw, Trash2, Clock, HardDrive, 
  CheckCircle, AlertCircle, Database, Play 
} from "lucide-react";

export default function Backups() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [selectedBotId, setSelectedBotId] = useState<string>("");

  const { data: bots } = useQuery<Bot[]>({
    queryKey: ["/api/bots"],
    enabled: isAuthenticated,
  });

  const { data: backups, isLoading: backupsLoading } = useQuery<Backup[]>({
    queryKey: ["/api/backups/user"],
    enabled: isAuthenticated,
  });

  const createBackupMutation = useMutation({
    mutationFn: async (backupType: string) => {
      return await apiRequest("POST", "/api/backups/create", {
        botId: selectedBotId,
        backupType,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/backups/user"] });
      toast({
        title: "Sukses",
        description: "Backup berhasil dibuat!",
      });
      setSelectedBotId("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Gagal membuat backup",
        variant: "destructive",
      });
    },
  });

  const restoreBackupMutation = useMutation({
    mutationFn: async (backupId: string) => {
      return await apiRequest("POST", `/api/backups/restore/${backupId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/backups/user"] });
      toast({
        title: "Sukses",
        description: "Backup berhasil di-restore!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Gagal me-restore backup",
        variant: "destructive",
      });
    },
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500/20 text-green-300 border-green-500/50">Selesai</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">Pending</Badge>;
      case "failed":
        return <Badge className="bg-red-500/20 text-red-300 border-red-500/50">Gagal</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const getBackupTypeIcon = (type: string) => {
    switch (type) {
      case "config":
        return <Database className="w-4 h-4" />;
      case "database":
        return <HardDrive className="w-4 h-4" />;
      case "full":
        return <Download className="w-4 h-4" />;
      default:
        return <Upload className="w-4 h-4" />;
    }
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
              Manajemen Backup
            </h1>
            <p className="text-muted-foreground">
              Buat dan restore backup bot Anda dengan aman
            </p>
          </div>

          {/* Create Backup Section */}
          <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30 mb-8">
            <CardHeader>
              <CardTitle className="text-purple-300 flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Buat Backup Baru
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground block mb-2">
                    Pilih Bot
                  </label>
                  <select
                    value={selectedBotId}
                    onChange={(e) => setSelectedBotId(e.target.value)}
                    className="w-full px-3 py-2 rounded-md bg-background border border-purple-500/30 text-foreground text-sm"
                    data-testid="select-bot-backup"
                  >
                    <option value="">-- Pilih Bot --</option>
                    {bots?.map((bot) => (
                      <option key={bot.id} value={bot.id}>
                        {bot.name} ({bot.version})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    onClick={() => createBackupMutation.mutate("config")}
                    disabled={!selectedBotId || createBackupMutation.isPending}
                    className="gap-2 bg-cyan-600 hover:bg-cyan-700"
                    data-testid="button-backup-config"
                  >
                    <Database className="w-4 h-4" />
                    Backup Config
                  </Button>
                  <Button
                    onClick={() => createBackupMutation.mutate("database")}
                    disabled={!selectedBotId || createBackupMutation.isPending}
                    className="gap-2 bg-green-600 hover:bg-green-700"
                    data-testid="button-backup-database"
                  >
                    <HardDrive className="w-4 h-4" />
                    Backup Database
                  </Button>
                  <Button
                    onClick={() => createBackupMutation.mutate("full")}
                    disabled={!selectedBotId || createBackupMutation.isPending}
                    className="gap-2 bg-orange-600 hover:bg-orange-700"
                    data-testid="button-backup-full"
                  >
                    <Download className="w-4 h-4" />
                    Backup Penuh
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Backups List */}
          <Card className="bg-background/50 border-cyan-500/30">
            <CardHeader>
              <CardTitle className="text-cyan-300 flex items-center gap-2">
                <RefreshCw className="w-5 h-5" />
                Riwayat Backup
              </CardTitle>
            </CardHeader>
            <CardContent>
              {backupsLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
                </div>
              ) : backups && backups.length > 0 ? (
                <div className="space-y-4">
                  {backups.map((backup) => (
                    <div
                      key={backup.id}
                      className="p-4 rounded-lg bg-background border border-cyan-500/20 flex items-center justify-between hover-elevate transition-all"
                      data-testid={`backup-item-${backup.id}`}
                    >
                      <div className="flex items-center gap-4 flex-1">
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
                          {getBackupTypeIcon(backup.backupType || "")}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium text-foreground capitalize">
                              {backup.backupType} Backup
                            </h3>
                            {getStatusBadge(backup.status || "")}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {new Date(backup.createdAt).toLocaleDateString("id-ID", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </span>
                            {backup.backupSize && (
                              <span className="flex items-center gap-1">
                                <HardDrive className="w-3 h-3" />
                                {(backup.backupSize / 1024 / 1024).toFixed(2)} MB
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        {backup.status === "completed" && (
                          <>
                            <Button
                              onClick={() => restoreBackupMutation.mutate(backup.id)}
                              disabled={restoreBackupMutation.isPending}
                              size="sm"
                              className="gap-1 bg-green-600 hover:bg-green-700"
                              data-testid={`button-restore-${backup.id}`}
                            >
                              <Play className="w-3 h-3" />
                              Restore
                            </Button>
                            {backup.backupUrl && (
                              <Button
                                onClick={() => window.open(backup.backupUrl!, "_blank")}
                                size="sm"
                                className="gap-1 bg-cyan-600 hover:bg-cyan-700"
                                data-testid={`button-download-${backup.id}`}
                              >
                                <Download className="w-3 h-3" />
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8">
                  <AlertCircle className="w-12 h-12 text-muted-foreground/50 mb-3" />
                  <p className="text-muted-foreground">Belum ada backup</p>
                  <p className="text-xs text-muted-foreground">Buat backup pertama Anda sekarang</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Backup Info */}
          <Card className="bg-background/50 border-green-500/30 mt-8">
            <CardHeader>
              <CardTitle className="text-green-300">Informasi Backup</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <p>
                    <span className="font-medium text-foreground">Config Backup:</span>
                    <span className="text-muted-foreground ml-2">Menyimpan konfigurasi bot (.env dan config.json)</span>
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <p>
                    <span className="font-medium text-foreground">Database Backup:</span>
                    <span className="text-muted-foreground ml-2">Menyimpan data database bot</span>
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <p>
                    <span className="font-medium text-foreground">Full Backup:</span>
                    <span className="text-muted-foreground ml-2">Menyimpan semua data (config + database + logs)</span>
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <p>
                    <span className="font-medium text-foreground">Auto Restore:</span>
                    <span className="text-muted-foreground ml-2">Bisa restore backup kapan saja tanpa downtime</span>
                  </p>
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
