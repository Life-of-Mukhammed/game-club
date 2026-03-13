import Link from 'next/link';
import { KivoLogo } from '@/components/ui/logo';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Shield, Smartphone } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-20 text-center">
      <div className="absolute top-8 left-8">
        <KivoLogo />
      </div>

      <div className="max-w-3xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter leading-tight">
          LEVEL UP YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            GAMING EXPERIENCE
          </span>
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-xl mx-auto">
          The all-in-one management hub for elite gaming clubs. 
          Manage tournaments, accounts, and hardware with surgical precision.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="px-10 h-14 font-bold text-lg">
            <Link href="/register">
              Join the Hub <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="px-10 h-14 font-bold text-lg border-primary/20 hover:bg-primary/5">
            <Link href="/login">Portal Login</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
          <FeatureCard 
            icon={<Shield className="w-8 h-8 text-primary" />}
            title="Secure Access"
            description="Enterprise-grade security for player data and financial records."
          />
          <FeatureCard 
            icon={<Zap className="w-8 h-8 text-secondary" />}
            title="Real-time Tools"
            description="Manage club activities with high-performance management interfaces."
          />
          <FeatureCard 
            icon={<Smartphone className="w-8 h-8 text-primary" />}
            title="Anywhere Control"
            description="Optimized for desktop and mobile gaming environments."
          />
        </div>
      </div>
      
      <footer className="mt-20 text-muted-foreground text-sm border-t border-white/5 pt-8 w-full max-w-4xl">
        &copy; {new Date().getFullYear()} Kivo Gaming Hub. Built for Champions.
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-card border border-primary/10 hover:border-primary/30 transition-all duration-300 text-left group">
      <div className="mb-4 bg-primary/10 w-14 h-14 flex items-center justify-center rounded-xl group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );
}