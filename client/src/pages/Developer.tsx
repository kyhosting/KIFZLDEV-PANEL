import { Card, CardContent } from "@/components/ui/card";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Key, Send, ArrowDownToLine, Code, FileJson, CheckCircle } from "lucide-react";

const apiKeyRequest = `POST /api/developer/request-key
Content-Type: application/json
Authorization: Bearer <user_token>

{
  "purpose": "Bot integration with external service",
  "botId": "bot_abc123"
}

Response:
{
  "success": true,
  "apiKey": "kifzl_dev_xxxxxxxxxxxxxxxxxxxx",
  "expiresAt": "2025-07-15T00:00:00Z",
  "rateLimit": {
    "requests": 1000,
    "window": "1h"
  }
}`;

const botPanelComm = `// Bot → Panel Communication

// 1. Status Callback (setiap 5 detik)
POST /api/bots/callback
{
  "apiKey": "kifzl_dev_xxx",
  "botId": "bot_abc123",
  "status": "online",
  "metrics": {
    "uptime": 3600,
    "memory": 45.2,
    "cpu": 12.5
  }
}

// 2. Error Report
POST /api/bots/error
{
  "apiKey": "kifzl_dev_xxx",
  "botId": "bot_abc123",
  "error": {
    "code": "E007",
    "message": "Rate limit exceeded",
    "stack": "..."
  }
}

// 3. Log Submission
POST /api/bots/logs
{
  "apiKey": "kifzl_dev_xxx",
  "botId": "bot_abc123",
  "logs": [
    {"level": "INFO", "message": "...", "timestamp": "..."},
    {"level": "ERROR", "message": "...", "timestamp": "..."}
  ]
}`;

const endpointInfo = `// GET /api/bots/:id/info
// Mendapatkan informasi lengkap tentang bot

Request:
GET /api/bots/bot_abc123/info
Authorization: Bearer <api_key>

Response:
{
  "success": true,
  "data": {
    "id": "bot_abc123",
    "name": "MyAwesomeBot",
    "version": "v2",
    "status": "online",
    "owner": {
      "id": "KIFZUSR-001234",
      "isPremium": true
    },
    "config": {
      "token": "***hidden***",
      "cpuPriority": 2,
      "requestLimit": 100
    },
    "metrics": {
      "uptime": 86400,
      "totalRequests": 15000,
      "lastCallback": "2025-01-15T10:30:00Z"
    },
    "createdAt": "2025-01-01T00:00:00Z"
  }
}`;

const endpointUpdate = `// PATCH /api/bots/:id/status
// Update status bot

Request:
PATCH /api/bots/bot_abc123/status
Authorization: Bearer <api_key>
Content-Type: application/json

{
  "status": "online",
  "message": "Bot restarted successfully",
  "metrics": {
    "uptime": 0,
    "memory": 30.5,
    "cpu": 5.2
  }
}

Response:
{
  "success": true,
  "message": "Status updated",
  "data": {
    "previousStatus": "offline",
    "currentStatus": "online",
    "updatedAt": "2025-01-15T10:30:00Z"
  }
}`;

const jsonExamples = {
  config: `// Config yang di-inject ke bot V1
{
  "token": "123456789:ABCdef...",
  "ownerId": 123456789,
  "userId": "KIFZUSR-001234",
  "botVersion": "v1",
  "panelEndpoint": "https://panel.kifzldev.com/api",
  "apiKey": "kifzl_dev_xxx",
  "limits": {
    "requestPerMinute": 30,
    "maxFileSize": "10MB"
  },
  "logging": {
    "level": "INFO",
    "path": "./logs/bot.log"
  }
}`,
  request: `// Contoh request ke Panel API
{
  "method": "POST",
  "url": "/api/bots/callback",
  "headers": {
    "Content-Type": "application/json",
    "Authorization": "Bearer kifzl_dev_xxx"
  },
  "body": {
    "botId": "bot_abc123",
    "status": "online",
    "timestamp": "2025-01-15T10:30:00Z"
  }
}`,
  response: `// Contoh response dari Panel API
{
  "success": true,
  "data": {
    "acknowledged": true,
    "nextCallback": 5000,
    "commands": []
  },
  "meta": {
    "requestId": "req_xyz789",
    "timestamp": "2025-01-15T10:30:00Z",
    "rateLimit": {
      "remaining": 995,
      "reset": "2025-01-15T11:00:00Z"
    }
  }
}`
};

