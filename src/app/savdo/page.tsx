'use client';

import React, { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { 
  Filter, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Download,
  Calendar as CalendarIcon,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// Dummy data based on the requested image structure
const DUMMY_SALES = [
  { id: '1', room: 'xona x', basePrice: 25000, start: '17/04 17:55', end: '17/04 20:06', serviceCost: 54167, products: 7500, total: 61667, cash: 15000, terminal: 30000, click: 15000, payme: 0, debt: 0, paid: 60000 },
  { id: '2', room: 'n', basePrice: 30000, start: '17/04 17:56', end: '17/04 19:00', serviceCost: 33000, products: 0, total: 33000, cash: 33000, terminal: 0, click: 0, payme: 0, debt: 0, paid: 33000 },
  { id: '3', room: 'Сабой', basePrice: 0, start: '17/04 17:56', end: '-', serviceCost: 0, products: 7500, total: 7500, cash: 7500, terminal: 0, click: 0, payme: 0, debt: 0, paid: 7500 },
  { id: '4', room: 'Xona1', basePrice: 35000, start: '03/04 18:10', end: '03/04 18:17', serviceCost: 4083, products: 7500, total: 11583, cash: 11000, terminal: 0, click: 0, payme: 0, debt: 0, paid: 11000 },
  { id: '5', room: 'Сабой', basePrice: 0, start: '03/04 18:12', end: '-', serviceCost: 0, products: 12500, total: 12500, cash: 0, terminal: 0, click: 0, payme: 0, debt: 12500, paid: 0 },
  { id: '6', room: 'Xona1', basePrice: 35000, start: '07/03 10:25', end: '07/03 10:29', serviceCost: 2333, products: 7500, total: 9833, cash: 0, terminal: 0, click: 0, payme: 9833, debt: 0, paid: 9833 },
  { id: '7', room: 'Сабой', basePrice: 0, start: '04/03 12:38', end: '-', serviceCost: 0, products: 7500, total: 7500, cash: 0, terminal: 0, click: 0, payme: 0, debt: 0, paid: 7500 },
  { id: '8', room: 'Xona1', basePrice: 35000, start: '21/02 15:05', end: '21/02 15:05', serviceCost: 0, products: 7500, total: 7500, cash: 7500, terminal: 0, click: 0, payme: 0, debt: 0, paid: 7500 },
];

export default function SavdoPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const formatCurrency = (val: number) => {
    return val > 0 ? val.toLocaleString() : '0';
  };

  return (
    <DashboardLayout>
      <div className="animate-in fade-in duration-500 space-y-4">
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#0a1a1a]/40 p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-black text-white uppercase tracking-tight">Savdo ({DUMMY_SALES.length})</h2>
            <div className="h-4 w-px bg-white/10 mx-1" />
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-primary/40" />
              <Input 
                placeholder="Qidirish..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-9 pl-9 bg-[#051111] border-white/5 text-[11px] font-bold text-white rounded-xl focus:border-primary/40 transition-all"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" className="h-9 border-white/10 bg-white/5 text-[10px] font-black uppercase tracking-widest text-primary/70 hover:text-primary hover:bg-primary/5 rounded-xl">
              <Download className="mr-2 h-3.5 w-3.5" /> Eksport
            </Button>
            <Button className="h-9 bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-black rounded-xl px-4 transition-all">
              <Filter className="mr-2 h-3.5 w-3.5" /> Filtrlash
            </Button>
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-[#0a1a1a]/60 border border-white/5 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md">
          <div className="overflow-x-auto custom-scrollbar">
            <Table>
              <TableHeader className="bg-[#0d1f1f]/50">
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10 px-4">Xona nomi</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10">Xizmat narxi</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10">Boshlanish vaqti</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10">Tugash vaqti</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10">Xizmat narxi</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10">Maxsulot qiymati</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10">Umumiy miqdor</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10">Naqd</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10 text-center">Terminal</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10 text-center">Click</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10 text-center">Payme</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10 text-center">Qarz</TableHead>
                  <TableHead className="text-[9px] font-black text-primary/60 uppercase tracking-widest h-10 text-right pr-4">To'langan miqdor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {DUMMY_SALES.map((row) => (
                  <TableRow key={row.id} className="border-white/5 hover:bg-white/5 transition-colors group">
                    <TableCell className="text-[11px] font-bold text-white py-3 px-4 uppercase tracking-tight">{row.room}</TableCell>
                    <TableCell className="text-[11px] font-medium text-white/60">{formatCurrency(row.basePrice)}</TableCell>
                    <TableCell className="text-[10px] font-medium text-white/40">{row.start}</TableCell>
                    <TableCell className="text-[10px] font-medium text-white/40">{row.end}</TableCell>
                    <TableCell className="text-[11px] font-bold text-white/80">{formatCurrency(row.serviceCost)}</TableCell>
                    <TableCell className="text-[11px] font-bold text-white/80">{formatCurrency(row.products)}</TableCell>
                    <TableCell className="text-[11px] font-black text-primary">{formatCurrency(row.total)}</TableCell>
                    <TableCell className="text-[11px] font-medium text-white/60">{formatCurrency(row.cash)}</TableCell>
                    <TableCell className="text-[11px] font-medium text-white/40 text-center">{formatCurrency(row.terminal)}</TableCell>
                    <TableCell className="text-[11px] font-medium text-white/40 text-center">{formatCurrency(row.click)}</TableCell>
                    <TableCell className="text-[11px] font-medium text-white/40 text-center">{formatCurrency(row.payme)}</TableCell>
                    <TableCell className="text-[11px] font-bold text-destructive/80 text-center">{formatCurrency(row.debt)}</TableCell>
                    <TableCell className="text-[11px] font-black text-white text-right pr-4">{formatCurrency(row.paid)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Table Footer Summary */}
          <div className="bg-[#051111] p-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-6">
              <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Sahifadagi punktlar 1/1</span>
              <div className="flex items-center gap-2">
                 <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                 <span className="text-sm font-black text-primary uppercase tracking-tight">111 500 UZS</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Ko'rsatish:</span>
                <select className="bg-transparent text-[10px] font-black text-white border-none outline-none cursor-pointer">
                  <option className="bg-[#0a1a1a]">10</option>
                  <option className="bg-[#0a1a1a]">25</option>
                  <option className="bg-[#0a1a1a]">50</option>
                </select>
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">sahifadan</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-primary hover:bg-white/5 rounded-lg">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-white/40 hover:text-primary hover:bg-white/5 rounded-lg">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Info Helper */}
        <div className="flex items-center justify-center gap-3 opacity-20">
          <CalendarIcon className="h-3 w-3 text-primary" />
          <span className="text-[8px] font-black text-white uppercase tracking-[0.5em]">Kivo Sales Ledger Protocol Active</span>
        </div>
      </div>
    </DashboardLayout>
  );
}
