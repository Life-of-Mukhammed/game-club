'use client';

import React, { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { useDashboard, WarehouseCompany, Product } from '@/context/dashboard-context';
import { 
  Plus, 
  Package, 
  Building2, 
  ArrowLeft, 
  Trash2, 
  Search, 
  ChevronRight, 
  Tag, 
  Scale, 
  DollarSign, 
  Barcode,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter 
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function OmborPage() {
  const { companies, setCompanies, isCheckingAuth } = useDashboard();
  const { toast } = useToast();
  
  // States
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  
  // Form States
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newProduct, setNewProduct] = useState({
    name: '',
    barcode: '',
    quantity: '',
    unit: 'shtuk' as 'kg' | 'litr' | 'shtuk',
    purchasePrice: '',
    sellingPrice: ''
  });

  // Foyda foizini hisoblash
  const profitMargin = useMemo(() => {
    const p = parseFloat(newProduct.purchasePrice);
    const s = parseFloat(newProduct.sellingPrice);
    if (p > 0 && s > 0) {
      const margin = ((s - p) / p) * 100;
      return margin.toFixed(1);
    }
    return null;
  }, [newProduct.purchasePrice, newProduct.sellingPrice]);

  if (isCheckingAuth) return null;

  const selectedCompany = companies.find(c => c.id === selectedCompanyId);

  const handleCreateCompany = () => {
    if (!newCompanyName.trim()) return;
    
    const newCompany: WarehouseCompany = {
      id: Math.random().toString(36).substr(2, 9),
      name: newCompanyName,
      products: []
    };
    
    setCompanies([...companies, newCompany]);
    setNewCompanyName('');
    setIsCompanyModalOpen(false);
    setSelectedCompanyId(newCompany.id); // Avtomatik ichiga kirish
    
    toast({
      title: "Muvaffaqiyatli!",
      description: "Ishlab chiqaruvchi kompaniya yaratildi.",
    });
  };

  const handleCreateProduct = () => {
    if (!selectedCompanyId) return;
    if (!newProduct.name || !newProduct.quantity || !newProduct.purchasePrice || !newProduct.sellingPrice) {
      toast({
        variant: "destructive",
        title: "Xatolik",
        description: "Barcha majburiy maydonlarni to'ldiring.",
      });
      return;
    }

    const product: Product = {
      id: Math.random().toString(36).substr(2, 9),
      name: newProduct.name,
      barcode: newProduct.barcode || '---',
      quantity: Number(newProduct.quantity),
      unit: newProduct.unit,
      purchasePrice: Number(newProduct.purchasePrice),
      sellingPrice: Number(newProduct.sellingPrice)
    };

    setCompanies(prev => prev.map(c => 
      c.id === selectedCompanyId 
        ? { ...c, products: [...c.products, product] } 
        : c
    ));

    setNewProduct({
      name: '',
      barcode: '',
      quantity: '',
      unit: 'shtuk',
      purchasePrice: '',
      sellingPrice: ''
    });
    setIsProductModalOpen(false);

    toast({
      title: "Mahsulot qo'shildi!",
      description: `${product.name} muvaffaqiyatli saqlandi.`,
    });
  };

  const deleteCompany = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompanies(prev => prev.filter(c => c.id !== id));
    toast({ title: "O'chirildi", description: "Kompaniya va uning mahsulotlari o'chirildi." });
  };

  // 1. Initial Empty View or Companies List
  if (!selectedCompanyId) {
    return (
      <DashboardLayout>
        <div className="animate-in fade-in duration-500 space-y-6">
          {companies.length === 0 ? (
            <div className="min-h-[70vh] flex flex-col items-center justify-center">
              <button 
                onClick={() => setIsCompanyModalOpen(true)}
                className="group relative flex flex-col items-center gap-6"
              >
                <div className="h-32 w-32 rounded-[40px] bg-primary/5 border-2 border-dashed border-primary/20 flex items-center justify-center transition-all group-hover:scale-110 group-hover:border-primary/40 group-hover:bg-primary/10 group-active:scale-95 shadow-[0_0_50px_rgba(0,255,255,0.05)]">
                  <Plus className="h-14 w-14 text-primary group-hover:rotate-90 transition-transform duration-500" />
                </div>
                <div className="text-center space-y-2">
                  <h2 className="text-xl font-black text-white uppercase tracking-widest">OMBORXONA BO'SH</h2>
                  <p className="text-[10px] font-black text-primary/40 uppercase tracking-[0.3em]">Ishlab chiqaruvchi qo'shish uchun bosing</p>
                </div>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-[#0a1a1a]/40 p-4 rounded-2xl border border-white/5 backdrop-blur-md">
                 <h2 className="text-sm font-black text-white uppercase tracking-widest">ISHLAB CHIQARUVCHILAR ({companies.length})</h2>
                 <Button onClick={() => setIsCompanyModalOpen(true)} className="h-10 bg-primary/10 border border-primary/20 text-primary hover:bg-primary hover:text-black font-black uppercase tracking-widest text-[10px] rounded-xl px-6 transition-all">
                   <Plus className="mr-2 h-4 w-4" /> YANGI QO'SHISH
                 </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {companies.map((company) => (
                  <div 
                    key={company.id}
                    onClick={() => setSelectedCompanyId(company.id)}
                    className="bg-[#0a1f1f]/60 border border-white/5 rounded-[24px] p-6 space-y-5 hover:border-primary/40 transition-all cursor-pointer group relative overflow-hidden shadow-xl"
                  >
                    <div className="flex items-start justify-between">
                       <div className="h-12 w-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Building2 className="h-6 w-6 text-primary" />
                       </div>
                       <button onClick={(e) => deleteCompany(company.id, e)} className="h-8 w-8 flex items-center justify-center rounded-lg hover:bg-destructive/10 text-destructive/20 hover:text-destructive transition-all">
                         <Trash2 className="h-4 w-4" />
                       </button>
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-white uppercase tracking-tight truncate">{company.name}</h3>
                      <p className="text-[9px] font-black text-primary/40 uppercase tracking-widest mt-1">
                        {company.products.length} turdagi mahsulotlar
                      </p>
                    </div>
                    <div className="flex items-center justify-end">
                       <ChevronRight className="h-5 w-5 text-white/10 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal: Ishlab chiqaruvchi nomi */}
        <Dialog open={isCompanyModalOpen} onOpenChange={setIsCompanyModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/10 text-white max-w-sm rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-base font-black uppercase tracking-tight">YANGI KOMPANIYA</DialogTitle>
              <DialogDescription className="text-[9px] text-muted-foreground/60 font-medium uppercase tracking-[0.2em]">Ishlab chiqaruvchi kompaniya nomini kiriting.</DialogDescription>
            </DialogHeader>
            <div className="py-6 space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Kompaniya Nomi</Label>
                <Input 
                  placeholder="M: Coca-Cola, Pepsi..." 
                  value={newCompanyName}
                  onChange={(e) => setNewCompanyName(e.target.value)}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm focus:border-primary/40"
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateCompany()}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleCreateCompany} className="w-full h-12 bg-primary text-black font-black uppercase tracking-[0.3em] rounded-xl shadow-[0_10px_30px_rgba(0,255,255,0.2)] hover:bg-primary/90 transition-all text-xs">
                CREATE & ENTER
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </DashboardLayout>
    );
  }

  // 2. Company Detail View (Mahsulotlar ro'yxati)
  return (
    <DashboardLayout>
      <div className="animate-in fade-in duration-500 space-y-6 pb-20">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a1a1a]/40 p-6 rounded-[28px] border border-white/5 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedCompanyId(null)}
              className="h-12 w-12 rounded-2xl bg-white/5 border border-white/5 hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="space-y-1">
              <h2 className="text-2xl font-black text-white uppercase tracking-tight">{selectedCompany?.name}</h2>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_#00ffff]" />
                <p className="text-[9px] font-black text-primary/60 uppercase tracking-widest">Mahsulotlar nazorati</p>
              </div>
            </div>
          </div>
          <Button onClick={() => setIsProductModalOpen(true)} className="h-12 bg-primary text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-[0_10px_30px_rgba(0,255,255,0.3)] hover:bg-primary/90 px-8">
            <Plus className="mr-2 h-5 w-5" /> MAHSULOT YARATISH
          </Button>
        </header>

        {selectedCompany?.products.length === 0 ? (
          <div className="h-[400px] border border-dashed border-white/5 rounded-[32px] bg-[#061414]/20 flex flex-col items-center justify-center text-center space-y-4">
             <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                <Package className="h-8 w-8 text-white/10" />
             </div>
             <div className="space-y-1">
                <p className="text-xs font-black text-white/40 uppercase tracking-widest">HOZIRCHA MAHSULOTLAR YO'Q</p>
                <p className="text-[9px] text-[#444f4f] font-medium uppercase tracking-[0.2em]">Yangi mahsulot qo'shish uchun yuqoridagi tugmani bosing.</p>
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {selectedCompany?.products.map((product) => (
              <div key={product.id} className="bg-[#0a1f1f]/60 border border-white/5 rounded-[24px] p-6 space-y-5 hover:border-primary/30 transition-all group relative overflow-hidden shadow-xl">
                <div className="flex justify-between items-start">
                   <div className="space-y-1">
                      <h4 className="text-base font-black text-white uppercase tracking-tight">{product.name}</h4>
                      <div className="flex items-center gap-1.5 text-primary/60">
                         <Barcode className="h-3 w-3" />
                         <span className="text-[10px] font-bold font-mono uppercase">{product.barcode}</span>
                      </div>
                   </div>
                   <Badge className="bg-primary/10 text-primary border-primary/20 text-[9px] font-black uppercase px-2.5 py-1 rounded-lg">
                      {product.quantity} {product.unit}
                   </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
                   <div className="space-y-1">
                      <p className="text-[8px] font-black text-white/20 uppercase tracking-widest">OLISH NARXI</p>
                      <p className="text-xs font-black text-white/80">{product.purchasePrice.toLocaleString()} <span className="text-[8px] opacity-40">UZS</span></p>
                   </div>
                   <div className="space-y-1 text-right">
                      <p className="text-[8px] font-black text-primary/40 uppercase tracking-widest">SOTISH NARXI</p>
                      <p className="text-xs font-black text-primary">{product.sellingPrice.toLocaleString()} <span className="text-[8px] opacity-40">UZS</span></p>
                   </div>
                </div>

                <button 
                  onClick={() => {
                    setCompanies(prev => prev.map(c => 
                      c.id === selectedCompanyId 
                        ? { ...c, products: c.products.filter(p => p.id !== product.id) } 
                        : c
                    ));
                    toast({ title: "O'chirildi", description: "Mahsulot ro'yxatdan olib tashlandi." });
                  }}
                  className="absolute bottom-4 right-4 h-8 w-8 rounded-lg bg-destructive/5 border border-destructive/10 flex items-center justify-center text-destructive/40 hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
                >
                   <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Modal: Mahsulot yaratish */}
        <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
          <DialogContent className="bg-[#0a1f1f] border-white/10 text-white max-w-md rounded-[32px] p-8 shadow-2xl backdrop-blur-xl overflow-y-auto max-h-[90vh] custom-sidebar">
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                <Package className="h-6 w-6 text-primary" /> YANGI MAHSULOT
              </DialogTitle>
              <DialogDescription className="text-[10px] text-muted-foreground/60 font-medium uppercase tracking-[0.2em]">Barcha tafsilotlarni to'ldiring.</DialogDescription>
            </DialogHeader>

            <div className="py-6 space-y-5">
              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                  <Tag className="h-3 w-3" /> Mahsulot Nomi
                </Label>
                <Input 
                  placeholder="M: Coca-Cola 0.5L" 
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm focus:border-primary/40"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                  <Barcode className="h-3 w-3" /> Shtrix Kod (Ixtiyoriy)
                </Label>
                <Input 
                  placeholder="M: 478000..." 
                  value={newProduct.barcode}
                  onChange={(e) => setNewProduct({...newProduct, barcode: e.target.value})}
                  className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm focus:border-primary/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                    <Scale className="h-3 w-3" /> Soni
                  </Label>
                  <Input 
                    type="number"
                    placeholder="0" 
                    value={newProduct.quantity}
                    onChange={(e) => setNewProduct({...newProduct, quantity: e.target.value})}
                    className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm focus:border-primary/40"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Birligi</Label>
                  <Select 
                    value={newProduct.unit} 
                    onValueChange={(v: any) => setNewProduct({...newProduct, unit: v})}
                  >
                    <SelectTrigger className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm focus:border-primary/40">
                      <SelectValue placeholder="Tanlang" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0a1a1a] border-white/10 text-white rounded-xl">
                      <SelectItem value="kg" className="text-[10px] font-black uppercase">KG</SelectItem>
                      <SelectItem value="litr" className="text-[10px] font-black uppercase">LITR</SelectItem>
                      <SelectItem value="shtuk" className="text-[10px] font-black uppercase">SHTUK</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 relative">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                    <DollarSign className="h-3 w-3" /> Olish Narxi
                  </Label>
                  <Input 
                    type="number"
                    placeholder="0" 
                    value={newProduct.purchasePrice}
                    onChange={(e) => setNewProduct({...newProduct, purchasePrice: e.target.value})}
                    className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm focus:border-primary/40"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-primary/60 flex items-center gap-2">
                    <DollarSign className="h-3 w-3" /> Sotish Narxi
                  </Label>
                  <Input 
                    type="number"
                    placeholder="0" 
                    value={newProduct.sellingPrice}
                    onChange={(e) => setNewProduct({...newProduct, sellingPrice: e.target.value})}
                    className="h-12 bg-[#051111] border-white/5 rounded-xl font-bold px-4 text-sm focus:border-primary/40"
                  />
                </div>
                
                {/* Foyda foizi indikatori */}
                {profitMargin && (
                  <div className="absolute -bottom-6 right-0 flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1">
                    <TrendingUp className="h-3 w-3 text-primary" />
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">FOYDA: {profitMargin}%</span>
                  </div>
                )}
              </div>
            </div>

            <DialogFooter className="pt-8">
              <Button onClick={handleCreateProduct} className="w-full h-14 bg-primary text-black font-black uppercase tracking-[0.3em] rounded-2xl shadow-[0_12px_40px_rgba(0,255,255,0.4)] hover:bg-primary/90 transition-all active:scale-95 flex items-center gap-3">
                 SAQLASH <ChevronRight className="h-5 w-5" />
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