export default function Developer() {
  return (
    <PageWrapper
      title="Developer API"
      subtitle="Dokumentasi API untuk integrasi developer"
    >
      <div className="mb-8 p-4 rounded-lg bg-purple-500/10 border border-purple-500/20">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Catatan:</strong> API access tersedia 
          untuk user Premium. Rate limit dan fitur bervariasi berdasarkan paket.
        </p>
      </div>

      <Tabs defaultValue="apikey" className="space-y-6">
        <TabsList className="glass border border-white/10 p-1 flex-wrap h-auto">
          <TabsTrigger value="apikey" data-testid="dev-tab-apikey">API Key</TabsTrigger>
          <TabsTrigger value="comm" data-testid="dev-tab-comm">Bot → Panel</TabsTrigger>
          <TabsTrigger value="endpoints" data-testid="dev-tab-endpoints">Endpoints</TabsTrigger>
          <TabsTrigger value="json" data-testid="dev-tab-json">JSON Format</TabsTrigger>
        </TabsList>

        <TabsContent value="apikey">
          <Card className="glass neon-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Key className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-display font-bold">Cara Request API Key</h2>
              </div>
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  API Key diperlukan untuk mengakses endpoint developer. Setiap bot 
                  bisa memiliki API key sendiri.
                </p>
                <div className="space-y-3">
                  <h4 className="font-medium">Langkah mendapatkan API Key:</h4>
                  <ol className="space-y-2 ml-4">
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-xs font-bold flex-shrink-0">1</span>
                      <span className="text-muted-foreground">Pastikan akun kamu sudah Premium</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-xs font-bold flex-shrink-0">2</span>
                      <span className="text-muted-foreground">Buka Dashboard dan pilih bot yang ingin diintegrasikan</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-xs font-bold flex-shrink-0">3</span>
                      <span className="text-muted-foreground">Klik "Developer Settings" → "Generate API Key"</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-xs font-bold flex-shrink-0">4</span>
                      <span className="text-muted-foreground">Simpan API Key dengan aman (hanya ditampilkan sekali)</span>
                    </li>
                  </ol>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Contoh Request</h4>
                  <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                    <pre className="font-mono text-sm text-cyan-300">{apiKeyRequest}</pre>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comm">
          <Card className="glass neon-border">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <Send className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-display font-bold">Komunikasi Bot → Panel</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                Bot mengirim data ke panel untuk monitoring dan logging:
              </p>
              <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                <pre className="font-mono text-sm text-cyan-300">{botPanelComm}</pre>
              </div>
              <div className="mt-6 grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                  <h4 className="font-medium text-green-400 mb-2">Callback</h4>
                  <p className="text-sm text-muted-foreground">Status update setiap 5 detik</p>
                </div>
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <h4 className="font-medium text-red-400 mb-2">Error Report</h4>
                  <p className="text-sm text-muted-foreground">Laporan error untuk debugging</p>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <h4 className="font-medium text-blue-400 mb-2">Logs</h4>
                  <p className="text-sm text-muted-foreground">Batch log submission</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="endpoints">
          <div className="space-y-6">
            <Card className="glass neon-border">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <ArrowDownToLine className="w-5 h-5 text-purple-400" />
                  <h2 className="text-xl font-display font-bold">Endpoint: Bot Info</h2>
                </div>
                <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                  <pre className="font-mono text-sm text-cyan-300">{endpointInfo}</pre>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass neon-border-cyan">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <Send className="w-5 h-5 text-cyan-400" />
                  <h2 className="text-xl font-display font-bold">Endpoint: Update Status</h2>
                </div>
                <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                  <pre className="font-mono text-sm text-cyan-300">{endpointUpdate}</pre>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="json">
          <div className="space-y-6">
            {Object.entries(jsonExamples).map(([key, code]) => (
              <Card key={key} className="glass neon-border">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <FileJson className="w-5 h-5 text-purple-400" />
                    <h3 className="font-semibold capitalize">{key === 'config' ? 'Config Format' : key === 'request' ? 'Request Format' : 'Response Format'}</h3>
                  </div>
                  <div className="bg-black/40 rounded-lg p-4 overflow-x-auto">
                    <pre className="font-mono text-sm text-cyan-300">{code}</pre>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <div className="mt-8">
        <Card className="glass neon-border">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <h3 className="font-semibold">Best Practices</h3>
            </div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5" />
                Simpan API Key dengan aman, jangan expose di kode publik
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5" />
                Gunakan rate limit yang wajar untuk menghindari throttling
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5" />
                Handle error response dengan proper error handling
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5" />
                Refresh token sebelum expired untuk menghindari downtime
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </PageWrapper>
  );
}
