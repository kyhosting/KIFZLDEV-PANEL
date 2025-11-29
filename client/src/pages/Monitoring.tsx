import { useEffect, useState } from "react";
import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import type { BotMetric } from "@shared/schema";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Activity, Cpu, HardDrive, Clock, AlertCircle, RefreshCw } from "lucide-react";

export default function Monitoring() {
  const { botId } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [refreshInterval, setRefreshInterval] = useState(5000);

  const { data: metrics, isLoading, refetch } = useQuery<BotMetric[]>({
    queryKey: [`/api/metrics/${botId}`],
    enabled: isAuthenticated && !!botId,
    refetchInterval: refreshInterval,
  });

  if (!isAuthenticated || !botId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-muted-foreground">Akses ditolak atau Bot ID tidak valid</p>
        </div>
      </div>
    );
  }

  const latestMetric = metrics?.[0];
  const chartData = metrics?.slice(0, 20).reverse() || [];

  return (
    <div className="min-h-screen flex flex-col dark">
      <Header />
      <main className="flex-1 py-8 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                Monitoring Real-Time
              </h1>
              <p className="text-muted-foreground">Bot ID: {botId}</p>
            </div>
            <Button
              onClick={() => refetch()}
              className="gap-2 bg-purple-600 hover:bg-purple-700"
              data-testid="button-refresh-metrics"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-purple-300">
                  <Cpu className="w-4 h-4" />
                  CPU Usage
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-purple-400">
                  {latestMetric?.cpuUsage || 0}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Penggunaan prosesor</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border-cyan-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-cyan-300">
                  <HardDrive className="w-4 h-4" />
                  Memory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-cyan-400">
                  {latestMetric?.memoryUsage || 0}MB
                </div>
                <p className="text-xs text-muted-foreground mt-1">Penggunaan memori</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-500/10 to-red-500/10 border-pink-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-pink-300">
                  <Clock className="w-4 h-4" />
                  Response Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-pink-400">
                  {latestMetric?.responseTime || 0}ms
                </div>
                <p className="text-xs text-muted-foreground mt-1">Waktu respons rata-rata</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2 text-green-300">
                  <Activity className="w-4 h-4" />
                  Requests/min
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-400">
                  {latestMetric?.requestsPerMinute || 0}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Request per menit</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* CPU & Memory Chart */}
            <Card className="bg-background/50 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-purple-300">Penggunaan Resource</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(168, 85, 247, 0.1)" />
                    <XAxis dataKey="timestamp" stroke="rgba(156, 163, 175, 0.5)" />
                    <YAxis stroke="rgba(156, 163, 175, 0.5)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(20, 20, 20, 0.8)",
                        border: "1px solid rgba(168, 85, 247, 0.5)",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="cpuUsage" fill="#a855f7" name="CPU %" />
                    <Bar dataKey="memoryUsage" fill="#06b6d4" name="Memory (MB)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Response Time Chart */}
            <Card className="bg-background/50 border-cyan-500/30">
              <CardHeader>
                <CardTitle className="text-cyan-300">Response Time & Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(6, 182, 212, 0.1)" />
                    <XAxis dataKey="timestamp" stroke="rgba(156, 163, 175, 0.5)" />
                    <YAxis stroke="rgba(156, 163, 175, 0.5)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "rgba(20, 20, 20, 0.8)",
                        border: "1px solid rgba(6, 182, 212, 0.5)",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="responseTime"
                      stroke="#f43f5e"
                      name="Response (ms)"
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="requestsPerMinute"
                      stroke="#10b981"
                      name="Requests/min"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Errors & Uptime */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border-red-500/30">
              <CardHeader>
                <CardTitle className="text-red-300">Error Count</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-bold text-red-400 mb-2">
                  {latestMetric?.errorCount || 0}
                </div>
                <p className="text-sm text-muted-foreground">
                  Total error dalam periode monitoring
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/30">
              <CardHeader>
                <CardTitle className="text-green-300">Uptime</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-bold text-green-400 mb-2">
                  {Math.floor((latestMetric?.uptime || 0) / 3600)}h {Math.floor(((latestMetric?.uptime || 0) % 3600) / 60)}m
                </div>
                <p className="text-sm text-muted-foreground">
                  Uptime bot sejak startup
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Refresh Interval Control */}
          <Card className="bg-background/50 border-purple-500/30">
            <CardHeader>
              <CardTitle className="text-purple-300">Pengaturan Monitoring</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-muted-foreground">
                  Interval Refresh:
                </label>
                <select
                  value={refreshInterval}
                  onChange={(e) => setRefreshInterval(Number(e.target.value))}
                  className="px-3 py-2 rounded-md bg-background border border-purple-500/30 text-foreground text-sm"
                  data-testid="select-refresh-interval"
                >
                  <option value={2000}>2 detik</option>
                  <option value={5000}>5 detik</option>
                  <option value={10000}>10 detik</option>
                  <option value={30000}>30 detik</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
