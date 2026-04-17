
'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Monitor, 
  Package, 
  CreditCard, 
  Users, 
  BarChart3, 
  Settings, 
  Bell, 
  LayoutDashboard,
  LogOut,
  Gamepad2,
  Loader2,
  Database,
  Plus,
  Box,
  PlusCircle,
  Receipt,
  ChevronRight,
  UserMinus,
  Download,
  Calendar as CalendarIcon,
  RefreshCcw,
  Wallet,
  Clock,
  Store,
  BarChart,
  Menu,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Layers,
  Wrench,
  Hash,
  MapPin,
  AlertTriangle,
  Trash2,
  Key
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';

// Alohida soat komponenti - faqat o'zi yangilanadi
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
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-primary/20 bg-primary/5 min-w-[110px] justify-center">
      <div className="h-2 w-2 rounded-full bg-primary animate-pulse shadow-[0_0_8px_#00ffff]" />
      <span className="text-[10px] font-black text-primary uppercase tracking-widest font-mono">
        {time || '--:--:--'}
      </span>
    </div>
  );
};

export default function DashboardPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('Asosiy');
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Xizmatlar state
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [services, setServices] = useState<any[]>([]);
  const [newService, setNewService] = useState({ 
    name: '', 
    spotNumber: '' 
  });

  // Tariflar state
  const [isTariffModalOpen, setIsTariffModalOpen] = useState(false);
  const [tariffs, setTariffs] = useState<any[]>([]);
  const [newTariff, setNewTariff] = useState({
    name: '',
    price: '',
    selectedServices: [] as number[]
  });

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/login');
    } else {
      setIsCheckingAuth(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    router.push('/login');
  };

  const handleAddService = () => {
    if (newService.name && newService.spotNumber) {
      const names = newService.name.split(',').map(n => n.trim().toUpperCase()).filter(n => n !== '');
      
      const newItem = {
        id: Date.now(),
        name: names.join(', '),
        names: names,
        spotNumber: newService.spotNumber
      };
      
      setServices([...services, newItem]);
      setNewService({ name: '', spotNumber: '' });
      setIsServiceModalOpen(false);
      toast({
        title: "Muvaffaqiyatli!",
        description: "Xizmat qo'shildi.",
      });
    }
  };

  const handleAddTariff = () => {
    if (!newTariff.name || !newTariff.price || newTariff.selectedServices.length === 0) return;
    
    setTariffs([...tariffs, { ...newTariff, id: Date.now() }]);
    setNewTariff({ name: '', price: '', selectedServices: [] });
    setIsTariffModalOpen(false);
    toast({
      title: "Muvaffaqiyatli!",
      description: "Yangi tarif yaratildi.",
    });
  };

  const toggleServiceInTariff = (serviceId: number) => {
    const current = [...newTariff.selectedServices];
    const index = current.indexOf(serviceId);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(serviceId);
    }
    setNewTariff({ ...newTariff, selectedServices: current });
  };

  const getSelectedSpotNumbers = () => {
    const selected = services.filter(s => newTariff.selectedServices.includes(s.id));
    const spots = selected.map(s => s.spotNumber);
    return Array.from(new Set(spots));
  };

  const spotsWithMultipleServices = useMemo(() => {
    const activeSpots = getSelectedSpotNumbers();
    return activeSpots.map(spot => {
      const allServicesInSpot = services.filter(s => s.spotNumber === spot);
      return {
        spot,
        services: allServicesInSpot
      };
    }).filter(item => item.services.length > 1);
  }, [newTariff.selectedServices, services]);

  const menuItems = [
    { name: 'Asosiy', icon: LayoutDashboard },
    { name: 'Kassa', icon: Wallet },
    { name: 'Kompyuterlar', icon: Monitor },
    { name: 'Xizmatlar', icon: Wrench },
    { name: 'Ombor va Bar', icon: Package },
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
              className="hidden lg:flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary hover:border-primary/30 transition-all animate-in fade-in duration-500"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
        </div>

        {collapsed && (
          <button 
            onClick={() => setIsCollapsed(false)}
            className="hidden lg:flex h-8 w-8 mt-4 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-[#444f4f] hover:text-primary hover:border-primary/30 transition-all animate-in zoom-in duration-300"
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
            title={collapsed ? item.name : ""}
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
              <AvatarImage src="https://picsum.photos/seed/admin/100/100" className="rounded-full" />
              <AvatarFallback className="bg-primary/10 text-primary font-black">AD</AvatarFallback>
            </Avatar>
            {!collapsed && (
              <div className="flex flex-col min-w-0 animate-in fade-in duration-300">
                <span className="text-xs font-black text-white truncate">Administrator</span>
                <span className="text-[10px] text-primary/60 font-bold uppercase truncate">Sessiya: 04:20:12</span>
              </div>
            )}
          </div>
          {!collapsed && (
            <button 
              onClick={handleLogout}
              className="p-1.5 text-[#444f4f] hover:text-primary transition-colors animate-in fade-in duration-300"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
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
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#051111]/80 backdrop-blur-md z-10">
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

            <h1 className="text-sm md:text-xl font-black uppercase tracking-tight truncate">{activeTab}</h1>
            <Badge className="bg-primary/10 text-primary border-primary/20 text-[8px] md:text-[9px] font-black uppercase px-2 py-0.5 flex items-center gap-1.5 whitespace-nowrap">
              <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> LIVE
            </Badge>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <button className="h-9 w-9 md:h-10 md:w-10 flex items-center justify-center rounded-xl bg-[#081414] border border-white/5 text-[#444f4f] hover:text-primary transition-colors">
              <Bell className="h-4 w-4" />
            </button>
            <LiveClock />
          </div>
        </header>

        <div className="flex-1 overflow-auto p-4 md:p-10 relative">
          
          {activeTab === 'Kassa' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-10">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="space-y-1.5">
                  <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">Kassa</h2>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium">Barcha moliyaviy operatsiyalar nazorati</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: 'NAQD PUL', value: '0.00 UZS', icon: Wallet },
                  { label: 'KARTA ORQALI', value: '0.00 UZS', icon: CreditCard },
                  { label: 'KUNLIK JAMI', value: '0.00 UZS', icon: Receipt },
                  { label: 'XARAJATLAR', value: '0.00 UZS', icon: Store },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#081414]/50 border border-white/5 p-5 md:p-7 rounded-[20px] md:rounded-[24px] space-y-3 md:space-y-4 group hover:border-primary/20 transition-all">
                    <div className="h-9 w-9 md:h-10 md:w-10 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/10">
                      <card.icon className="h-4 w-4 md:h-5 md:w-5 text-primary opacity-60" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] md:text-[10px] font-black text-[#444f4f] uppercase tracking-[0.2em]">{card.label}</p>
                      <h4 className="text-xl md:text-2xl font-black text-white">{card.value}</h4>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative rounded-[24px] md:rounded-[32px] border-2 border-dashed border-primary/10 min-h-[300px] md:h-[400px] flex flex-col items-center justify-center text-center bg-[#061414]/40 overflow-hidden">
                <div className="relative z-10 space-y-6 md:space-y-8 flex flex-col items-center p-6">
                  <div className="relative h-20 w-20 md:h-32 md:w-32 rounded-full border-2 border-primary/20 bg-[#081414] flex items-center justify-center shadow-2xl">
                       <Receipt className="h-10 w-10 md:h-14 md:w-14 text-primary opacity-60" />
                  </div>
                  <div className="space-y-2 md:space-y-3">
                    <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Kassa tarixi bo'sh</h3>
                    <p className="text-[11px] md:text-sm text-[#444f4f] font-medium max-w-xs mx-auto">
                      Hozircha hech qanday tranzaksiya amalga oshirilmagan.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Xizmatlar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-10">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="space-y-1.5">
                  <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">Xizmatlar</h2>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium">Barcha xonalarda mavjud xizmatlar ro'yxati</p>
                </div>
                
                <Dialog open={isServiceModalOpen} onOpenChange={setIsServiceModalOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={() => setNewService({ name: '', spotNumber: '' })} className="w-full md:w-auto bg-primary text-black font-black uppercase tracking-widest text-[10px] h-10 px-6 rounded-lg shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                      <Plus className="h-3.5 w-3.5 stroke-[3px]" /> Yangi xizmat
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-[#081414] border-white/5 text-white max-w-[400px]">
                    <DialogHeader>
                      <DialogTitle className="text-lg font-black uppercase tracking-widest text-primary">Yangi xizmat qo'shish</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-5 py-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-muted-foreground/60">Xizmatlar nomi (Vergul bilan ajrating)</Label>
                        <div className="relative group">
                          <Wrench className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40 group-focus-within:text-primary transition-colors" />
                          <Input 
                            value={newService.name}
                            onChange={(e) => setNewService({...newService, name: e.target.value})}
                            placeholder="Masalan: PS4, Biliard, Tenis" 
                            className="bg-[#051111] border-white/5 pl-10 focus:border-primary/30 h-12 text-xs"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase text-muted-foreground/60">Hona raqami</Label>
                        <div className="relative group">
                          <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40 group-focus-within:text-primary transition-colors" />
                          <Input 
                            value={newService.spotNumber}
                            onChange={(e) => setNewService({...newService, spotNumber: e.target.value})}
                            placeholder="Masalan: 1" 
                            className="bg-[#051111] border-white/5 pl-10 focus:border-primary/30 h-12 text-xs"
                          />
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button onClick={handleAddService} className="w-full bg-primary text-black font-black uppercase tracking-widest text-[10px] h-12 rounded-xl">
                        QO'SHISH
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {services.length === 0 ? (
                <div className="relative rounded-[24px] md:rounded-[32px] border-2 border-dashed border-primary/10 min-h-[300px] md:h-[480px] flex flex-col items-center justify-center text-center bg-[#061414]/40 overflow-hidden">
                  <div className="relative z-10 space-y-6 md:space-y-8 flex flex-col items-center p-6">
                    <div className="relative h-20 w-20 md:h-32 md:w-32 rounded-full border-2 border-primary/20 bg-[#081414] flex items-center justify-center shadow-2xl">
                         <Layers className="h-10 w-10 md:h-14 md:w-14 text-primary opacity-60" />
                    </div>
                    <div className="space-y-2 md:space-y-3">
                      <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Xizmatlar yo'q</h3>
                      <p className="text-[11px] md:text-sm text-[#444f4f] font-medium max-w-xs mx-auto">
                        Hali hech qanday xizmat qo'shilmagan.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {services.map((service) => (
                    <div key={service.id} className="bg-[#0a1a1a]/80 border border-white/5 p-8 rounded-[28px] space-y-5 group hover:border-primary/40 transition-all shadow-xl relative overflow-hidden">
                      <div className="absolute -top-10 -right-10 h-32 w-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                      
                      <div className="flex items-center justify-between relative z-10">
                        <div className="h-14 w-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.1)]">
                          <Key className="h-7 w-7 text-primary" />
                        </div>
                        <div className="px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full">
                           <span className="text-[10px] font-black text-primary uppercase tracking-widest">HONA: {service.spotNumber}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2 relative z-10">
                        <h4 className="text-2xl font-black text-white uppercase tracking-tight leading-tight">{service.name}</h4>
                        <div className="flex items-center gap-2">
                           <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_#00ffff]" />
                           <span className="text-[9px] font-black text-primary uppercase tracking-[0.2em]">STATUS: FAOL</span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/5 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                        <span className="text-[8px] font-bold uppercase tracking-widest">Management System</span>
                        <ChevronRight className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'Tariflar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-10">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#444f4f]">
                  <span>Asosiy</span>
                  <ChevronRight className="h-3 w-3" />
                  <span className="text-primary">Tariflar</span>
                </div>
                
                <div className="flex gap-3 w-full md:w-auto">
                  <Dialog open={isTariffModalOpen} onOpenChange={setIsTariffModalOpen}>
                    <DialogTrigger asChild>
                      <Button className="flex-1 md:flex-none bg-primary text-black font-black uppercase tracking-widest text-[10px] h-10 px-6 rounded-lg shadow-[0_0_20px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                        <Plus className="h-3.5 w-3.5 stroke-[3px]" /> Yangi tarif
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-[#081414] border-white/5 text-white max-w-[550px]">
                      <DialogHeader>
                        <DialogTitle className="text-lg font-black uppercase tracking-widest text-primary">
                          Yangi tarif yaratish
                        </DialogTitle>
                      </DialogHeader>

                      <div className="space-y-6 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-muted-foreground/60">Tarif nomi</Label>
                            <Input 
                              value={newTariff.name}
                              onChange={(e) => setNewTariff({...newTariff, name: e.target.value})}
                              placeholder="VIP Soatlik" 
                              className="bg-[#051111] border-white/5 focus:border-primary/30"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-[10px] font-black uppercase text-muted-foreground/60">Narxi (UZS)</Label>
                            <Input 
                              type="number"
                              value={newTariff.price}
                              onChange={(e) => setNewTariff({...newTariff, price: e.target.value})}
                              placeholder="15000" 
                              className="bg-[#051111] border-white/5 focus:border-primary/30"
                            />
                          </div>
                        </div>

                        <div className="space-y-3">
                          <Label className="text-[10px] font-black uppercase text-muted-foreground/60">Xizmatlarni tanlang</Label>
                          <div className="grid grid-cols-1 gap-2 max-h-[220px] overflow-y-auto pr-1">
                            {services.length === 0 ? (
                              <p className="text-[10px] text-primary/40 font-bold uppercase py-2">Hali xizmatlar qo'shilmagan</p>
                            ) : (
                              services.map((s) => (
                                <div key={s.id} className="flex items-center space-x-3 p-3 rounded-xl bg-[#051111] border border-white/5 hover:border-primary/20 transition-all">
                                  <Checkbox 
                                    id={`s-${s.id}`} 
                                    checked={newTariff.selectedServices.includes(s.id)}
                                    onCheckedChange={() => toggleServiceInTariff(s.id)}
                                    className="border-primary/20 data-[state=checked]:bg-primary"
                                  />
                                  <label htmlFor={`s-${s.id}`} className="flex-1 flex items-center justify-between cursor-pointer">
                                    <span className="text-xs font-bold text-white/90">{s.name}</span>
                                    <Badge className="bg-primary/10 text-primary text-[9px] font-black uppercase">HONA: {s.spotNumber}</Badge>
                                  </label>
                                </div>
                              ))
                            )}
                          </div>
                        </div>

                        {spotsWithMultipleServices.length > 0 && (
                          <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                            <p className="text-[9px] font-black text-primary uppercase tracking-widest">Diqqat! Tanlangan honalarda bir nechta xizmatlar bor:</p>
                            <div className="space-y-2">
                              {spotsWithMultipleServices.map((item, i) => (
                                <div key={i} className="p-3 bg-primary/5 border border-primary/20 rounded-xl flex items-start gap-3">
                                  <AlertTriangle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                                  <div className="space-y-1">
                                    <p className="text-[10px] text-white font-bold uppercase">HONA {item.spot}:</p>
                                    <p className="text-[9px] text-primary/70 font-medium leading-tight">
                                      Bu honada: {item.services.map(s => s.name).join(', ')} xizmatlari mavjud. 
                                      Tarif ushbu honadagi barcha xizmatlar uchun amal qiladi.
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {newTariff.selectedServices.length > 0 && (
                          <div className="space-y-4 pt-2">
                            <Label className="text-[10px] font-black uppercase text-muted-foreground/60">Biriktirilgan hona raqamlari</Label>
                            <div className="flex flex-wrap gap-2">
                              {getSelectedSpotNumbers().map((spot, i) => (
                                <div key={i} className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg flex items-center gap-2 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
                                  <MapPin className="h-3.5 w-3.5 text-primary" />
                                  <span className="text-[11px] font-black text-white">HONA {spot}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <DialogFooter>
                        <Button 
                          disabled={!newTariff.name || !newTariff.price || newTariff.selectedServices.length === 0}
                          onClick={handleAddTariff} 
                          className="w-full bg-primary text-black font-black uppercase tracking-widest text-[10px] h-12 rounded-xl shadow-[0_0_30px_rgba(0,255,255,0.3)]"
                        >
                          TARIFNI YARATISH
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              {tariffs.length === 0 ? (
                <div className="flex flex-col items-center justify-center pt-6 md:pt-10">
                  <div className="relative mb-8 md:mb-12 scale-75 md:scale-100">
                    <div className="absolute inset-0 bg-primary/5 blur-[80px] md:blur-[120px] rounded-full scale-150" />
                    <div className="relative h-[220px] w-[180px] md:h-[280px] md:w-[240px] rounded-[30px] md:rounded-[40px] bg-[#081414] border border-white/5 flex flex-col items-center justify-center shadow-2xl group overflow-hidden">
                        <div className="relative z-10 flex flex-col items-center gap-6">
                          <Receipt className="h-12 w-12 md:h-20 md:w-20 text-primary opacity-40" />
                        </div>
                    </div>
                  </div>

                  <div className="text-center space-y-3 md:space-y-4 max-w-xs mb-8 md:mb-12 px-4">
                    <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Tariflar mavjud emas</h2>
                    <p className="text-[11px] md:text-[13px] text-[#444f4f] font-medium leading-relaxed">
                      Klubingiz honalari uchun yangi narx rejalarini yarating.
                    </p>
                  </div>

                  <div className="w-full max-w-md pt-10 border-t border-white/5">
                    <div className="flex items-center gap-3 mb-6">
                      <Trash2 className="h-4 w-4 text-destructive opacity-40" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#444f4f]">Yaqinda o'chirilganlar</span>
                    </div>
                    <div className="h-16 border border-dashed border-white/5 rounded-2xl flex items-center justify-center">
                      <span className="text-[9px] font-bold text-[#223333] uppercase">Savatcha bo'sh</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {tariffs.map((t) => (
                    <div key={t.id} className="bg-[#081414]/50 border border-white/5 p-8 rounded-[32px] space-y-6 group hover:border-primary/30 transition-all relative overflow-hidden shadow-2xl">
                       <div className="space-y-2">
                          <h4 className="text-2xl font-black text-white uppercase tracking-tight">{t.name}</h4>
                          <p className="text-primary text-xl font-black">{Number(t.price).toLocaleString()} UZS</p>
                       </div>
                       <div className="space-y-3 pt-4 border-t border-white/5">
                          <p className="text-[10px] font-black text-[#444f4f] uppercase tracking-widest">BIRIKTIRILGAN HONALAR:</p>
                          <div className="flex flex-wrap gap-2">
                            {Array.from(new Set(t.selectedServices.map((sid: number) => {
                              const s = services.find(x => x.id === sid);
                              return s?.spotNumber;
                            }))).map((spot, i) => (
                              <Badge key={i} variant="outline" className="border-primary/20 bg-primary/5 text-[9px] font-bold text-primary px-3">
                                HONA {spot}
                              </Badge>
                            ))}
                          </div>
                       </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'Analitika' && (
            <div className="animate-in fade-in duration-500 space-y-6 md:space-y-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex p-1 bg-[#081414] border border-white/5 rounded-xl w-full md:w-auto overflow-x-auto">
                  {['Kunlik', 'Haftalik', 'Oylik'].map((t) => (
                    <button 
                      key={t}
                      className={cn(
                        "flex-1 md:flex-none px-4 md:px-6 py-2 rounded-lg text-[10px] md:text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap",
                        t === 'Kunlik' ? "bg-primary text-black" : "text-[#444f4f] hover:text-white"
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3 w-full md:w-auto">
                  <div className="flex items-center gap-3 px-4 py-2.5 bg-[#081414] border border-white/5 rounded-xl text-[10px] md:text-xs font-bold text-white/80">
                    <CalendarIcon className="h-4 w-4 text-primary" />
                    12 Okt - 19 Okt, 2023
                  </div>
                  <Button className="bg-primary text-black font-black uppercase tracking-widest text-[10px] h-10 px-6 rounded-xl shadow-[0_0_20px_rgba(0,255,255,0.3)] hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                    <Download className="h-3.5 w-3.5 stroke-[3px]" /> Eksport
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: 'UMUMIY TUSHUM', value: '0.00 UZS', icon: Wallet, desc: 'Ma\'lumot yo\'q' },
                  { label: 'YANGI MIJOZLAR', value: '0', icon: Users, desc: 'Ma\'lumot yo\'q' },
                  { label: 'O\'RTACHA SESSIYA', value: '00:00:00', icon: Clock, desc: 'Ma\'lumot yo\'q' },
                  { label: 'BAR SOTUVLARI', value: '0.00 UZS', icon: Store, desc: 'Ma\'lumot yo\'q' },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#081414]/50 border border-white/5 p-5 md:p-7 rounded-[20px] md:rounded-[24px] space-y-3 md:space-y-4 group hover:border-primary/20 transition-all">
                    <div className="h-9 w-9 md:h-10 md:w-10 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/10">
                      <card.icon className="h-4 w-4 md:h-5 md:w-5 text-primary opacity-60" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] md:text-[10px] font-black text-[#444f4f] uppercase tracking-[0.2em]">{card.label}</p>
                      <h4 className="text-xl md:text-2xl font-black text-white">{card.value}</h4>
                    </div>
                    <p className="text-[8px] md:text-[9px] font-bold text-[#223333] flex items-center gap-1.5">
                      <span className="h-1 w-3 bg-[#223333] rounded-full" /> {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-[#081414]/50 border border-white/5 rounded-[24px] md:rounded-[32px] min-h-[300px] md:h-[440px] flex flex-col items-center justify-center text-center p-6 md:p-12 relative overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] md:w-[340px] md:h-[340px] border border-white/5 rounded-full border-dashed animate-spin-slow opacity-20" />
                  <div className="relative z-10 flex flex-col items-center gap-6 md:gap-8">
                     <div className="relative h-16 w-16 md:h-24 md:w-24 flex items-center justify-center rounded-full border border-white/10 bg-[#051111]">
                        <BarChart className="h-8 w-8 md:h-10 md:w-10 text-primary opacity-30" />
                        <div className="absolute -bottom-1 -right-1 md:-bottom-2 md:-right-2 h-8 w-8 md:h-10 md:w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.2)]">
                           <RefreshCcw className="h-3 w-3 md:h-4 md:w-4 text-primary" />
                        </div>
                     </div>
                     <div className="space-y-2 md:space-y-3">
                        <h3 className="text-lg md:text-xl font-black text-white uppercase tracking-tight">Ma'lumotlar yetarli emas</h3>
                        <p className="text-[10px] md:text-xs text-primary/40 font-medium max-w-xs mx-auto leading-relaxed">
                          Hisobotlarni shakllantirish uchun tizimda yetarli ma'lumotlar mavjud emas.
                        </p>
                     </div>
                     <Button variant="outline" className="h-10 md:h-12 px-6 md:px-8 border-primary/20 bg-primary/5 text-primary font-black uppercase tracking-widest text-[9px] md:text-[10px] rounded-xl hover:bg-primary/10 transition-all flex items-center gap-2">
                        <RefreshCcw className="h-3.5 w-3.5 md:h-4 md:w-4" /> Yangilash
                     </Button>
                  </div>
                </div>

                <div className="bg-[#081414]/50 border border-white/5 rounded-[24px] md:rounded-[32px] p-6 md:p-8 flex flex-col">
                  <div className="flex items-center gap-2 mb-6 md:mb-8">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    <h3 className="text-[10px] md:text-xs font-black text-white uppercase tracking-widest">Eng faol zonalar</h3>
                  </div>

                  <div className="space-y-5 md:space-y-6 flex-1">
                    {[
                      { label: 'VIP Zona', value: '0%' },
                      { label: 'General Hall', value: '0%' },
                      { label: 'PS5 Lounge', value: '0%' },
                    ].map((zone, idx) => (
                      <div key={idx} className="space-y-2.5">
                        <div className="flex justify-between text-[9px] md:text-[10px] font-black uppercase tracking-widest">
                          <span className="text-[#444f4f]">{zone.label}</span>
                          <span className="text-primary">{zone.value}</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full w-0 bg-primary shadow-[0_0_10px_#00ffff]" />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col items-center justify-center py-6 space-y-3 opacity-30">
                     <div className="h-12 w-12 rounded-full border border-dashed border-white/20 flex items-center justify-center">
                        <BarChart className="h-5 w-5" />
                     </div>
                     <span className="text-[8px] font-black uppercase tracking-widest">Statistika mavjud emas</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Xodimlar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-12">
              <div className="space-y-1.5">
                <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">Xodimlar</h2>
                <p className="text-xs md:text-sm text-[#444f4f] font-medium">Xodimlarni boshqarish va yangi a'zolarni qo'shish</p>
              </div>

              <div className="flex flex-col items-center justify-center py-6 md:py-10">
                <div className="relative mb-8 md:mb-14 scale-75 md:scale-100">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] md:w-[340px] md:h-[340px] border border-white/5 rounded-full" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] md:w-[280px] md:h-[280px] border border-white/5 rounded-full" />
                  
                  <div className="relative h-32 w-32 md:h-44 md:w-44 rounded-full border border-primary/20 bg-[#081414] flex items-center justify-center shadow-[inset_0_0_40px_rgba(0,255,255,0.05)]">
                    <UserMinus className="h-12 w-12 md:h-20 md:w-20 text-primary opacity-30" />
                  </div>
                </div>

                <div className="text-center space-y-3 md:space-y-4 max-w-md mb-8 md:mb-12 px-4">
                  <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Xodimlar ro'yxati bo'sh</h3>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium leading-relaxed">
                    Hozircha tizimda hech qanday xodim mavjud emas. Ishni boshlash uchun birinchi xodimingizni qo'shing.
                  </p>
                </div>

                <Button className="h-12 md:h-14 px-6 md:px-10 bg-primary text-black font-black uppercase tracking-[0.15em] rounded-xl shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center gap-3 text-[10px] md:text-xs">
                  <PlusCircle className="h-4 w-4 md:h-5 md:w-5 stroke-[2.5px]" /> Yangi xodim qo'shish
                </Button>
              </div>

              <div className="pt-6 md:pt-10 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                {[
                  { label: 'Jami xodimlar', value: '0' },
                  { label: 'Faol sessiyalar', value: '0' },
                  { label: 'Oxirgi faollik', value: 'N/A', isText: true },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a]/40 border border-white/5 p-5 md:p-7 rounded-2xl space-y-2 md:space-y-3 group hover:border-primary/20 transition-all">
                    <p className="text-[9px] md:text-[10px] font-black text-[#444f4f] uppercase tracking-[0.2em]">{card.label}</p>
                    <h4 className={cn("font-black text-white", card.isText ? "text-xs md:text-sm" : "text-2xl md:text-3xl")}>{card.value}</h4>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Ombor va Bar' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-8 md:space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {[
                  { label: 'JAMI TURLAR', value: '0', icon: Box, desc: 'Ma\'lumot yo\'q' },
                  { label: 'KAM QOLGAN', value: '0', icon: AlertTriangle, desc: 'Ma\'lumot yo\'q' },
                  { label: 'BUGUNGI SOTUV', value: '0.00 UZS', icon: Receipt, desc: 'Ma\'lumot yo\'q' },
                  { label: 'OXIRGI HARAKAT', value: 'Hozir', icon: RefreshCcw, desc: 'Ma\'lumot yo\'q' },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#081414]/50 border border-white/5 p-5 md:p-7 rounded-[20px] md:rounded-[24px] space-y-3 md:space-y-4 group hover:border-primary/20 transition-all">
                    <div className="h-9 w-9 md:h-10 md:w-10 flex items-center justify-center rounded-xl bg-primary/5 border border-primary/10">
                      <card.icon className="h-4 w-4 md:h-5 md:w-5 text-primary opacity-60" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] md:text-[10px] font-black text-[#444f4f] uppercase tracking-[0.2em]">{card.label}</p>
                      <h4 className="text-xl md:text-2xl font-black text-white">{card.value}</h4>
                    </div>
                    <p className="text-[8px] md:text-[9px] font-bold text-[#223333] flex items-center gap-1.5">
                      <span className="h-1 w-3 bg-[#223333] rounded-full" /> {card.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="relative rounded-[24px] md:rounded-[32px] border-2 border-dashed border-primary/10 min-h-[300px] md:h-[480px] flex flex-col items-center justify-center text-center bg-[#061414]/40 overflow-hidden">
                <div className="relative z-10 space-y-6 md:space-y-8 flex flex-col items-center p-6">
                  <div className="relative h-20 w-20 md:h-32 md:w-32 rounded-full border-2 border-primary/20 bg-[#081414] flex items-center justify-center shadow-2xl">
                       <Box className="h-10 w-10 md:h-14 md:w-14 text-primary opacity-60" />
                  </div>
                  <div className="space-y-2 md:space-y-3">
                    <h3 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Ombor bo'sh</h3>
                    <p className="text-[11px] md:text-sm text-[#444f4f] font-medium max-w-xs mx-auto">
                      Hozircha hech qanday mahsulot qo'shilmagan.
                    </p>
                  </div>
                  <Button variant="outline" className="border-primary/20 bg-primary/5 text-primary font-black uppercase tracking-widest text-[9px] md:text-[10px] h-11 md:h-12 px-6 md:px-8 rounded-xl hover:bg-primary/10 transition-all flex items-center gap-2">
                    <PlusCircle className="h-4 w-4" /> Mahsulot qo'shish
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Asosiy' && (
            <div className="animate-in fade-in duration-500 space-y-8 md:space-y-10">
              <div className="space-y-1.5">
                <h2 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tight">Xush kelibsiz!</h2>
                <p className="text-xs md:text-sm text-[#667070] font-medium">Bugungi holat bilan tanishing.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
                {[
                  { label: 'Faol kompyuterlar', value: '0', change: '~ 0% o\'sish', icon: Monitor },
                  { label: 'Bugungi tushum', value: '0 so\'m', change: '→ Barqaror', icon: Database },
                  { label: 'Yangi mijozlar', value: '0', change: '~ 0% o\'sish', icon: Users },
                ].map((card, idx) => (
                  <div key={idx} className="bg-[#0a1a1a] border border-white/5 p-6 md:p-8 rounded-[24px] md:rounded-[32px] relative overflow-hidden group hover:border-primary/30 transition-all">
                    <div className="flex justify-between items-start mb-6 md:mb-8">
                      <div className="space-y-1 md:space-y-2">
                        <p className="text-[10px] md:text-[11px] font-black text-[#667070] uppercase tracking-widest">{card.label}</p>
                        <h3 className="text-2xl md:text-4xl font-black text-white">{card.value}</h3>
                      </div>
                      <div className="h-10 w-10 md:h-12 md:w-12 flex items-center justify-center rounded-xl md:rounded-2xl bg-primary/5 border border-primary/20">
                        <card.icon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[8px] md:text-[10px] font-black text-[#444f4f] uppercase tracking-widest">
                      <div className="h-1.5 w-1.5 rounded-full bg-[#444f4f]" />
                      {card.change}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-dashed border-white/10 rounded-[24px] md:rounded-[40px] min-h-[350px] md:h-[450px] flex flex-col items-center justify-center text-center p-6 md:p-12 bg-gradient-to-b from-transparent to-[#0a1a1a]/40">
                <div className="relative mb-6 md:mb-10 h-24 w-24 md:h-32 md:w-32 rounded-[24px] md:rounded-[32px] bg-[#081414] border border-white/5 flex items-center justify-center shadow-2xl">
                  <Database className="h-10 w-10 md:h-14 md:w-14 text-primary opacity-40" />
                </div>
                <div className="space-y-3 md:space-y-4 mb-8 md:mb-12">
                  <h4 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Hozircha ma'lumotlar yo'q</h4>
                  <p className="text-xs md:text-sm text-[#444f4f] font-medium max-md:mx-auto leading-relaxed">
                    Tizim ishga tushganda bu yerda statistika paydo bo'ladi.
                  </p>
                </div>
                <Button className="h-12 md:h-14 px-8 md:px-10 bg-primary text-black font-black uppercase tracking-widest rounded-xl md:rounded-2xl shadow-[0_0_30px_rgba(0,240,255,0.2)] hover:bg-primary/90 transition-all text-[10px] md:text-xs">
                  Tizimni sozlash
                </Button>
              </div>
            </div>
          )}

          {activeTab === 'Kompyuterlar' && (
            <div className="h-full flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-700 py-10">
              <div className="relative h-48 w-48 md:h-64 md:w-64 rounded-[30px] md:rounded-[40px] bg-[#081414] border border-primary/20 flex flex-col items-center justify-center shadow-2xl overflow-hidden mb-8 md:mb-12">
                <Monitor className="h-16 w-16 md:h-24 md:w-24 text-primary opacity-80" />
              </div>
              <div className="text-center space-y-3 md:space-y-4 max-w-xs md:max-w-lg px-4">
                <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tight">Kompyuterlar yo'q</h2>
                <p className="text-xs md:text-sm text-[#444f4f] font-medium leading-relaxed">
                  Club ishini boshlash uchun birinchi kompyuterni ro'yxatdan o'tkazing.
                </p>
              </div>
              <div className="mt-8 md:mt-12 space-y-4 w-full max-w-[300px] md:max-w-[440px] px-4">
                <Button className="w-full h-14 md:h-16 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-xl md:rounded-2xl shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all flex items-center justify-center gap-3 text-[10px] md:text-sm">
                  <Plus className="h-5 w-5 stroke-[3px]" /> Yangi PC qo'shish
                </Button>
              </div>
            </div>
          )}

          <button className="fixed bottom-6 right-6 md:bottom-12 md:right-12 h-12 w-12 md:h-16 md:w-16 bg-primary rounded-xl md:rounded-2xl flex items-center justify-center text-black shadow-[0_0_40px_rgba(0,255,255,0.4)] hover:scale-110 active:scale-95 transition-all z-30">
            <Plus className="h-6 w-6 md:h-8 md:w-8 stroke-[3px]" />
          </button>
        </div>

        <footer className="h-12 md:h-14 border-t border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#051111] z-10 shrink-0">
          <div className="flex items-center gap-4 md:gap-8">
             <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                <span className="text-[7px] md:text-[9px] font-black text-[#444f4f] uppercase tracking-widest">Server: Online</span>
             </div>
             <div className="hidden sm:flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-[#10b981] shadow-[0_0_8px_#10b981]" />
                <span className="text-[7px] md:text-[9px] font-black text-[#444f4f] uppercase tracking-widest">Lokal: Barqaror</span>
             </div>
          </div>
          <div className="text-[7px] md:text-[9px] font-black text-[#444f4f] uppercase tracking-widest hover:text-primary cursor-pointer transition-colors truncate">
            © 2024 Kivo Game Management
          </div>
        </footer>
      </main>
    </div>
  );
}
