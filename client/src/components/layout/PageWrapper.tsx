import { ReactNode } from "react";
import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface PageWrapperProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  showBackButton?: boolean;
  backHref?: string;
  fullWidth?: boolean;
}

export function PageWrapper({ 
  children, 
  title, 
  subtitle,
  showBackButton = true,
  backHref = "/",
  fullWidth = false
}: PageWrapperProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-20 md:pt-24">
        <div className={fullWidth ? "" : "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"}>
          {showBackButton && (
            <Link href={backHref}>
              <Button variant="ghost" size="sm" className="mb-6 gap-2 text-muted-foreground hover:text-foreground" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </Button>
            </Link>
          )}
          {title && (
            <div className="mb-8 md:mb-12">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold gradient-text mb-3" data-testid="page-title">
                {title}
              </h1>
              {subtitle && (
                <p className="text-lg text-muted-foreground max-w-2xl" data-testid="page-subtitle">
                  {subtitle}
                </p>
              )}
            </div>
          )}
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
