import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileCode, Folder, Webhook, Bot, Cpu, FileText, AlertCircle, Code } from "lucide-react";

const folderStructure = `
/bots
  /<userId>
    /<botId>
      /v1            # Bot Engine V1 (NodeJS)
        config.json  # Auto-generated config
        app.js       # Main bot file
        node_modules/
        logs/
      /v2            # Bot Engine V2 (Python)
        config.py    # Auto-generated config
        main.py      # Main bot file
        venv/
        logs/
  /admin
    /<botId>         # Admin bots
/payments
  /qris              # QRIS proof uploads
/backup
  /daily             # Daily backups
  /manual            # Manual backups
/system
  /logs              # System logs
  /security          # Security logs
`;

const callbackExample = `{
  "botId": "bot_abc123",
  "userId": "KIFZUSR-001234",
  "status": "online",
  "timestamp": "2025-01-15T10:30:00Z",
  "metrics": {
    "uptime": 3600,
    "memoryUsage": 45.2,
    "cpuUsage": 12.5,
    "requestCount": 1250
  },
  "lastError": null
}`;

const v1Spec = `{
  "engine": "v1",
  "runtime": "NodeJS 18+",
  "packageManager": "npm",
  "configFormat": "JSON",
  "callbackInterval": 5000,
  "features": {
    "autoRestart": true,
    "tokenValidation": true,
    "logMonitoring": true,
    "callbackPanel": true
  },
  "limits": {
    "maxBots": 1,
    "requestPerMinute": 30,
    "logRetention": "7d"
  }
}`;

const v2Spec = `{
  "engine": "v2",
  "runtime": "Python 3.10+",
  "packageManager": "pip",
  "configFormat": "Python",
  "callbackInterval": 5000,
  "features": {
    "autoRestart": true,
    "tokenValidation": true,
    "logMonitoring": true,
    "callbackPanel": true,
    "multiBot": true,
    "cpuPriority": true,
    "dbConnection": true,
    "internalApiKey": true
  },
  "limits": {
    "maxBots": "unlimited",
    "requestPerMinute": 100,
    "logRetention": "30d"
  }
}`;

const logFormat = `[2025-01-15 10:30:45] [INFO] Bot started successfully
[2025-01-15 10:30:46] [INFO] Webhook set to: https://api.telegram.org/...
[2025-01-15 10:31:00] [INFO] Received message from user: 123456789
[2025-01-15 10:31:01] [INFO] Sent response to user: 123456789
[2025-01-15 10:35:00] [WARN] Rate limit approaching: 25/30 rpm
[2025-01-15 10:40:00] [ERROR] API request failed: 429 Too Many Requests`;

const errorCodes = [
  { code: "E001", description: "Token invalid atau expired", solution: "Generate token baru di BotFather" },
  { code: "E002", description: "Repository clone gagal", solution: "Cek koneksi internet atau repository URL" },
  { code: "E003", description: "Dependencies install gagal", solution: "Cek requirements.txt atau package.json" },
  { code: "E004", description: "Config injection gagal", solution: "Restart bot atau hubungi support" },
  { code: "E005", description: "Bot crash - out of memory", solution: "Optimalkan kode atau upgrade premium" },
  { code: "E006", description: "Callback timeout", solution: "Bot mungkin freeze, coba restart" },
  { code: "E007", description: "Rate limit exceeded", solution: "Kurangi frekuensi request" },
  { code: "E008", description: "File tamper detected", solution: "Bot akan di-restore otomatis" },
  { code: "E009", description: "Premium expired", solution: "Perpanjang premium untuk Bot V2" },
  { code: "E010", description: "Database connection failed", solution: "Cek kredensial database" },
];

