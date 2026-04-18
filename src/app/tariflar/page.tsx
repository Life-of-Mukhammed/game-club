'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useDashboard } from '@/context/dashboard-context';
import { Plus, CreditCard, Calendar as CalendarIcon, Zap, Check, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function TariflarPage() {
  const { tariffs, setTariffs, services, isCheckingAuth } = useDashboard();
  const { toast } = useToast();
  const [isTariffModalOpen, setIsTariffModalOpen] = useState(false);
  const [newTariff, setNewTariff] = useState({
    name: '',
    price: '',
    selectedRoomIds: [] as string[]
  });

  if (isCheckingAuth) return null;

  const handleAddTariff = () => {
    if (!newTariff.name || !newTariff.price || newTariff.selectedRoomIds.length === 0) return;
    const selectedRooms = services.filter(s => newTariff.selectedRoomIds.includes(s.id));
    const roomNums = selectedRooms.map(r => r.roomNumber);
    const allServices = selectedRooms.flatMap(r => r.items);
    const createdTariff = {
      id: Math.random().toString(36).substr(2, 9),
      name: newTariff.name,
      hourlyPrice: Number(newTariff.price),
      roomNumbers: Array.from(new Set(roomNums)),
      services: allServices,
      startTime: "--:--",
      endTime: "--:--",
      status: 'pending' as const
    };
    setTariffs([...tariffs, createdTariff]);
    setNewTariff({ name: '', price: '', selectedRoomIds: [] });
    setIsTariffModalOpen(false);
    toast({ title: "Tarif yaratildi!", description: "Kassa bo'limida yangi seans paydo bo'ldi." });
  };

  return (
    <DashboardLayout>
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-xl font-black text-white uppercase tracking-tight">TARIFLAR</h2>
          <p className="text-[10px] text-[#667070] font-medium uppercase tracking-[0.3em]">Narx paketlari va vaqt seanslari</p>
        </div>

        {tariffs.length === 0 ? (
          <div className="relative rounded-[32px] border border-dashed border-primary/10 min-h-[400px] flex flex-col items-center justify-center text-center bg-[#061414]/20 backdrop-blur-sm">
            <div className="space-y-6 flex flex-col items-center">
              <div className="h-20 w-20 rounded-full border border-primary/10 bg-primary/5 flex items-center justify-center shadow-[0_0_40px_rgba(0,255,255,0.03)]">
                <CreditCard className="h-8 w-8 text-primary opacity-20" />
              </div>
              <div className="space-y-1.5 mb-2">
                <h3 className="text-base font-black text-white uppercase tracking-tight">TARIFLAR RO'YXATI BO'SH</h3>
                <p className="text-[10px] text-[#444f4f] font-medium max-w-[200px] mx-auto leading-relaxed uppercase tracking-[0.2em]">
                  O'yin xonalari uchun maxsus narx paketlarini yarating.
                </p>
              </div>
              <Button 
                onClick={() => setIsTariffModalOpen(true)}
                className="h-12 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-xl shadow-[0_10px_30px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all flex items-center gap-3 px-8 text-xs"
              >
                <PlusCircle className="h-4.5 w-4.5" /> YANGI TARIF YARATISH
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {tariffs.map((t) => (
                <div key={t.id} className="bg-[#0a1515]/60 border border-white/5 p-5 rounded-2xl space-y-4 hover:border-primary/30 transition-all shadow-xl backdrop-blur-md group">
                  <div className="space-y-1">
                    <h4 className="text-sm font-black text-white uppercase tracking-tight">{t.name}</h4>
                    <p className="text-primary font-black text-xs tracking-tight">{t.hourlyPrice.toLocaleString()} UZS / SOAT</p>
                  </div>
                  <div className="space-y-2.5">
                    <p className="text-[8px] font-black text-[#444f4f] uppercase tracking-widest">XIZMATLAR:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {t.services.map((svc, i) => (
                        <Badge key={i} variant="outline" className="border-primary/20 text-primary text-[8px] font-black uppercase tracking-tight px-2 py-0.5 rounded-md">
                          {svc}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                    <CalendarIcon className="h-3.5 w-3.5 text-primary/40" />
                    <span className="text-[9px] font-black text-white/50 uppercase tracking-widest">XONALAR: {t.roomNumbers.join(', ')}</span>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setIsTariffModalOpen(true)}
              className="fixed bottom-10 right-10 h-14 w-14 bg-primary text-black rounded-2xl shadow-[0_15px_40px_rgba(0,255,255,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30 group"
            >
              <Plus className="h-7 w-7 transition-transform group-hover:rotate-90" />
            </button>
          </>
        )}

        <Dialog open={isTariffModalOpen} onOpenChange={setIsTariffModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/10 text-white max-w-sm rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-base font-black uppercase tracking-tight">YANGI TARIF</DialogTitle>
              <DialogDescription className="text-[9px] text-muted-foreground/60 font-medium uppercase tracking-[0.2em]">Narx paketlari asosida yarating.</DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-6">
              <div className="space-y-2">
                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">Tarif Nomi</Label>
                <Input 
                  placeholder="M: VIP Seans" 
                  value={newTariff.name}
                  onChange={(e) => setNewTariff({...newTariff, name: e.target.value})}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">SOATLIK Narxi (UZS)</Label>
                <Input 
                  type="number"
                  placeholder="M: 50000" 
                  value={newTariff.price}
                  onChange={(e) => setNewTariff({...newTariff, price: e.target.value})}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60">Xizmatlarni Tanlang</Label>
                <div className="grid grid-cols-1 gap-2.5 max-h-[180px] overflow-y-auto pr-1.5 custom-scrollbar">
                  {services.length === 0 ? (
                    <div className="py-6 text-center border border-white/5 rounded-xl bg-white/5">
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Xizmatlar yo'q</p>
                    </div>
                  ) : (
                    services.map((room) => (
                      <div 
                        key={room.id} 
                        onClick={() => {
                          const isSelected = newTariff.selectedRoomIds.includes(room.id);
                          setNewTariff({...newTariff, selectedRoomIds: isSelected 
                            ? newTariff.selectedRoomIds.filter(id => id !== room.id)
                            : [...newTariff.selectedRoomIds, room.id]
                          });
                        }}
                        className={cn(
                          "flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer group relative overflow-hidden",
                          newTariff.selectedRoomIds.includes(room.id)
                            ? "bg-primary/10 border-primary/50" 
                            : "bg-[#051111] border-white/5 hover:border-primary/20"
                        )}
                      >
                        <div className="flex items-center gap-3 z-10">
                          <div className={cn(
                            "h-7 w-7 flex items-center justify-center rounded-lg border transition-colors",
                            newTariff.selectedRoomIds.includes(room.id) ? "bg-primary/20 border-primary/30" : "bg-white/5 border-white/10"
                          )}>
                             <Zap className={cn("h-3.5 w-3.5", newTariff.selectedRoomIds.includes(room.id) ? "text-primary" : "text-muted-foreground/30")} />
                          </div>
                          <div className="flex flex-col">
                            <span className={cn("text-[11px] font-black uppercase tracking-tight", newTariff.selectedRoomIds.includes(room.id) ? "text-primary" : "text-white/80")}>
                              {room.items.join(', ')}
                            </span>
                            <span className="text-[8px] font-black text-muted-foreground/30 uppercase tracking-widest">
                              XONA {room.roomNumber}
                            </span>
                          </div>
                        </div>
                        {newTariff.selectedRoomIds.includes(room.id) && (
                          <div className="h-5 w-5 rounded-full bg-primary flex items-center justify-center shadow-[0_0_10px_#00ffff] z-10">
                             <Check className="h-3 w-3 text-black font-black" />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddTariff} className="w-full h-12 bg-primary text-black font-black uppercase tracking-[0.3em] rounded-xl shadow-[0_10px_30px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all active:scale-[0.98] text-xs">
                TASDIQLASH
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
