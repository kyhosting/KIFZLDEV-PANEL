import { Zap, Rocket } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-purple-500/20 glass-dark backdrop-blur-2xl" data-testid="footer">
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/8 via-transparent to-cyan-500/8" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="flex items-center gap-2 text-lg md:text-xl font-display font-bold group">
            <span className="text-foreground/80">Powered by</span>
            <span className="gradient-text neon-text flex items-center gap-1 group-hover:text-purple-300 transition-colors duration-300">
              KIFZLDEV
              <Zap className="w-5 h-5 text-yellow-400 animate-pulse-neon" />
              <Rocket className="w-5 h-5 text-cyan-400 animate-float" style={{ animationDelay: "-1s" }} />
            </span>
          </div>
          <p className="text-sm text-muted-foreground text-center max-w-md">
            Platform Hosting Bot Telegram Modern & Futuristik dengan Teknologi Terkini
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-purple-400/60" />
              KIFZLDEV HQ 2025
            </span>
            <span className="hidden sm:block text-white/20">|</span>
            <span className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400/60" />
              All Rights Reserved
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
