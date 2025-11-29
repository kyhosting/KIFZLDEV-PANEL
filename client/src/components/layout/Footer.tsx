import { Zap, Rocket } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-white/10 glass" data-testid="footer">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-lg md:text-xl font-display font-bold">
            <span className="text-foreground/80">Powered by</span>
            <span className="gradient-text neon-text flex items-center gap-1">
              KIFZLDEV
              <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
              <Rocket className="w-5 h-5 text-cyan-400" />
            </span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Platform Hosting Bot Telegram Modern & Futuristik
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <span>KIFZLDEV HQ 2025</span>
            <span className="text-white/20">|</span>
            <span>All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
