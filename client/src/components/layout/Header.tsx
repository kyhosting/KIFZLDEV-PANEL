import { useState } from "react";
import { Link, useLocation } from "wouter";
import { MoreVertical, X, LogIn, LayoutDashboard, Activity, Users, HardDrive, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const authenticatedMenuItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Bot Manager", href: "/bot-manager", icon: Zap },
  { label: "Monitoring", href: "/monitoring/demo", icon: Activity },
  { label: "Reseller", href: "/reseller", icon: Users },
  { label: "Backups", href: "/backups", icon: HardDrive },
  { label: "Admin Panel", href: "/kifzldev", icon: Shield },
];

const unauthenticatedMenuItems = [
  { label: "Login", href: "/api/login", icon: LogIn, external: true },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  const handleMenuClick = (href: string, external?: boolean) => {
    if (external) {
      window.location.href = href;
    } else {
      setLocation(href);
    }
    setIsMenuOpen(false);
  };

  const menuItems = isAuthenticated ? authenticatedMenuItems : unauthenticatedMenuItems;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-strong" data-testid="header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <Link href="/" className="flex items-center gap-3 group" data-testid="link-home">
              <div className="relative w-10 h-10 md:w-12 md:h-12">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Zap className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-display font-bold text-lg md:text-xl gradient-text">
                  KIFZLDEV
                </h1>
                <p className="text-xs text-muted-foreground -mt-1">Aurora Panel 2025</p>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              {isAuthenticated ? (
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="hidden sm:flex neon-border" data-testid="button-dashboard">
                    Dashboard
                  </Button>
                </Link>
              ) : (
                <a href="/api/login">
                  <Button size="sm" className="hidden sm:flex bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 border-0" data-testid="button-login">
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                </a>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative"
                data-testid="button-menu-toggle"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <MoreVertical className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm animate-fade-in-menu"
            onClick={() => setIsMenuOpen(false)}
            data-testid="menu-overlay"
          />
          <div className="fixed top-16 md:top-20 right-4 z-50 w-80 glass-card rounded-2xl shadow-2xl animate-slide-down-menu border border-purple-500/20 hover:border-purple-500/40 transition-colors" data-testid="dropdown-menu">
            <div className="p-3 max-h-[calc(100vh-120px)] overflow-y-auto scrollbar-hide">
              <div className="px-4 py-3 mb-2">
                <h3 className="text-xs font-display font-bold text-purple-400 uppercase tracking-wider">
                  {isAuthenticated ? "Fitur" : "Menu"}
                </h3>
              </div>
              {menuItems.map((item, index) => (
                <button
                  key={item.href}
                  onClick={() => handleMenuClick(item.href, item.external)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-sm font-medium text-foreground/90 hover:bg-white/10 hover:text-foreground transition-all duration-200 group"
                  data-testid={`menu-item-${index}`}
                >
                  <item.icon className="w-4 h-4 text-purple-400 group-hover:text-cyan-400 transition-colors" />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}
