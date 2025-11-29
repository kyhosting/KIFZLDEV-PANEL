import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import BotManager from "@/pages/BotManager";
import PremiumUpgrade from "@/pages/PremiumUpgrade";
import Admin from "@/pages/Admin";
import Monitoring from "@/pages/Monitoring";
import Reseller from "@/pages/Reseller";
import Backups from "@/pages/Backups";
import About from "@/pages/About";
import Guide from "@/pages/Guide";
import Features from "@/pages/Features";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import Security from "@/pages/Security";
import FAQ from "@/pages/FAQ";
import Contact from "@/pages/Contact";
import Documentation from "@/pages/Documentation";
import Developer from "@/pages/Developer";
import Changelog from "@/pages/Changelog";
import Pricing from "@/pages/Pricing";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/landing" component={Landing} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/bot-manager" component={BotManager} />
      <Route path="/upgrade-premium" component={PremiumUpgrade} />
      <Route path="/monitoring/:botId" component={Monitoring} />
      <Route path="/reseller" component={Reseller} />
      <Route path="/backups" component={Backups} />
      <Route path="/kifzldev" component={Admin} />
      <Route path="/tentang" component={About} />
      <Route path="/panduan" component={Guide} />
      <Route path="/fitur" component={Features} />
      <Route path="/privasi" component={Privacy} />
      <Route path="/kebijakan" component={Terms} />
      <Route path="/keamanan" component={Security} />
      <Route path="/faq" component={FAQ} />
      <Route path="/kontak" component={Contact} />
      <Route path="/dokumentasi" component={Documentation} />
      <Route path="/developer" component={Developer} />
      <Route path="/changelog" component={Changelog} />
      <Route path="/pricing" component={Pricing} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="dark">
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