export default function Documentation() {
  return (
    <PageWrapper
      title="Dokumentasi"
      subtitle="Dokumentasi teknis lengkap KIFZLDEV Aurora Panel"
    >
      <Tabs defaultValue="structure" className="space-y-6">
        <TabsList className="glass border border-white/10 p-1">
          <TabsTrigger value="structure" data-testid="tab-structure">Struktur</TabsTrigger>
          <TabsTrigger value="callback" data-testid="tab-callback">Callback</TabsTrigger>
          <TabsTrigger value="engine" data-testid="tab-engine">Engine Spec</TabsTrigger>
          <TabsTrigger value="logs" data-testid="tab-logs">Logs</TabsTrigger>
          <TabsTrigger value="errors" data-testid="tab-errors">Error Codes</TabsTrigger>
        </TabsList>

        <TabsContent value="structure">
          <Card className="glass neon-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Folder className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-display font-bold">Struktur Folder</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Struktur folder sistem KIFZLDEV Aurora Panel di server:
              </p>
              <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                <pre className="font-mono text-sm text-cyan-300 whitespace-pre">{folderStructure}</pre>
              </div>
              <div className="mt-6 grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
                  <h4 className="font-medium mb-2">Bot V1 (NodeJS)</h4>
                  <p className="text-sm text-muted-foreground">
                    Setiap bot V1 punya folder sendiri dengan config.json yang 
                    di-generate otomatis saat create bot.
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                  <h4 className="font-medium mb-2">Bot V2 (Python)</h4>
                  <p className="text-sm text-muted-foreground">
                    Bot V2 menggunakan virtual environment terpisah dengan 
                    config dalam format Python module.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="callback">
          <Card className="glass neon-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Webhook className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-display font-bold">Cara Kerja Callback</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Bot mengirim callback ke panel setiap 5 detik untuk melaporkan status:
              </p>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Endpoint Callback</h4>
                  <code className="text-sm bg-black/40 px-3 py-1 rounded text-cyan-300">
                    POST /api/bots/callback
                  </code>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Payload Format</h4>
                  <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                    <pre className="font-mono text-sm text-cyan-300">{callbackExample}</pre>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Status Values</h4>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 rounded bg-green-500/20 text-green-300 text-sm">online</span>
                    <span className="px-2 py-1 rounded bg-yellow-500/20 text-yellow-300 text-sm">starting</span>
                    <span className="px-2 py-1 rounded bg-gray-500/20 text-gray-300 text-sm">offline</span>
                    <span className="px-2 py-1 rounded bg-red-500/20 text-red-300 text-sm">error</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engine">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="glass neon-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Bot className="w-5 h-5 text-purple-400" />
                  <h2 className="text-xl font-display font-bold">Spesifikasi V1</h2>
                </div>
                <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                  <pre className="font-mono text-sm text-purple-300">{v1Spec}</pre>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass neon-border-cyan">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  <h2 className="text-xl font-display font-bold">Spesifikasi V2</h2>
                </div>
                <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                  <pre className="font-mono text-sm text-cyan-300">{v2Spec}</pre>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="logs">
          <Card className="glass neon-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-display font-bold">Format Log</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Contoh format log yang dihasilkan oleh bot:
              </p>
              <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                <pre className="font-mono text-sm">{logFormat.split('\n').map((line, i) => {
                  let color = "text-white";
                  if (line.includes('[INFO]')) color = "text-green-300";
                  if (line.includes('[WARN]')) color = "text-yellow-300";
                  if (line.includes('[ERROR]')) color = "text-red-300";
                  return <div key={i} className={color}>{line}</div>;
                })}</pre>
              </div>
              <div className="mt-6 grid sm:grid-cols-3 gap-4 text-sm">
                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                  <span className="font-medium text-green-400">[INFO]</span>
                  <p className="text-muted-foreground mt-1">Informasi normal</p>
                </div>
                <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <span className="font-medium text-yellow-400">[WARN]</span>
                  <p className="text-muted-foreground mt-1">Peringatan</p>
                </div>
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
                  <span className="font-medium text-red-400">[ERROR]</span>
                  <p className="text-muted-foreground mt-1">Error yang perlu ditangani</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="errors">
          <Card className="glass neon-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <AlertCircle className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-display font-bold">Daftar Error Code</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-3 font-medium">Code</th>
                      <th className="text-left p-3 font-medium">Description</th>
                      <th className="text-left p-3 font-medium">Solution</th>
                    </tr>
                  </thead>
                  <tbody>
                    {errorCodes.map((error) => (
                      <tr key={error.code} className="border-b border-white/5">
                        <td className="p-3">
                          <code className="text-red-400 bg-red-500/10 px-2 py-0.5 rounded">{error.code}</code>
                        </td>
                        <td className="p-3 text-muted-foreground">{error.description}</td>
                        <td className="p-3 text-muted-foreground">{error.solution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-8">
        <Card className="glass neon-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <Code className="w-5 h-5 text-cyan-400" />
              <h3 className="font-semibold">Panduan Integrasi Developer</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Untuk integrasi lebih lanjut dan akses API, lihat halaman 
              <a href="/developer" className="text-purple-400 hover:underline ml-1">Developer API</a>.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
