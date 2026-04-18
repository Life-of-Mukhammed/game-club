
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useDashboard, Tariff, SaleRecord } from '@/context/dashboard-context';
import { 
  Receipt, Clock, Calendar as CalendarIcon, Zap, PlayCircle, StopCircle, 
  Banknote, Coins, AlertCircle, Check, X, ShieldCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

const SessionPrice = ({ tariff }: { tariff: Tariff }) => {
  const [price, setPrice] = useState(0);

  useEffect(() => {
    if (tariff.status !== 'active' || !tariff.actualStartTimestamp) {
      setPrice(0);
      return;
    }

    const updatePrice = () => {
      const elapsedMs = Date.now() - (tariff.actualStartTimestamp || 0);
      const elapsedMinutes = Math.floor(elapsedMs / (1000 * 60));
      const pricePerMinute = tariff.hourlyPrice / 60;
      setPrice(Math.max(0, Math.floor(elapsedMinutes * pricePerMinute)));
    };

    updatePrice();
    const interval = setInterval(updatePrice, 1000);
    return () => clearInterval(interval);
  }, [tariff]);

  return <span>{price.toLocaleString()}</span>;
};

export default function KassaPage() {
  const { tariffs, setTariffs, addSale, isCheckingAuth } = useDashboard();
  const { toast } = useToast();
  const [selectedSession, setSelectedSession] = useState<Tariff | null>(null);
  const [isSessionDetailOpen, setIsSessionDetailOpen] = useState(false);
  const [editTimes, setEditTimes] = useState({ start: '--:--', end: '--:--' });
  const [paymentType, setPaymentType] = useState<'Naqd' | 'Karta'>('Naqd');

  if (isCheckingAuth) return null;

  const handleStartSession = (sessionId: string) => {
    const now = new Date();
    const startStr = now.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });
    const startTimeStamp = Date.now();
    
    // Update the tariffs list in global context
    setTariffs(prev => prev.map(t => {
      if (t.id === sessionId) {
        return { ...t, startTime: startStr, actualStartTimestamp: startTimeStamp, status: 'active' as const };
      }
      return t;
    }));

    // Update local selected session state independently to avoid the "Cannot update while rendering" error
    if (selectedSession?.id === sessionId) {
      setSelectedSession(prev => prev ? { 
        ...prev, 
        startTime: startStr, 
        actualStartTimestamp: startTimeStamp, 
        status: 'active' as const 
      } : null);
    }

    toast({ title: "Vaqt yoqildi!", description: `Seans ${startStr} da boshlandi.` });
  };

  const handleUpdateBookingTimes = () => {
    if (!selectedSession) return;
    setTariffs(prev => prev.map(t => t.id === selectedSession.id ? { ...t, startTime: editTimes.start, endTime: editTimes.end } : t));
    setSelectedSession(prev => prev ? { ...prev, startTime: editTimes.start, endTime: editTimes.end } : null);
    toast({ title: "Vaqtlar yangilandi", description: "Band qilish vaqtlari muvaffaqiyatli saqlandi." });
  };

  const calculateFinalPrice = (tariff: Tariff) => {
    if (tariff.status !== 'active' || !tariff.actualStartTimestamp) return 0;
    const elapsedMs = Date.now() - tariff.actualStartTimestamp;
    const elapsedMinutes = Math.floor(elapsedMs / (1000 * 60));
    const pricePerMinute = tariff.hourlyPrice / 60;
    return Math.max(0, Math.floor(elapsedMinutes * pricePerMinute));
  };

  const handleStopSession = (sessionId: string) => {
    const sessionToStop = tariffs.find(t => t.id === sessionId);
    if (!sessionToStop) return;

    const finalPrice = calculateFinalPrice(sessionToStop);
    const now = new Date();
    const endStr = now.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });

    const newSale: SaleRecord = {
      id: Math.random().toString(36).substr(2, 9),
      room: `Xona ${sessionToStop.roomNumbers.join(', ')}`,
      basePrice: sessionToStop.hourlyPrice,
      start: sessionToStop.startTime,
      end: endStr,
      serviceCost: finalPrice,
      products: 0,
      total: finalPrice,
      cash: paymentType === 'Naqd' ? finalPrice : 0,
      terminal: paymentType === 'Karta' ? finalPrice : 0,
      click: 0,
      payme: 0,
      debt: 0,
      paid: finalPrice,
      timestamp: Date.now()
    };

    addSale(newSale);
    setTariffs(prev => prev.filter(t => t.id !== sessionId));
    setIsSessionDetailOpen(false);
    toast({ 
      title: "Seans yopildi", 
      description: `To'lov: ${finalPrice.toLocaleString()} UZS (${paymentType}).` 
    });
  };

  const handleCloseWithDebt = (sessionId: string) => {
    const sessionToStop = tariffs.find(t => t.id === sessionId);
    if (!sessionToStop) return;

    const finalPrice = calculateFinalPrice(sessionToStop);
    const now = new Date();
    const endStr = now.toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' });

    const newSale: SaleRecord = {
      id: Math.random().toString(36).substr(2, 9),
      room: `Xona ${sessionToStop.roomNumbers.join(', ')}`,
      basePrice: sessionToStop.hourlyPrice,
      start: sessionToStop.startTime,
      end: endStr,
      serviceCost: finalPrice,
      products: 0,
      total: finalPrice,
      cash: 0,
      terminal: 0,
      click: 0,
      payme: 0,
      debt: finalPrice,
      paid: 0,
      timestamp: Date.now()
    };

    addSale(newSale);
    setTariffs(prev => prev.filter(t => t.id !== sessionId));
    setIsSessionDetailOpen(false);
    toast({ 
      variant: "destructive",
      title: "Qarzga yopildi", 
      description: `Summa: ${finalPrice.toLocaleString()} UZS qarzlar ro'yxatiga qo'shildi.` 
    });
  };

  return (
    <DashboardLayout>
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6">
        {tariffs.length === 0 ? (
          <div className="relative rounded-2xl border border-dashed border-primary/10 min-h-[300px] flex flex-col items-center justify-center text-center bg-[#061414]/20 backdrop-blur-sm">
            <div className="space-y-4 flex flex-col items-center">
              <div className="h-16 w-16 rounded-full border border-primary/10 bg-primary/5 flex items-center justify-center">
                <Receipt className="h-6 w-6 text-primary opacity-20" />
              </div>
              <div className="space-y-1">
                <h3 className="text-xs font-black text-white uppercase tracking-tight">FAOL SEANSLAR YO'Q</h3>
                <p className="text-[9px] text-[#444f4f] font-medium max-w-[180px] mx-auto leading-relaxed uppercase tracking-widest">
                  Tariflar bo'limidan yangi seans yarating.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {tariffs.map((tariff) => (
              <div 
                key={tariff.id} 
                onClick={() => {
                  setSelectedSession(tariff);
                  setEditTimes({ start: tariff.startTime, end: tariff.endTime });
                  setIsSessionDetailOpen(true);
                }}
                className="bg-[#0a1f1f]/60 border border-white/5 rounded-xl p-4 space-y-3 hover:border-primary/30 transition-all shadow-xl backdrop-blur-md relative overflow-hidden group cursor-pointer"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                   <div className="space-y-0.5">
                      <h3 className="text-xs font-black text-white uppercase tracking-tight">XONA {tariff.roomNumbers.join(', ')}</h3>
                      <p className="text-[7px] font-black text-primary/60 uppercase tracking-widest">{tariff.name}</p>
                   </div>
                   <div className={cn(
                     "h-1.5 w-1.5 rounded-full",
                     tariff.status === 'active' ? "bg-primary animate-pulse shadow-[0_0_8px_#00ffff]" : "bg-white/10"
                   )} />
                </div>

                <div className="space-y-3">
                  <div className="p-2.5 rounded-lg bg-primary/5 border border-primary/10">
                    <p className="text-primary font-black text-base uppercase tracking-tight">
                      {tariff.status === 'active' ? <SessionPrice tariff={tariff} /> : '0'} UZS
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {tariff.services.slice(0, 3).map((s, i) => (
                        <span key={i} className="text-[6px] font-black text-white/40 uppercase tracking-widest bg-white/5 px-1 py-0.5 rounded">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 text-[8px] font-bold text-muted-foreground/60 tracking-widest uppercase">
                     <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-primary/30" />
                        <span>BOSHLANDI: <span className="text-white/80">{tariff.startTime}</span></span>
                     </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <Dialog open={isSessionDetailOpen} onOpenChange={setIsSessionDetailOpen}>
          <DialogContent className="bg-[#0a1a1a] border-white/10 text-white max-w-md rounded-2xl p-0 shadow-2xl overflow-hidden backdrop-blur-xl">
            <DialogHeader className="p-4 border-b border-white/5 bg-[#0d1f1f]/40">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <DialogTitle className="text-sm font-black uppercase tracking-tight flex items-center gap-2">
                    <span className="text-primary">XONA {selectedSession?.roomNumbers.join(', ')}</span>
                    <Badge className={cn(
                      "h-5 px-2 font-black uppercase tracking-widest rounded text-[7px] border-none",
                      selectedSession?.status === 'active' ? "bg-primary text-black" : "bg-white/10 text-white/40"
                    )}>
                      {selectedSession?.status === 'active' ? 'FAOL' : 'KUTILMOQDA'}
                    </Badge>
                  </DialogTitle>
                </div>
              </div>
            </DialogHeader>
            
            <div className="p-5 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div className="space-y-4">
                  <div className="bg-[#051111] border border-white/5 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-1 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-20" />
                    <p className="text-[8px] font-black text-primary uppercase tracking-widest">HISOBLANMOQDA</p>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-black text-white tracking-tighter">
                        {selectedSession ? (selectedSession.status === 'active' ? <SessionPrice tariff={selectedSession} /> : '0') : '0'}
                      </span>
                      <span className="text-[8px] font-black text-white/20 uppercase tracking-widest">UZS</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0d1f1f]/50 border border-primary/10 space-y-4">
                    <p className="text-[8px] font-black text-primary uppercase tracking-widest">BAND QILISH VAQTI</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-[7px] font-bold text-white/40 uppercase tracking-widest">BOSHLANISH:</Label>
                        <Input 
                          type="time" 
                          value={editTimes.start}
                          onChange={(e) => setEditTimes({...editTimes, start: e.target.value})}
                          className="h-9 bg-[#051111] border-white/5 text-[9px] font-black text-primary rounded-lg focus:border-primary/50"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-[7px] font-bold text-white/40 uppercase tracking-widest">TUGASH:</Label>
                        <Input 
                          type="time" 
                          value={editTimes.end}
                          onChange={(e) => setEditTimes({...editTimes, end: e.target.value})}
                          className="h-9 bg-[#051111] border-white/5 text-[9px] font-black text-primary rounded-lg focus:border-primary/50"
                        />
                      </div>
                    </div>
                    <Button onClick={handleUpdateBookingTimes} className="w-full h-9 text-[8px] bg-primary/10 hover:bg-primary text-primary hover:text-black border border-primary/20 font-black uppercase tracking-widest rounded-lg">
                      VAQTNI SAQLASH
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 h-16">
                    <Button 
                      onClick={() => selectedSession && handleStartSession(selectedSession.id)}
                      disabled={selectedSession?.status === 'active'}
                      className={cn(
                        "h-full flex flex-col items-center justify-center gap-1.5 rounded-xl font-black uppercase tracking-widest transition-all",
                        selectedSession?.status === 'active' 
                          ? "bg-white/5 text-white/20 border border-white/5" 
                          : "bg-primary text-black shadow-[0_5px_15px_rgba(0,255,255,0.2)] hover:bg-primary/90"
                      )}
                    >
                      <PlayCircle className="h-4 w-4" />
                      <span className="text-[8px]">YOQISH</span>
                    </Button>
                    <Button 
                      onClick={() => selectedSession && handleStopSession(selectedSession.id)}
                      disabled={selectedSession?.status !== 'active'}
                      className="h-full bg-white/5 hover:bg-destructive hover:text-white border border-white/10 text-white/60 font-black uppercase tracking-widest rounded-xl flex flex-col items-center justify-center gap-1.5 disabled:opacity-30"
                    >
                      <StopCircle className="h-4 w-4" />
                      <span className="text-[8px]">YOPISH</span>
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      onClick={() => selectedSession && handleCloseWithDebt(selectedSession.id)}
                      disabled={selectedSession?.status !== 'active'}
                      variant="outline" 
                      className="h-9 border-white/10 text-[7px] font-black text-white/50 uppercase tracking-widest hover:bg-destructive hover:text-white rounded-lg flex items-center gap-2 disabled:opacity-30"
                    >
                       <Banknote className="h-3.5 w-3.5" /> QARZGA
                    </Button>
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="h-9 border-white/10 text-[7px] font-black text-primary uppercase tracking-widest hover:bg-primary/10 rounded-lg flex items-center gap-2">
                           <Coins className="h-3.5 w-3.5" /> {paymentType}
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="bg-[#0a1a1a] border-white/10 text-white min-w-[120px] rounded-lg p-1 shadow-2xl">
                        <DropdownMenuItem onClick={() => setPaymentType('Naqd')} className="flex items-center justify-between font-black uppercase tracking-widest text-[8px] focus:bg-primary/10 focus:text-primary py-2 cursor-pointer">
                          NAQD {paymentType === 'Naqd' && <Check className="h-3 w-3" />}
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setPaymentType('Karta')} className="flex items-center justify-between font-black uppercase tracking-widest text-[8px] focus:bg-primary/10 focus:text-primary py-2 cursor-pointer">
                          KARTA {paymentType === 'Karta' && <Check className="h-3 w-3" />}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </div>
            </div>

            <footer className="p-3 bg-[#051111] border-t border-white/5 flex items-center justify-center gap-2">
               <ShieldCheck className="h-3 w-3 text-white/10" />
               <span className="text-[7px] font-black text-white/10 uppercase tracking-[0.4em]">KIVO SECURE TERMINAL v2.5</span>
            </footer>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
