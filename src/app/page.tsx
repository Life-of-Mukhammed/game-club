
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Monitor, 
  CreditCard, 
  Users, 
  BarChart3, 
  Settings, 
  LayoutDashboard,
  Gamepad2,
  Loader2,
  Database,
  Plus,
  PlusCircle,
  Receipt,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Wrench,
  Key,
  Hourglass,
  Check,
  Zap,
  Clock,
  Calendar as CalendarIcon,
  Wallet,
  Menu,
  X,
  PlayCircle,
  StopCircle,
  History,
  Trash2,
  MoreVertical,
  Banknote,
  Coins
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

// Alohida soat komponenti
const LiveClock = () => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('uz-UZ', { hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-2xl border border-primary/20 bg-primary/5 min-w-[130px] justify-center shadow-[0_0_20px_rgba(0,255,255,0.05)]">
      <div className="h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_#00ffff]" />
      <span className="text-sm font-black text-primary uppercase tracking-widest font-mono">
        {time || '--:--:--'}
      </span>
    </div>
  );
};

interface ServiceRoom {
  id: string;
  roomNumber: string;
  items: string[];
}

interface Tariff {
  id: string;
  name: string;
  price: string;
  roomNumbers: string[];
  services: string[];
  startTime: string; // Initially "--:--"
  endTime: string;   // Initially "--:--"
  status: 'pending' | 'active' | 'finished';
}

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('Asosiy');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Xizmatlar state
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [services, setServices] = useState<ServiceRoom[]>([]);
  const [newService, setNewService] = useState({ 
    names: '', 
    roomNumber: '' 
  });

  // Tariflar state
  const [isTariffModalOpen, setIsTariffModalOpen] = useState(false);
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [newTariff, setNewTariff] = useState({
    name: '',
    price: '',
    selectedRoomIds: [] as string[]
  });

  // Seans detallari state
  const [selectedSession, setSelectedSession] = useState<Tariff | null>(null);
  const [isSessionDetailOpen, setIsSessionDetailOpen] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/login');
    } else {
      setIsCheckingAuth(false);
    }
  }, [router]);

  const handleAddService = () => {
    if (!newService.names || !newService.roomNumber) return;
    
    const itemsList = newService.names.split(',').map(s => s.trim()).filter(Boolean);
    
    const newRoom: ServiceRoom = {
      id: Math.random().toString(36).substr(2, 9),
      roomNumber: newService.roomNumber,
      items: itemsList
    };

    setServices([...services, newRoom]);
    setNewService({ names: '', roomNumber: '' });
    setIsServiceModalOpen(false);
    toast({ title: "Muvaffaqiyatli!", description: `${newService.roomNumber}-hona xizmatlari qo'shildi.` });
  };

  const handleAddTariff = () => {
    if (!newTariff.name || !newTariff.price || newTariff.selectedRoomIds.length === 0) return;

    const selectedRooms = services.filter(s => newTariff.selectedRoomIds.includes(s.id));
    const roomNums = selectedRooms.map(r => r.roomNumber);
    const allServices = selectedRooms.flatMap(r => r.items);

    const createdTariff: Tariff = {
      id: Math.random().toString(36).substr(2, 9),
      name: newTariff.name,
      price: newTariff.price,
      roomNumbers: Array.from(new Set(roomNums)),
      services: allServices,
      startTime: "--:--",
      endTime: "--:--",
      status: 'pending'
    };

    setTariffs([...tariffs, createdTariff]);
    setNewTariff({ name: '', price: '', selectedRoomIds: [] });
    setIsTariffModalOpen(false);
    toast({ title: "Tarif yaratildi!", description: "Kassa bo'limida yangi seans paydo bo'ldi." });
  };

  const handleStartSession = (sessionId: string) => {
    const now = new Date();
    const startStr = now.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
    const end = new Date(now.getTime() + 60 * 60 * 1000); // 1 soat default
    const endStr = end.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });

    setTariffs(prev => prev.map(t => 
      t.id === sessionId ? { ...t, startTime: startStr, endTime: endStr, status: 'active' } : t
    ));
    
    if (selectedSession?.id === sessionId) {
      setSelectedSession(prev => prev ? { ...prev, startTime: startStr, endTime: endStr, status: 'active' } : null);
    }

    toast({ title: "Vaqt yoqildi!", description: `Seans ${startStr} da boshlandi.` });
  };

  const handleStopSession = (sessionId: string) => {
    setTariffs(prev => prev.filter(t => t.id !== sessionId));
    setIsSessionDetailOpen(false);
    toast({ title: "Seans yopildi", description: "To'lov muvaffaqiyatli yakunlandi." });
  };

  const menuItems = [
    { name: 'Asosiy', icon: LayoutDashboard },
    { name: 'Kassa', icon: Wallet },
    { name: 'Xizmatlar', icon: Wrench },
    { name: 'Tariflar', icon: CreditCard },
    { name: 'Xodimlar', icon: Users },
    { name: 'Analitika', icon: BarChart3 },
  ];

  if (isCheckingAuth) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#051111]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 text-primary animate-spin" />
          <span className="text-primary font-black uppercase tracking-[0.2em] text-[10px]">Yuklanmoqda...</span>
        </div>
      </div>
    );
  }

  const SidebarContent = ({ collapsed = false }) => (
    <div className="flex flex-col h-full">
      <div className={cn("flex flex-col mb-10 transition-all duration-300", collapsed ? "items-center px-0" : "px-2")}>
        <div className={cn("flex items-center w-full", collapsed ? "justify-center" : "justify-between")}>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
              <Gamepad2 className="h-5 w-5 text-primary" />
            </div>
            {!collapsed && (
              <div className="flex flex-col overflow-hidden animate-in fade-in duration-300">
                <span className="font-black text-[14px] text-white leading-tight uppercase tracking-tight whitespace-nowrap">Kivo Game</span>
                <span className="text-[9px] text-primary/70 font-bold uppercase tracking-widest leading-none whitespace-nowrap">Management</span>
              </div>
            )}
          </div>
          {!collapsed && (
            <button 
              onClick={() => setIsCollapsed(true)}
              className="hidden lg:flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary hover:border-primary/30 transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>
        {collapsed && (
          <button 
            onClick={() => setIsCollapsed(false)}
            className="hidden lg:flex h-8 w-8 mt-4 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary hover:border-primary/30 transition-all"
          >
            <ChevronRightIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1.5">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => {
              setActiveTab(item.name);
              setIsMobileMenuOpen(false);
            }}
            className={cn(
              "w-full flex items-center rounded-xl transition-all duration-200 group relative overflow-hidden",
              collapsed ? "justify-center p-3" : "gap-3.5 px-4 py-3",
              activeTab === item.name 
                ? "bg-primary text-black shadow-[0_0_30px_rgba(0,255,255,0.4)]" 
                : "text-[#667070] hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon className={cn("h-5 w-5 shrink-0", activeTab === item.name ? "text-black" : "text-[#667070] group-hover:text-white")} />
            {!collapsed && <span className="text-sm font-bold animate-in fade-in duration-300">{item.name}</span>}
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        <button className={cn("w-full flex items-center rounded-xl text-[#667070] hover:text-white hover:bg-white/5 transition-all", collapsed ? "justify-center p-3" : "gap-3.5 px-4 py-3")}>
          <Settings className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="text-sm font-bold animate-in fade-in duration-300">Sozlamalar</span>}
        </button>

        <div className={cn("bg-[#0a1a1a]/50 border border-white/5 rounded-2xl flex items-center transition-all duration-300", collapsed ? "p-1.5 justify-center" : "p-3 justify-between group")}>
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10 border-2 border-primary/20 p-0.5 shrink-0">
              <AvatarImage src="https://picsum.photos/seed/admin/100/100" />
              <AvatarFallback className="bg-primary/10 text-primary font-black">AD</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex flex-col min-w-0 animate-in fade-in duration-300">
                <span className="text-xs font-black text-white truncate">Admin</span>
                <span className="text-[10px] text-primary/60 font-bold uppercase truncate">Online</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-[#051111] text-white overflow-hidden font-body">
      <aside className={cn(
        "hidden lg:flex shrink-0 bg-[#081414] border-r border-white/5 flex-col p-5 z-20 transition-all duration-300",
        isCollapsed ? "w-[88px]" : "w-[260px]"
      )}>
        <SidebarContent collapsed={isCollapsed} />
      </aside>

      <main className="flex-1 flex flex-col relative bg-[#051111] overflow-hidden">
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-4 md:px-10 bg-[#051111]/80 backdrop-blur-md z-10">
          <div className="flex items-center gap-3 md:gap-4 flex-1">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-primary">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-[#081414] border-white/5 p-5 w-[280px]">
                <SidebarContent />
              </SheetContent>
            </Sheet>
            <h1 className="text-base md:text-2xl font-black uppercase tracking-tight truncate">{activeTab}</h1>
            <Badge className="bg-primary/10 text-primary border-primary/20 text-[9px] font-black uppercase px-3 py-1 flex items-center gap-2 whitespace-nowrap">
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" /> LIVE SYSTEM
            </Badge>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <LiveClock />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-10 relative">
          
          {activeTab === 'Kassa' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 h-full">
              <div className="space-y-1.5">
                <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tight">KASSA SEANSLARI</h2>
                <p className="text-xs md:text-sm text-[#444f4f] font-medium">Faol xona seanslari va moliyaviy nazorat</p>
              </div>

              {tariffs.length === 0 ? (
                <div className="relative rounded-[40px] border-2 border-dashed border-primary/5 min-h-[450px] flex flex-col items-center justify-center text-center bg-[#061414]/40">
                  <div className="space-y-6 flex flex-col items-center">
                    <div className="h-28 w-28 rounded-full border-2 border-primary/10 bg-[#0a1515] flex items-center justify-center shadow-[0_0_50px_rgba(0,255,255,0.05)]">
                         <Receipt className="h-12 w-12 text-primary opacity-40" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black text-white uppercase tracking-tight">FAOL SEANSLAR YO'Q</h3>
                      <p className="text-sm text-[#444f4f] font-medium max-w-[320px] mx-auto leading-relaxed">
                        Hozircha hech qanday tarif seansi faollashtirilmagan. Tariflar bo'limidan yangi seans yarating.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {tariffs.map((tariff) => (
                    <div 
                      key={tariff.id} 
                      onClick={() => {
                        setSelectedSession(tariff);
                        setIsSessionDetailOpen(true);
                      }}
                      className="bg-[#0a1f1f]/80 border border-white/5 rounded-[32px] p-8 space-y-6 hover:border-primary/30 transition-all shadow-2xl backdrop-blur-sm relative overflow-hidden group cursor-pointer"
                    >
                      <div className="flex items-center justify-between border-b border-white/5 pb-5">
                         <div className="space-y-1">
                            <h3 className="text-2xl font-black text-white uppercase tracking-tight">XONA {tariff.roomNumbers.join(', ')}</h3>
                            <p className="text-[10px] font-black text-primary/60 uppercase tracking-widest">{tariff.name}</p>
                         </div>
                         <div className={cn(
                           "h-3 w-3 rounded-full transition-all duration-500",
                           tariff.status === 'active' ? "bg-primary animate-pulse shadow-[0_0_15px_#00ffff]" : "bg-white/10"
                         )} />
                      </div>

                      <div className="space-y-6">
                        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                          <p className="text-primary font-black text-xl uppercase tracking-tight">
                            {Number(tariff.price).toLocaleString()} UZS
                          </p>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {tariff.services.map((s, i) => (
                              <span key={i} className="text-[8px] font-black text-white/40 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded-md">{s}</span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-4 text-[12px] font-bold text-muted-foreground/70 tracking-tight uppercase">
                           <div className="flex items-center gap-4">
                              <Clock className="h-4 w-4 text-primary/40" />
                              <span>BOSHLANDI: <span className="text-white/80">{tariff.startTime}</span></span>
                           </div>
                           <div className="flex items-center gap-4">
                              <CalendarIcon className="h-4 w-4 text-primary/40" />
                              <span>TUGAYDI: <span className="text-white/80">{tariff.endTime}</span></span>
                           </div>
                           <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                              <Hourglass className="h-4 w-4 text-primary/40" />
                              <span className="text-primary font-black tracking-widest">
                                {tariff.status === 'active' ? "QOLDI: 00:59:22" : "KUTILMOQDA"}
                              </span>
                           </div>
                        </div>
                      </div>

                      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden mt-6">
                         <div className={cn(
                           "h-full bg-primary shadow-[0_0_15px_#00ffff] transition-all duration-500",
                           tariff.status === 'active' ? "w-1/3" : "w-0"
                         )} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'Xizmatlar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tight">XIZMATLAR</h2>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium">Xonalarni boshqarish va xizmatlarni guruhlash</p>
                </div>
                <Button 
                  onClick={() => setIsServiceModalOpen(true)}
                  className="h-16 bg-primary text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center gap-3 px-10"
                >
                  <Plus className="h-5 w-5" /> XIZMAT QO'SHISH
                </Button>
              </div>

              {services.length === 0 ? (
                <div className="border-2 border-dashed border-white/5 rounded-[40px] min-h-[450px] flex flex-col items-center justify-center text-center p-12 bg-[#061414]/20">
                   <Wrench className="h-20 w-20 text-primary opacity-20 mb-8" />
                   <h3 className="text-2xl font-black text-white uppercase tracking-tight">Hozircha xizmatlar yo'q</h3>
                   <p className="text-sm text-[#444f4f] font-medium mt-3 max-w-sm leading-relaxed">Yangi xona va xizmatlarni (masalan: PS5, Biliard) qo'shish uchun yuqoridagi tugmani bosing.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {services.map((room) => (
                    <div key={room.id} className="bg-[#0a1515] border border-white/5 p-8 rounded-[32px] space-y-6 hover:border-primary/20 transition-all shadow-xl group relative overflow-hidden">
                      <div className="flex items-center justify-between border-b border-white/5 pb-5">
                        <div className="flex items-center gap-4">
                           <div className="h-12 w-12 flex items-center justify-center rounded-2xl bg-primary/5 border border-primary/20 shadow-[0_0_20px_rgba(0,255,255,0.1)]">
                             <Key className="h-6 w-6 text-primary" />
                           </div>
                           <h4 className="text-2xl font-black text-white">XONA {room.roomNumber}</h4>
                        </div>
                        <button onClick={() => setServices(services.filter(s => s.id !== room.id))} className="h-10 w-10 flex items-center justify-center rounded-xl hover:bg-destructive/10 text-destructive/40 hover:text-destructive transition-all">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2.5">
                        {room.items.map((item, i) => (
                          <Badge key={i} className="bg-primary/5 text-primary border-primary/20 px-4 py-1.5 text-[11px] font-black uppercase tracking-widest rounded-xl">
                            {item}
                          </Badge>
                        ))}
                      </div>
                      <div className="absolute top-0 right-0 h-24 w-24 bg-primary/5 blur-[50px] -z-10 group-hover:bg-primary/10 transition-all" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'Tariflar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8">
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <h2 className="text-2xl md:text-5xl font-black text-white uppercase tracking-tight">TARIFLAR</h2>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium">Xizmatlar uchun maxsus narx paketlari</p>
                </div>
                <Button 
                  onClick={() => setIsTariffModalOpen(true)}
                  className="h-16 bg-primary text-black font-black uppercase tracking-widest rounded-2xl shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center gap-3 px-10"
                >
                  <PlusCircle className="h-5 w-5" /> YANGI TARIF
                </Button>
              </div>

              {tariffs.length === 0 ? (
                <div className="border-2 border-dashed border-white/5 rounded-[40px] min-h-[450px] flex flex-col items-center justify-center text-center p-12 bg-[#061414]/20">
                   <CreditCard className="h-20 w-20 text-primary opacity-20 mb-8" />
                   <h3 className="text-2xl font-black text-white uppercase tracking-tight">Tariflar bo'sh</h3>
                   <p className="text-sm text-[#444f4f] font-medium mt-3 max-w-sm leading-relaxed">Xizmatlar uchun maxsus narx paketlari yarating.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {tariffs.map((t) => (
                    <div key={t.id} className="bg-[#0a1515] border border-white/5 p-8 rounded-[32px] space-y-7 hover:border-primary/20 transition-all shadow-xl group">
                      <div className="space-y-2">
                        <h4 className="text-3xl font-black text-white uppercase tracking-tight">{t.name}</h4>
                        <p className="text-primary font-black text-2xl tracking-tight">{Number(t.price).toLocaleString()} UZS</p>
                      </div>
                      <div className="space-y-3">
                        <p className="text-[10px] font-black text-[#444f4f] uppercase tracking-widest">BIRIKTIRILGAN XIZMATLAR:</p>
                        <div className="flex flex-wrap gap-2">
                          {t.services.map((svc, i) => (
                            <Badge key={i} variant="outline" className="border-primary/30 text-primary text-[10px] font-black uppercase tracking-tight px-3 py-1">
                              {svc}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-4 border-t border-white/5">
                        <CalendarIcon className="h-4 w-4 text-primary/40" />
                        <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">XONALAR: {t.roomNumbers.join(', ')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'Asosiy' && (
            <div className="animate-in fade-in duration-500 space-y-12">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight">BOSH BASHQARUV</h2>
                <p className="text-sm text-[#667070] font-medium uppercase tracking-widest">Markaziy monitoring tizimi v2.0</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
                {[
                  { label: 'Faol seanslar', value: tariffs.filter(t => t.status === 'active').length.toString(), change: 'LIVE TRACKING', icon: Monitor },
                  { label: 'Xonalar soni', value: services.length.toString(), change: 'STABLE CONNECTION', icon: Database },
                  { label: 'Kutilayotgan', value: tariffs.filter(t => t.status === 'pending').length.toString(), change: 'UPCOMING SESSIONS', icon: History },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a] border border-white/5 p-8 md:p-10 rounded-[32px] relative overflow-hidden group hover:border-primary/30 transition-all shadow-2xl">
                    <div className="flex justify-between items-start mb-8 md:mb-12">
                      <div className="space-y-3">
                        <p className="text-[11px] font-black text-[#667070] uppercase tracking-[0.2em]">{card.label}</p>
                        <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter">{card.value}</h3>
                      </div>
                      <div className="h-14 w-14 md:h-16 md:w-16 flex items-center justify-center rounded-2xl md:rounded-3xl bg-primary/5 border border-primary/20 shadow-[0_0_30px_rgba(0,255,255,0.1)]">
                        <card.icon className="h-6 w-6 md:h-8 md:w-8 text-primary" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                      <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                      {card.change}
                    </div>
                    <div className="absolute -bottom-10 -right-10 h-32 w-32 bg-primary/5 blur-[60px] group-hover:bg-primary/10 transition-all" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fallback */}
          {activeTab !== 'Kassa' && activeTab !== 'Asosiy' && activeTab !== 'Xizmatlar' && activeTab !== 'Tariflar' && (
            <div className="h-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-700 py-20">
               <div className="relative h-56 w-56 rounded-[50px] bg-[#081414] border-2 border-primary/10 flex flex-col items-center justify-center shadow-[0_0_100px_rgba(0,255,255,0.05)] overflow-hidden mb-10">
                 <Database className="h-20 w-20 text-primary opacity-20" />
                 <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
               </div>
               <h2 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter">{activeTab} BO'LIMI BOSHLANMOQDA</h2>
               <p className="text-sm text-[#444f4f] font-bold uppercase tracking-widest mt-4">
                 Ushbu modul hozirda sinov rejimida.
               </p>
            </div>
          )}
        </div>

        {/* SEANS DETALLARI MODALI (Rasm asosida) */}
        <Dialog open={isSessionDetailOpen} onOpenChange={setIsSessionDetailOpen}>
          <DialogContent className="bg-[#0a1a1a] border-white/5 text-white max-w-6xl rounded-[40px] p-8 shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden">
            <DialogHeader className="hidden">
              <DialogTitle>Seans Tafsilotlari - Xona {selectedSession?.roomNumbers.join(', ')}</DialogTitle>
              <DialogDescription>Hozirgi seans holati va amallari</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-10">
              <div className="flex items-center justify-between border-b border-white/5 pb-8">
                <div className="flex items-center gap-6">
                  <div className="h-20 w-20 flex items-center justify-center rounded-[28px] bg-primary/5 border border-primary/20 shadow-[0_0_40px_rgba(0,255,255,0.1)]">
                    <Key className="h-10 w-10 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-4xl font-black uppercase tracking-tight">XONA {selectedSession?.roomNumbers.join(', ')}</h2>
                    <p className="text-primary font-black uppercase tracking-[0.3em] text-xs">{selectedSession?.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className={cn(
                    "h-10 px-6 font-black uppercase tracking-widest rounded-xl text-sm",
                    selectedSession?.status === 'active' ? "bg-primary text-black" : "bg-white/5 text-white/40"
                  )}>
                    {selectedSession?.status === 'active' ? 'FAOL' : 'KUTILMOQDA'}
                  </Badge>
                  <Button variant="ghost" size="icon" onClick={() => setIsSessionDetailOpen(false)} className="h-12 w-12 rounded-xl hover:bg-white/5 text-white/40">
                    <X className="h-6 w-6" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* 1. Xizmatlar ro'yxati */}
                <div className="bg-[#051111] border border-white/5 rounded-3xl p-6 space-y-4">
                  <p className="text-[10px] font-black text-primary/40 uppercase tracking-widest">BIRIKTIRILGAN XIZMATLAR</p>
                  <div className="space-y-3">
                    {selectedSession?.services.map((svc, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5">
                        <span className="text-sm font-bold text-white/80">{svc}</span>
                        <span className="text-[10px] font-black text-primary/60">50,000</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Band qilish vaqtlari */}
                <div className="bg-[#051111] border border-white/5 rounded-3xl p-6 space-y-6">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-primary/40 uppercase tracking-widest">HOZIR BAND QILINGAN:</p>
                    <p className="text-2xl font-black text-white tracking-widest">{selectedSession?.startTime} - {selectedSession?.endTime}</p>
                  </div>
                  <Separator className="bg-white/5" />
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-primary/40 uppercase tracking-widest">KEYINGI BRON QILGAN:</p>
                    <p className="text-2xl font-black text-white/20 tracking-widest">--:-- - --:--</p>
                  </div>
                </div>

                {/* 3. Moliyaviy blok */}
                <div className="bg-[#051111] border border-white/5 rounded-3xl p-6 space-y-5">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Xizmat narxi:</span>
                    <span className="text-sm font-black text-white">{Number(selectedSession?.price).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Maxsulot qiymati:</span>
                    <span className="text-sm font-black text-white">0</span>
                  </div>
                  <Separator className="bg-white/5" />
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">UMUMIY:</span>
                    <span className="text-2xl font-black text-primary">{Number(selectedSession?.price).toLocaleString()} UZS</span>
                  </div>
                </div>

                {/* 4. Amallar tugmalari */}
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    onClick={() => selectedSession && handleStartSession(selectedSession.id)}
                    disabled={selectedSession?.status === 'active'}
                    className="h-full bg-primary/5 border border-primary/20 text-primary font-black uppercase tracking-widest rounded-2xl hover:bg-primary hover:text-black transition-all flex flex-col items-center justify-center gap-2 py-4"
                  >
                    <PlayCircle className="h-6 w-6" />
                    <span className="text-[10px]">VAQT YOQISH</span>
                  </Button>
                  <Button 
                    onClick={() => selectedSession && handleStopSession(selectedSession.id)}
                    className="h-full bg-destructive/5 border border-destructive/20 text-destructive font-black uppercase tracking-widest rounded-2xl hover:bg-destructive hover:text-white transition-all flex flex-col items-center justify-center gap-2 py-4"
                  >
                    <StopCircle className="h-6 w-6" />
                    <span className="text-[10px]">YOPISH</span>
                  </Button>
                  <Button 
                    className="h-full bg-white/5 border border-white/10 text-white/40 font-black uppercase tracking-widest rounded-2xl hover:border-primary/40 hover:text-primary transition-all flex flex-col items-center justify-center gap-2 py-4"
                  >
                    <CalendarIcon className="h-6 w-6" />
                    <span className="text-[10px]">BRON QILISH</span>
                  </Button>
                  <Button 
                    className="h-full bg-white/5 border border-white/10 text-white/40 font-black uppercase tracking-widest rounded-2xl hover:border-destructive/40 hover:text-destructive transition-all flex flex-col items-center justify-center gap-2 py-4"
                  >
                    <Banknote className="h-6 w-6" />
                    <span className="text-[10px]">QARZGA YOPISH</span>
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* MODALLAR (O'zgarmagan qismlar) */}
        <Dialog open={isServiceModalOpen} onOpenChange={setIsServiceModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/5 text-white max-w-md rounded-[40px] p-10 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
            <DialogHeader className="space-y-4">
              <div className="h-1 w-12 bg-primary/40 rounded-full" />
              <DialogTitle className="text-3xl font-black uppercase tracking-tighter">YANGI XIZMAT</DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground/60 font-medium uppercase tracking-widest">Hona va xizmatlarni biriktiring.</DialogDescription>
            </DialogHeader>
            <div className="space-y-8 py-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Xizmat Nomlari (vergul bilan: PS5, Biliard)</Label>
                <Input 
                  placeholder="Xizmatlarni kiriting..." 
                  value={newService.names}
                  onChange={(e) => setNewService({...newService, names: e.target.value})}
                  className="h-16 bg-[#051111] border-white/5 rounded-2xl focus:border-primary/40 focus:ring-2 focus:ring-primary/10 font-bold px-6 text-lg"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Hona Raqami</Label>
                <Input 
                  type="number"
                  placeholder="M: 1" 
                  value={newService.roomNumber}
                  onChange={(e) => setNewService({...newService, roomNumber: e.target.value})}
                  className="h-16 bg-[#051111] border-white/5 rounded-2xl focus:border-primary/40 focus:ring-2 focus:ring-primary/10 font-bold px-6 text-lg"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddService} className="w-full h-16 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_10px_40px_rgba(0,255,255,0.3)] hover:bg-primary/90 transition-all active:scale-[0.98]">
                SAQLASH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={isTariffModalOpen} onOpenChange={setIsTariffModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/5 text-white max-w-xl rounded-[40px] p-10 shadow-[0_0_100px_rgba(0,0,0,0.5)]">
            <DialogHeader className="space-y-4">
              <div className="h-1 w-12 bg-primary/40 rounded-full" />
              <DialogTitle className="text-3xl font-black uppercase tracking-tighter">YANGI TARIF</DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground/60 font-medium uppercase tracking-widest">Xizmat paketlari asosida narx belgilang.</DialogDescription>
            </DialogHeader>
            <div className="space-y-8 py-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Tarif Nomi</Label>
                <Input 
                  placeholder="M: VIP Seans" 
                  value={newTariff.name}
                  onChange={(e) => setNewTariff({...newTariff, name: e.target.value})}
                  className="h-16 bg-[#051111] border-white/5 rounded-2xl font-bold px-6 text-lg"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Narxi (UZS)</Label>
                <Input 
                  type="number"
                  placeholder="M: 50000" 
                  value={newTariff.price}
                  onChange={(e) => setNewTariff({...newTariff, price: e.target.value})}
                  className="h-16 bg-[#051111] border-white/5 rounded-2xl font-bold px-6 text-lg"
                />
              </div>
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60">Xizmat Paketlarini Tanlang (Xona avtomatik aniqlanadi)</Label>
                <div className="grid grid-cols-1 gap-3 max-h-[300px] overflow-y-auto pr-3 custom-scrollbar">
                  {services.length === 0 ? (
                    <div className="py-10 text-center border border-white/5 rounded-2xl bg-white/5">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Hozircha xizmatlar qo'shilmagan</p>
                    </div>
                  ) : (
                    services.map((room) => (
                      <div 
                        key={room.id} 
                        onClick={() => {
                          const isSelected = newTariff.selectedRoomIds.includes(room.id);
                          if (isSelected) {
                            setNewTariff({...newTariff, selectedRoomIds: newTariff.selectedRoomIds.filter(id => id !== room.id)});
                          } else {
                            setNewTariff({...newTariff, selectedRoomIds: [...newTariff.selectedRoomIds, room.id]});
                          }
                        }}
                        className={cn(
                          "flex items-center justify-between p-5 rounded-2xl border transition-all cursor-pointer group relative overflow-hidden",
                          newTariff.selectedRoomIds.includes(room.id)
                            ? "bg-primary/10 border-primary shadow-[0_0_25px_rgba(0,255,255,0.15)]" 
                            : "bg-[#051111] border-white/5 hover:border-primary/30"
                        )}
                      >
                        <div className="flex items-center gap-4 z-10">
                          <div className={cn(
                            "h-10 w-10 flex items-center justify-center rounded-xl border transition-colors",
                            newTariff.selectedRoomIds.includes(room.id) ? "bg-primary/20 border-primary/40" : "bg-white/5 border-white/10"
                          )}>
                             <Zap className={cn("h-5 w-5", newTariff.selectedRoomIds.includes(room.id) ? "text-primary" : "text-muted-foreground/40")} />
                          </div>
                          <div className="flex flex-col">
                            <span className={cn("text-sm font-black uppercase tracking-tight", newTariff.selectedRoomIds.includes(room.id) ? "text-primary" : "text-white/80")}>
                              {room.items.join(', ')}
                            </span>
                            <span className="text-[9px] font-black text-muted-foreground/40 uppercase tracking-widest mt-0.5">
                              XONA RAQAMI: {room.roomNumber}
                            </span>
                          </div>
                        </div>
                        {newTariff.selectedRoomIds.includes(room.id) && (
                          <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center shadow-[0_0_15px_#00ffff] z-10 animate-in zoom-in-50 duration-200">
                             <Check className="h-3.5 w-3.5 text-black font-black" />
                          </div>
                        )}
                        <div className={cn(
                          "absolute top-0 right-0 h-20 w-20 bg-primary/5 blur-[40px] transition-opacity",
                          newTariff.selectedRoomIds.includes(room.id) ? "opacity-100" : "opacity-0"
                        )} />
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddTariff} className="w-full h-16 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_10px_40px_rgba(0,255,255,0.3)] hover:bg-primary/90 transition-all active:scale-[0.98]">
                TARIFNI TASDIQLASH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <footer className="h-16 border-t border-white/5 flex items-center justify-between px-10 bg-[#051111] z-10 shrink-0">
          <div className="flex items-center gap-10">
             <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_#00ffff]" />
                <span className="text-[10px] font-black text-[#444f4f] uppercase tracking-[0.3em]">SECURE CLOUD ENGINE</span>
             </div>
          </div>
          <div className="text-[10px] font-black text-[#444f4f] uppercase tracking-[0.3em] hover:text-primary cursor-pointer transition-colors">
            © 2024 KIVO HUB MANAGEMENT v2.4.0
          </div>
        </footer>
      </main>
    </div>
  );
}
