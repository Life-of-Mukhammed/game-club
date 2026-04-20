'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Product {
  id: string;
  name: string;
  barcode: string;
  quantity: number;
  unit: 'kg' | 'litr' | 'shtuk';
  purchasePrice: number;
  sellingPrice: number;
}

export interface WarehouseCompany {
  id: string;
  name: string;
  products: Product[];
}

export interface ServiceRoom {
  id: string;
  roomNumber: string;
  items: string[];
}

export interface Tariff {
  id: string;
  name: string;
  hourlyPrice: number;
  roomNumbers: string[];
  services: string[];
  startTime: string;
  endTime: string;
  actualStartTimestamp?: number;
  status: 'pending' | 'active' | 'finished';
}

export interface SaleRecord {
  id: string;
  room: string;
  basePrice: number;
  start: string;
  end: string;
  serviceCost: number;
  products: number;
  total: number;
  cash: number;
  terminal: number;
  click: number;
  payme: number;
  debt: number;
  paid: number;
  timestamp: number;
}

interface DashboardContextType {
  services: ServiceRoom[];
  setServices: React.Dispatch<React.SetStateAction<ServiceRoom[]>>;
  tariffs: Tariff[];
  setTariffs: React.Dispatch<React.SetStateAction<Tariff[]>>;
  sales: SaleRecord[];
  addSale: (sale: SaleRecord) => void;
  companies: WarehouseCompany[];
  setCompanies: React.Dispatch<React.SetStateAction<WarehouseCompany[]>>;
  isCheckingAuth: boolean;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [services, setServices] = useState<ServiceRoom[]>([]);
  const [tariffs, setTariffs] = useState<Tariff[]>([]);
  const [sales, setSales] = useState<SaleRecord[]>([]);
  const [companies, setCompanies] = useState<WarehouseCompany[]>([]);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    setIsCheckingAuth(false);
  }, []);

  const addSale = (sale: SaleRecord) => {
    setSales(prev => [sale, ...prev]);
  };

  return (
    <DashboardContext.Provider value={{ 
      services, setServices, 
      tariffs, setTariffs, 
      sales, addSale, 
      companies, setCompanies,
      isCheckingAuth 
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
