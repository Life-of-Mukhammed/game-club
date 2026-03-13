
'use client';

import React from 'react';
import { 
  Monitor, 
  Package, 
  CreditCard, 
  Users, 
  BarChart3, 
  Settings, 
  Search, 
  Bell, 
  HelpCircle,
  LayoutDashboard,
  UserPlus,
  Wallet,
  Database,
  Gamepad2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = React.useState('Asosiy');

  const menuItems = [
    { name: 'Asosiy', icon: LayoutDashboard },
    { name: 'Kompyuterlar', icon: Monitor },
    { name: 'Ombor va Bar', icon: Package },
    { name: 'Tariflar', icon: CreditCard },
    { name: 'Xodimlar', icon: Users },
    { name: 'Analitika', icon: BarChart3 },
  ];

  return (
    <div className="flex h-screen bg-[#051111] text-white overflow-hidden font-body">
      {/* Sidebar */}
      <aside className="w-[280px] bg-[#081414] border-r border-white/5 flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
            <Gamepad2 className="h-6 w-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-sm tracking-widest uppercase">Kivo Game Club</span>
            <span className="text-[10px] text-primary font-bold uppercase tracking-widest opacity-70">Management</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group",
                activeTab === item.name 
                  ? "bg-primary text-black shadow-[0_0_20px_rgba(0,255,255,0.3)]" 
                  : "text-muted-foreground hover:text-primary hover:bg-primary/5"
              )}
            >
              <item.icon className={cn("h-5 w-5", activeTab === item.name ? "text-black" : "group-hover:text-primary")} />
              <span className="text-sm font-bold">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-6">
          <button className="w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all">
            <Settings className="h-5 w-5" />
            <span className="text-sm font-bold">Sozlamalar</span>
          </button>

          <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl flex items-center gap-3">
            <Avatar className="h-10 w-10 border border-primary/20">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" />
              <AvatarFallback className="bg-primary/10 text-primary">AD</AvatarFallback>
            </Avatar>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-black uppercase truncate">Administrator</span>
              <span className="text-[10px] text-muted-foreground truncate">admin@kivo.uz</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-auto">
        {/* Topbar */}
        <header className="h-20 bg-[#081414]/50 border-b border-white/5 flex items-center justify-between px-10 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-black uppercase tracking-tight">Boshqaruv paneli</h1>
            <div className="px-2 py-0.5 bg-primary/10 border border-primary/20 rounded text-[9px] font-black text-primary uppercase tracking-widest">
              Live Status
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
              <Input 
                placeholder="Qidiruv..." 
                className="w-[300px] h-10 pl-11 bg-[#051111] border-white/5 focus:border-primary/40 focus:ring-1 focus:ring-primary/10 rounded-lg text-sm"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-white/5 hover:bg-primary/5 hover:border-primary/20 transition-all text-muted-foreground hover:text-primary">
                <Bell className="h-5 w-5" />
              </button>
              <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-white/5 hover:bg-primary/5 hover:border-primary/20 transition-all text-muted-foreground hover:text-primary">
                <HelpCircle className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-10 space-y-10 max-w-[1400px]">
          <div className="space-y-2">
            <h2 className="text-4xl font-black uppercase tracking-tight">Xush kelibsiz!</h2>
            <p className="text-muted-foreground/60 font-medium">Bugungi holat bilan tanishing va tizimni boshqaring.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              label="Faol kompyuterlar" 
              value="0" 
              trend="0% o'sish" 
              icon={<Monitor className="h-5 w-5" />} 
            />
            <StatCard 
              label="Bugungi tushum" 
              value="0" 
              suffix="so'm"
              trend="Barqaror" 
              icon={<Wallet className="h-5 w-5" />} 
            />
            <StatCard 
              label="Yangi mijozlar" 
              value="0" 
              trend="0% o'sish" 
              icon={<UserPlus className="h-5 w-5" />} 
            />
          </div>

          {/* Empty State */}
          <div className="relative rounded-[32px] border-2 border-dashed border-white/5 bg-primary/[0.01] p-20 flex flex-col items-center justify-center text-center space-y-8 min-h-[450px]">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full scale-150" />
              <div className="relative h-28 w-28 rounded-3xl bg-[#081414] border border-primary/20 flex items-center justify-center shadow-[0_0_50px_rgba(0,255,255,0.1)]">
                <Database className="h-12 w-12 text-primary opacity-40" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-0.5 bg-primary/40 rotate-45" />
              </div>
            </div>

            <div className="space-y-3 max-w-md">
              <h3 className="text-2xl font-black uppercase tracking-tight">Hozircha ma'lumotlar yo'q</h3>
              <p className="text-sm text-muted-foreground/60 leading-relaxed font-medium">
                Dashboardda ko'rsatish uchun hali yetarli ma'lumot yig'ilmadi. Kompyuterlar band bo'lganda bu yerda real vaqt rejimidagi statistika paydo bo'ladi.
              </p>
            </div>

            <div className="flex gap-4">
              <Button className="h-14 px-10 bg-primary text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_30px_rgba(0,255,255,0.3)] hover:bg-primary/90 transition-all">
                Tizimni sozlash
              </Button>
              <Button variant="outline" className="h-14 px-10 border-white/5 bg-white/5 hover:bg-white/10 text-white font-black uppercase tracking-widest rounded-2xl transition-all">
                Yordam markazi
              </Button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-auto p-10 border-t border-white/5 flex items-center justify-between text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/30">
          <p>© 2024 KIVO GAME CLUB MANAGEMENT SYSTEM. BARCHA HUQUQLAR HIMOYALANGAN.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Maxfiylik siyosati</a>
            <a href="#" className="hover:text-primary transition-colors">Foydalanish shartlari</a>
          </div>
        </footer>
      </main>
    </div>
  );
}

function StatCard({ label, value, trend, icon, suffix }: { label: string, value: string, trend: string, icon: React.ReactNode, suffix?: string }) {
  return (
    <div className="bg-[#081414]/80 border border-white/5 rounded-[24px] p-8 space-y-6 hover:border-primary/20 transition-all group">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest">{label}</span>
        <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/10 text-primary group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-baseline gap-2">
          <span className="text-5xl font-black">{value}</span>
          {suffix && <span className="text-sm font-bold text-muted-foreground/40 uppercase">{suffix}</span>}
        </div>
        <div className="flex items-center gap-2">
          <div className="h-1 w-1 rounded-full bg-primary/40" />
          <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40">{trend}</span>
        </div>
      </div>
    </div>
  );
}
