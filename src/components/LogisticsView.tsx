/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Delivery, FuelStock, User, TransitType, DeliveryStatus } from '../types';
import { 
  Truck, 
  Ship, 
  ChevronRight, 
  Plus, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  Search, 
  Compass, 
  Package, 
  TrendingUp, 
  Settings,
  BatteryCharging,
  Flame,
  Droplet,
  Play,
  Pause,
  RotateCcw,
  Cloud,
  Layers,
  MapPin,
  Map as MapIcon
} from 'lucide-react';

interface LogisticsViewProps {
  deliveries: Delivery[];
  fuelStocks: FuelStock[];
  currentUser: User;
  onDispatchDelivery: (newDelivery: Omit<Delivery, 'id' | 'progress'>) => void;
  onUpdateStocks: (updatedStocks: FuelStock[]) => void;
}

export default function LogisticsView({
  deliveries,
  fuelStocks,
  currentUser,
  onDispatchDelivery,
  onUpdateStocks
}: LogisticsViewProps) {
  
  const [isDispatching, setIsDispatching] = useState(false);
  const [filterType, setFilterType] = useState<string>('All');

  // Selected Delivery state for active tracking on map
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<string>(
    deliveries.length > 0 ? deliveries[0].id : ''
  );

  // Map settings state
  const [mapTheme, setMapTheme] = useState<'dark' | 'satellite' | 'terrain'>('dark');
  const [showTraffic, setShowTraffic] = useState(false);
  const [showWeather, setShowWeather] = useState(false);
  const [isSimulating, setIsSimulating] = useState(true); // Active by default!

  // Simulated live coordinate drift / speed changes
  const [simulatedDeliveries, setSimulatedDeliveries] = useState<Delivery[]>(deliveries);

  // Update simulation when deliveries prop changes
  useEffect(() => {
    setSimulatedDeliveries(deliveries);
    if (deliveries.length > 0 && !selectedDeliveryId) {
      setSelectedDeliveryId(deliveries[0].id);
    }
  }, [deliveries]);

  // Live simulation loop for GPS tracking movement
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setSimulatedDeliveries(prev => 
        prev.map(del => {
          if (del.status === 'In Transit' || del.status === 'Delayed') {
            const nextProgress = del.progress >= 100 ? 0 : del.progress + 1;
            return {
              ...del,
              progress: nextProgress,
            };
          }
          return del;
        })
      );
    }, 1500); // Progress updates smoothly every 1.5 seconds

    return () => clearInterval(interval);
  }, [isSimulating]);

  // Coordinate nodes for key locations
  const MAP_NODES: Record<string, { name: string; x: number; y: number; lat: string; lng: string }> = {
    'Sines': { name: 'Sines (Hub Central)', x: 100, y: 220, lat: "37.9558º N", lng: "8.8726º W" },
    'Aeroporto Humberto Delgado - Lisboa': { name: 'Lisboa (Aeroporto Jet A-1)', x: 95, y: 170, lat: "38.7756º N", lng: "9.1354º W" },
    'Central de Ciclo Combinado de Tapada': { name: 'Tapada (Ciclo Combinado)', x: 120, y: 80, lat: "41.1512º N", lng: "8.6254º W" },
    'Depósito de Distribuição - Porto Coimbra': { name: 'Porto Coimbra (Depósito)', x: 125, y: 130, lat: "40.2033º N", lng: "8.4106º W" },
    'Parque Logístico Madrid - Espanha': { name: 'Madrid Eco-Diesel Hub', x: 260, y: 140, lat: "40.4167º N", lng: "3.7037º W" },
    'Terminal Marítimo de Marselha - França': { name: 'Marselha LNG Port', x: 330, y: 160, lat: "43.2951º N", lng: "5.3631º E" },
    'Roterdão - Países Baixos': { name: 'Roterdão Crude Port', x: 420, y: 30, lat: "51.9244º N", lng: "4.4777º E" },
  };

  const getDestinationNode = (destName: string) => {
    // Exact or partial match
    const key = Object.keys(MAP_NODES).find(k => 
      destName.toLowerCase().includes(k.toLowerCase()) || 
      k.toLowerCase().includes(destName.toLowerCase())
    );
    if (key) return MAP_NODES[key];

    // Fallback pseudo-random stable node based on string hash
    let hash = 0;
    for (let i = 0; i < destName.length; i++) {
      hash = destName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const seedX = 150 + Math.abs((hash % 240));
    const seedY = 50 + Math.abs(((hash >> 3) % 150));
    return {
      name: destName,
      x: seedX,
      y: seedY,
      lat: `${(35 + (seedY / 12)).toFixed(4)}º N`,
      lng: `${(10 - (seedX / 18)).toFixed(4)}º W`
    };
  };

  const selectedDelivery = simulatedDeliveries.find(d => d.id === selectedDeliveryId) || simulatedDeliveries[0];

  // Form states for dispatching delivery
  const [dest, setDest] = useState('');
  const [transitType, setTransitType] = useState<TransitType>('Truck');
  const [carrier, setCarrier] = useState('');
  const [cargo, setCargo] = useState('Diesel Excelente Aditivado');
  const [vol, setVol] = useState(45);
  const [unit, setUnit] = useState('m³');
  const [eta, setEta] = useState('Amanhã - 14:00');

  const isAdmin = currentUser.role === 'Admin';

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dest || !carrier) return;

    onDispatchDelivery({
      destination: dest,
      carrierType: transitType,
      carrierName: carrier,
      cargoType: cargo,
      volume: Number(vol),
      unit: unit,
      eta: eta,
      status: 'Scheduled'
    });

    setDest('');
    setCarrier('');
    setIsDispatching(false);
  };

  const handleRefillStock = (stockId: string) => {
    const updated = fuelStocks.map(stock => {
      if (stock.id === stockId) {
        return {
          ...stock,
          currentLevel: Math.round(stock.capacity * 0.95) // Refill to 95%
        };
      }
      return stock;
    });
    onUpdateStocks(updated);
  };

  const getTransitIcon = (type: TransitType) => {
    switch (type) {
      case 'Tanker': return <Ship className="w-4 h-4 text-blue-400 animate-pulse" />;
      case 'Pipeline': return <Compass className="w-4 h-4 text-amber-500" />;
      default: return <Truck className="w-4 h-4 text-emerald-400" />;
    }
  };

  const getStockTypeIcon = (type: string) => {
    if (type.includes('Petróleo')) return <Droplet className="w-4 h-4 text-blue-400" />;
    if (type.includes('Gás')) return <Flame className="w-4 h-4 text-amber-400" />;
    if (type.includes('Eletricidade')) return <BatteryCharging className="w-4 h-4 text-emerald-400" />;
    return <Package className="w-4 h-4 text-slate-400" />;
  };

  const filteredDeliveries = filterType === 'All' 
    ? deliveries 
    : deliveries.filter(d => d.carrierType === filterType);

  return (
    <div className="space-y-6 font-sans">
      
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Cadeia de Fornecimento</span>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <Truck className="w-6 h-6 text-emerald-500" />
            Logística &amp; Rede de Distribuição Global
          </h2>
          <p className="text-sm text-slate-400">
            Acompanhamento de navios-tanque,pipelines de gás transfronteiriços e frotas de camiões-cisterna de combustível refinado.
          </p>
        </div>

        <button
          onClick={() => setIsDispatching(!isDispatching)}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white font-semibold text-xs py-2 px-4 rounded-xl shadow-lg active:scale-95 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Planear Novo Envio / Despacho</span>
        </button>
      </div>

      {/* Dispatch form panel */}
      {isDispatching && (
        <form onSubmit={handleDispatchSubmit} className="p-6 bg-brand-card border border-brand-border rounded-2xl shadow-xl space-y-4 animate-fadeIn">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono border-b border-brand-border/30 pb-2">
            Despachar Envio de Combustível
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Tipo de Transporte</label>
              <select 
                value={transitType} 
                onChange={(e) => {
                  const t = e.target.value as TransitType;
                  setTransitType(t);
                  if (t === 'Tanker') {
                    setUnit('bbl');
                    setVol(150000);
                  } else if (t === 'Pipeline') {
                    setUnit('m³');
                    setVol(25000);
                  } else {
                    setUnit('m³');
                    setVol(45);
                  }
                }}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
              >
                <option value="Truck">Camião Cisterna</option>
                <option value="Tanker">Navio-Tanque Marítimo</option>
                <option value="Pipeline">Gasoduto / Oleoduto</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Destino final</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Aeroporto Faro" 
                value={dest} 
                onChange={(e) => setDest(e.target.value)}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Nome da Frota/Veículo</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Cisterna Sines-71" 
                value={carrier} 
                onChange={(e) => setCarrier(e.target.value)}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Produto Transportado</label>
              <input 
                type="text" 
                required 
                value={cargo} 
                onChange={(e) => setCargo(e.target.value)}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Volume</label>
              <input 
                type="number" 
                required 
                value={vol} 
                onChange={(e) => setVol(Number(e.target.value))}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Unidade</label>
              <input 
                type="text" 
                required 
                value={unit} 
                onChange={(e) => setUnit(e.target.value)}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none animate-fadeIn"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Previsão Entrega (ETA)</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Amanhã 16h" 
                value={eta} 
                onChange={(e) => setEta(e.target.value)}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button 
              type="button" 
              onClick={() => setIsDispatching(false)}
              className="px-4 py-2 bg-brand-bg hover:bg-brand-sidebar border border-brand-border rounded-xl text-xs font-semibold text-slate-400 cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-lg cursor-pointer animate-pulse"
            >
              Confirmar Despacho
            </button>
          </div>
        </form>
      )}

      {/* Fuel Storage Reservoirs Overview */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2 px-1">
          <Package className="w-4 h-4 text-emerald-400 animate-bounce" />
          Estoque e Capacidade de Armazenamento de Combustíveis
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {fuelStocks.map((stock) => {
            const fillPct = Math.min(100, Math.round((stock.currentLevel / stock.capacity) * 100));
            const isLow = fillPct < 25;
            return (
              <div key={stock.id} className="bg-brand-card border border-brand-border p-4 rounded-2xl flex flex-col justify-between hover:border-brand-highlight/30 transition-all text-xs">
                
                <div className="space-y-1">
                  <div className="flex justify-between items-start gap-1">
                    <span className="font-extrabold text-slate-200 line-clamp-1">{stock.name}</span>
                    <span className="shrink-0">{getStockTypeIcon(stock.type)}</span>
                  </div>
                  <span className="text-[9px] text-slate-500 font-mono block truncate">{stock.location}</span>
                </div>

                {/* Vertical storage cylinder simulation */}
                <div className="my-5 flex items-center gap-3">
                  <div className="w-8 h-20 bg-brand-bg border border-brand-border rounded-lg overflow-hidden relative flex flex-col justify-end">
                    <div 
                      className={`w-full rounded-b transition-all duration-1000 ${
                        isLow 
                          ? 'bg-rose-500' 
                          : fillPct > 85 
                            ? 'bg-blue-500' 
                            : 'bg-emerald-500'
                      }`} 
                      style={{ height: `${fillPct}%` }} 
                    />
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-[9px] font-bold text-white drop-shadow-md">
                      {fillPct}%
                    </span>
                  </div>

                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] text-slate-400 block font-mono">Reservas</span>
                    <span className="text-md font-black text-white block font-mono">
                      {stock.currentLevel.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-slate-500 block font-mono">
                      Cap: {stock.capacity.toLocaleString()} {stock.unit}
                    </span>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-slate-950 flex justify-between items-center">
                  <span className={`text-[9px] font-mono uppercase font-bold px-1 py-0.2 rounded ${
                    isLow ? 'bg-rose-950 text-rose-400' : 'bg-slate-950 text-slate-400'
                  }`}>
                    {isLow ? 'REFORÇAR' : 'REGULAR'}
                  </span>
                  
                  {isAdmin && (
                    <button
                      onClick={() => handleRefillStock(stock.id)}
                      className="text-[10px] text-emerald-400 font-bold hover:underline font-mono cursor-pointer"
                    >
                      Refilar Stock
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* CENTRO DE CONTROLO DE FROTA DIGITAL (GOOGLE MAPS SIMULADO) */}
      <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-xl space-y-6" id="satellite-control-center">
        
        {/* Header section with buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-border/40 pb-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Compass className="w-4.5 h-4.5 text-brand-highlight animate-spin" style={{ animationDuration: '10s' }} />
              Centro de Telemetria Satélite &amp; Frota Live (GPS)
            </h3>
            <p className="text-xs text-slate-400">
              Rastreamento em tempo real via satélite dos navios-tanque, camiões e pipelines da SmartEnergy Platform.
            </p>
          </div>

          {/* Interactive controls */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* Simulation controls */}
            <button
              type="button"
              onClick={() => setIsSimulating(!isSimulating)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                isSimulating 
                  ? 'bg-emerald-950/40 text-emerald-400 border-emerald-900/50 hover:bg-emerald-950/60' 
                  : 'bg-amber-950/40 text-amber-500 border-amber-900/50 hover:bg-amber-950/60'
              }`}
              title={isSimulating ? "Pausar atualização de GPS" : "Iniciar atualização de GPS"}
              id="btn-toggle-simulation"
            >
              {isSimulating ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span>GPS ATIVO</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-amber-500" />
                  <span>GPS PAUSADO</span>
                </>
              )}
            </button>

            {/* Reset simulator */}
            <button
              type="button"
              onClick={() => {
                setSimulatedDeliveries(deliveries);
              }}
              className="flex items-center gap-1 bg-[#1E1F24] hover:bg-brand-sidebar border border-brand-border hover:border-brand-highlight/30 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer"
              title="Resetar posições"
              id="btn-reset-simulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Sincronizar</span>
            </button>

            {/* Separator */}
            <span className="text-brand-border px-1">|</span>

            {/* Map Theme Toggle */}
            <div className="flex rounded-lg bg-brand-bg p-1 border border-brand-border text-xs font-mono" id="map-theme-toggles">
              {(['dark', 'satellite', 'terrain'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setMapTheme(t)}
                  className={`px-2.5 py-1 rounded transition-all cursor-pointer capitalize ${
                    mapTheme === t 
                      ? 'bg-brand-card text-brand-highlight border border-brand-border/80 font-bold' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {t === 'dark' ? 'Vetor' : t === 'satellite' ? 'Satelitário' : 'Terreno'}
                </button>
              ))}
            </div>

            {/* Layers Toggle */}
            <button
              type="button"
              onClick={() => setShowWeather(!showWeather)}
              className={`p-1.5 rounded-lg border transition-all cursor-pointer flex items-center justify-center ${
                showWeather 
                  ? 'bg-blue-950/30 text-blue-400 border-blue-900/50' 
                  : 'bg-brand-bg text-slate-500 border-brand-border hover:text-slate-300'
              }`}
              title="Alternar camada meteorológica (Clima)"
              id="btn-toggle-weather"
            >
              <Cloud className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setShowTraffic(!showTraffic)}
              className={`p-1.5 rounded-lg border transition-all cursor-pointer flex items-center justify-center ${
                showTraffic 
                  ? 'bg-red-950/30 text-red-400 border-red-900/50' 
                  : 'bg-brand-bg text-slate-500 border-brand-border hover:text-slate-300'
              }`}
              title="Alternar congestionamento de tráfego"
              id="btn-toggle-traffic"
            >
              <Layers className="w-4 h-4" />
            </button>

          </div>
        </div>

        {/* Map view section and Telemetry panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* MAP CANVAS PANEL */}
          <div className="lg:col-span-2 space-y-2">
            
            <div className="relative w-full h-[380px] bg-slate-950 border border-brand-border rounded-2xl overflow-hidden select-none">
              
              {/* STYLIZED GRID AND RADAR RADIALS */}
              <div className="absolute inset-0 opacity-10 pointer-events-none" 
                style={{ 
                  backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px), linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)',
                  backgroundSize: '20px 20px, 40px 40px, 40px 40px'
                }} 
              />
              
              {/* Satellite Background Simulation Layer */}
              {mapTheme === 'satellite' && (
                <div className="absolute inset-0 bg-[#070b13] overflow-hidden opacity-90 transition-all duration-500">
                  <div className="absolute top-1/4 left-1/3 w-1 h-1 bg-white rounded-full opacity-40" />
                  <div className="absolute top-2/3 left-1/2 w-1.5 h-1.5 bg-blue-300 rounded-full opacity-30 animate-pulse" />
                  <div className="absolute top-1/3 left-3/4 w-0.5 h-0.5 bg-white rounded-full opacity-50" />
                  <svg className="w-full h-full stroke-blue-900/25 fill-none opacity-40">
                    <path d="M 50 0 Q 80 80 70 120 T 120 180 T 90 260 T 130 380" strokeWidth="2" strokeDasharray="3 3" />
                    <path d="M 280 0 Q 320 100 360 140 T 450 180" strokeWidth="1" />
                  </svg>
                </div>
              )}

              {mapTheme === 'terrain' && (
                <div className="absolute inset-0 bg-[#040d0c] opacity-90 transition-all duration-500">
                  <svg className="w-full h-full stroke-emerald-950/40 fill-none">
                    <circle cx="120" cy="220" r="80" strokeWidth="1" strokeDasharray="5 5" />
                    <circle cx="120" cy="220" r="160" strokeWidth="1" strokeDasharray="5 5" />
                  </svg>
                </div>
              )}

              {/* LIVE MAP SVG */}
              <svg className="absolute inset-0 w-full h-full" id="svg-live-map">
                {/* 1. Traffic Layer representation */}
                {showTraffic && (
                  <g opacity="0.65" strokeWidth="3" strokeLinecap="round" className="animate-pulse">
                    <path d="M 100 220 L 98 190" stroke="#f43f5e" />
                    <path d="M 98 190 L 95 170" stroke="#eab308" />
                    <path d="M 150 190 L 210 160" stroke="#ef4444" strokeDasharray="3 3" />
                  </g>
                )}

                {/* 2. Pipelines Network Static Layout */}
                <g stroke="#1e293b" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.4">
                  <path d="M 100 220 L 95 170" />
                  <path d="M 100 220 L 120 80" />
                </g>

                {/* 3. Render Connecting Paths from Sines to Active Deliveries */}
                {simulatedDeliveries.map(del => {
                  const node = getDestinationNode(del.destination);
                  const isSelected = del.id === selectedDeliveryId;
                  
                  return (
                    <g key={`path-${del.id}`}>
                      {/* Base Route Path */}
                      <path 
                        d={`M 100 220 L ${node.x} ${node.y}`} 
                        stroke={isSelected ? '#3b82f6' : '#1e293b'} 
                        strokeWidth={isSelected ? '2.5' : '1.5'}
                        strokeOpacity={isSelected ? '0.85' : '0.4'}
                        fill="none"
                        strokeLinecap="round"
                        className="transition-all duration-300"
                      />
                      {/* Flowing Animated Dots when Selected */}
                      {isSelected && (
                        <path 
                          d={`M 100 220 L ${node.x} ${node.y}`} 
                          stroke={del.status === 'Delayed' ? '#f43f5e' : '#10b981'} 
                          strokeWidth="2.5"
                          strokeOpacity="0.8"
                          strokeDasharray="6 12"
                          fill="none"
                          strokeLinecap="round"
                          className="animate-[dash_20s_linear_infinite]"
                          style={{
                            animationName: 'dash',
                            animationDuration: '4s'
                          }}
                        />
                      )}
                    </g>
                  );
                })}

                {/* 4. Render STATIC MAP NODE ANCHORS */}
                {Object.entries(MAP_NODES).map(([key, node]) => {
                  const isSines = key === 'Sines';
                  const isDestinationSelected = selectedDelivery && selectedDelivery.destination === key;
                  
                  return (
                    <g key={`node-${key}`} className="cursor-pointer">
                      {isSines ? (
                        <g>
                          <circle cx={node.x} cy={node.y} r="14" fill="#10b981" fillOpacity="0.08" className="animate-ping" style={{ animationDuration: '3s' }} />
                          <circle cx={node.x} cy={node.y} r="8" fill="#10b981" fillOpacity="0.2" />
                          <circle cx={node.x} cy={node.y} r="4" fill="#10b981" stroke="#000" strokeWidth="1" />
                        </g>
                      ) : (
                        <g>
                          <circle 
                            cx={node.x} 
                            cy={node.y} 
                            r={isDestinationSelected ? '7' : '4'} 
                            fill={isDestinationSelected ? '#f59e0b' : '#334155'} 
                            stroke="#000" 
                            strokeWidth="1" 
                            className="transition-all"
                          />
                          {isDestinationSelected && (
                            <circle cx={node.x} cy={node.y} r="12" fill="none" stroke="#f59e0b" strokeWidth="1" className="animate-ping" style={{ animationDuration: '2s' }} />
                          )}
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* 5. Render WEATHER LAYER OVERLAY */}
                {showWeather && (
                  <g opacity="0.75" className="animate-pulse">
                    <path d="M 320,80 a 10,10 0 0,1 15,-5 a 15,15 0 0,1 25,5 a 10,10 0 0,1 5,10 a 5,5 0 0,1 -5,5 l -40,0 a 5,5 0 0,1 0,-15 z" fill="#475569" />
                    <path d="M 180,50 a 8,8 0 0,1 12,-4 a 12,12 0 0,1 20,4 a 8,8 0 0,1 4,8 a 4,4 0 0,1 -4,4 l -32,0 a 4,4 0 0,1 0,-12 z" fill="#475569" />
                  </g>
                )}

                {/* 6. Render VEHICLES MOVING LIVE */}
                {simulatedDeliveries.map(del => {
                  const destNode = getDestinationNode(del.destination);
                  const progressRatio = (del.progress || 0) / 100;
                  
                  const vX = 100 + (destNode.x - 100) * progressRatio;
                  const vY = 220 + (destNode.y - 220) * progressRatio;
                  
                  const isSelected = del.id === selectedDeliveryId;
                  const isDelayed = del.status === 'Delayed';
                  
                  return (
                    <g 
                      key={`vehicle-${del.id}`} 
                      className="cursor-pointer transition-all duration-300"
                      onClick={() => setSelectedDeliveryId(del.id)}
                    >
                      {isSelected && (
                        <circle 
                          cx={vX} 
                          cy={vY} 
                          r="14" 
                          fill="none" 
                          stroke={isDelayed ? '#ef4444' : '#3b82f6'} 
                          strokeWidth="1.5" 
                          className="animate-ping" 
                          style={{ animationDuration: '2.5s' }} 
                        />
                      )}
                      
                      <circle 
                        cx={vX} 
                        cy={vY} 
                        r={isSelected ? "7" : "5.5"} 
                        fill={isDelayed ? '#ef4444' : isSelected ? '#2563eb' : '#64748b'} 
                        stroke="#fff" 
                        strokeWidth="1.2" 
                        id={`map-vehicle-${del.id}`}
                      />

                      <g transform={`translate(${vX - 22}, ${vY - 14})`}>
                        <rect 
                          width="44" 
                          height="11" 
                          rx="3" 
                          fill={isSelected ? '#0f172a' : '#1e293b'} 
                          fillOpacity="0.9" 
                          stroke={isSelected ? (isDelayed ? '#ef4444' : '#3b82f6') : '#475569'} 
                          strokeWidth="0.8" 
                        />
                        <text 
                          x="22" 
                          y="8" 
                          fill="#fff" 
                          fontSize="7" 
                          fontFamily="monospace" 
                          fontWeight="bold" 
                          textAnchor="middle"
                        >
                          {del.id} ({del.progress}%)
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>

              <div className="absolute bottom-4 right-4 bg-slate-900/80 border border-brand-border px-3 py-2 rounded-xl text-[9px] font-mono text-slate-400 select-none flex flex-col gap-0.5 shadow-md">
                <span className="font-bold text-white flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                  Rastreio GPS Ativo
                </span>
                <span>COORDENADAS GERAIS</span>
                <span>ZOOM: AUTO LOCK-ON</span>
              </div>

              <style>{`
                @keyframes dash {
                  to {
                    stroke-dashoffset: -40;
                  }
                }
              `}</style>

            </div>

            {/* Quick map helper list */}
            <div className="flex flex-wrap gap-2 text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                Sines (Origem das Rotas)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
                Camião / Navio em Trânsito
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-rose-500 inline-block"></span>
                Desvio de Rota / Atraso (Delayed)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded bg-slate-700 inline-block"></span>
                Destino Logístico Final
              </span>
            </div>

          </div>

          {/* TELEMETRY TELEMETRY SIDE DETAIL PANEL */}
          <div className="bg-[#0E0F11]/60 border border-brand-border/80 rounded-2xl p-4.5 flex flex-col justify-between space-y-4">
            
            <div className="space-y-3.5">
              
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-mono">Informação Telemétrica</span>
                <span className="text-[10px] font-mono font-bold text-brand-highlight">ID: {selectedDelivery ? selectedDelivery.id : 'N/D'}</span>
              </div>

              {selectedDelivery ? (
                <>
                  <div className="p-3 bg-brand-bg rounded-xl border border-brand-border/40 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-brand-card rounded-lg flex items-center justify-center border border-brand-border">
                        {getTransitIcon(selectedDelivery.carrierType)}
                      </div>
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-white block truncate">{selectedDelivery.carrierName}</span>
                        <span className="text-[9px] text-slate-400 font-mono block uppercase">Modal: {selectedDelivery.carrierType}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    <div className="bg-brand-bg p-2 rounded-lg border border-brand-border/30">
                      <span className="text-slate-500 block uppercase font-mono">Produto</span>
                      <span className="text-white font-bold block truncate">{selectedDelivery.cargoType}</span>
                    </div>
                    <div className="bg-brand-bg p-2 rounded-lg border border-brand-border/30">
                      <span className="text-slate-500 block uppercase font-mono">Volume</span>
                      <span className="text-white font-bold block truncate">{selectedDelivery.volume.toLocaleString()} {selectedDelivery.unit}</span>
                    </div>
                    <div className="bg-brand-bg p-2 rounded-lg border border-brand-border/30">
                      <span className="text-slate-500 block uppercase font-mono">Velocidade</span>
                      <span className="text-brand-highlight font-bold block font-mono">
                        {selectedDelivery.progress >= 100 ? '0 km/h (Chegou)' : selectedDelivery.carrierType === 'Tanker' ? '17.4 nós' : selectedDelivery.carrierType === 'Pipeline' ? '980 m³/h' : '82 km/h'}
                      </span>
                    </div>
                    <div className="bg-brand-bg p-2 rounded-lg border border-brand-border/30">
                      <span className="text-slate-500 block uppercase font-mono">Temp. Carga</span>
                      <span className="text-emerald-400 font-bold block font-mono">
                        {selectedDelivery.carrierType === 'Tanker' ? '14.5 °C' : '15.2 °C'}
                      </span>
                    </div>
                  </div>

                  <div className="bg-brand-bg/50 p-2.5 rounded-xl border border-brand-border/40 text-[10px] space-y-1">
                    <span className="text-slate-500 uppercase font-mono block">Coordenadas Atuais (GPS)</span>
                    <div className="flex justify-between font-mono text-white text-[9px]">
                      <span>Lat: {(37.9558 + (parseFloat(getDestinationNode(selectedDelivery.destination).lat) - 37.9558) * (selectedDelivery.progress / 100)).toFixed(5)}º N</span>
                      <span>Lng: {(-8.8726 + (parseFloat(getDestinationNode(selectedDelivery.destination).lng) - -8.8726) * (selectedDelivery.progress / 100)).toFixed(5)}º W</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-slate-500 uppercase font-mono">Progresso da Viagem</span>
                      <span className="font-mono text-white font-semibold">{selectedDelivery.progress}%</span>
                    </div>
                    <div className="w-full bg-brand-bg h-2 rounded-full overflow-hidden border border-brand-border/40">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          selectedDelivery.status === 'Delayed' ? 'bg-rose-500' : 'bg-brand-highlight'
                        }`}
                        style={{ width: `${selectedDelivery.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                      <span>Sines (Porto)</span>
                      <span className="truncate max-w-[120px]" title={getDestinationNode(selectedDelivery.destination).name}>
                        {getDestinationNode(selectedDelivery.destination).name}
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="h-40 flex items-center justify-center text-center text-slate-500 text-xs">
                  Selecione um envio na tabela abaixo para acompanhar no centro de controlo.
                </div>
              )}

            </div>

            {/* Bottom section: Live dispatch log terminal */}
            <div className="border-t border-brand-border/40 pt-3 space-y-2">
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider font-mono">Terminal de Registro GPS (Sat)</span>
              
              <div className="bg-slate-950 p-2 rounded-xl border border-brand-border/60 font-mono text-[9px] text-slate-400 space-y-1 h-[75px] overflow-y-auto">
                {selectedDelivery ? (
                  <>
                    <p className="text-emerald-500">[08:45] Conexão com {selectedDelivery.id} estabelecida.</p>
                    {selectedDelivery.progress > 0 ? (
                      <p className="text-slate-300">[{selectedDelivery.progress > 50 ? '11:15' : '09:20'}] Telemetria em trânsito: GPS operacional.</p>
                    ) : null}
                    {selectedDelivery.progress >= 100 ? (
                      <p className="text-emerald-400">[12:40] Descarregamento confirmado no porto final.</p>
                    ) : (
                      <p className="text-amber-500">[13:02] Velocidade estável. Temperatura normal.</p>
                    )}
                  </>
                ) : (
                  <p className="text-slate-600">[Aguardando seleção de frota...]</p>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Transit Deliveries Tracker Board */}
      <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-xl">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-border pb-4 mb-4">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-blue-400" />
              Tabela de Planeamento de Trânsito &amp; Distribuição
            </h3>
            <p className="text-xs text-slate-400">Rastreabilidade integrada de modais de entrega sob contrato SmartEnergy Platform.</p>
          </div>

          {/* Type filters */}
          <div className="flex gap-1.5 text-xs font-mono">
            {['All', 'Tanker', 'Truck', 'Pipeline'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type)}
                className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                  filterType === type 
                    ? 'bg-brand-bg text-white border border-brand-border' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {type === 'All' ? 'Todos' : type === 'Tanker' ? 'Navios' : type === 'Truck' ? 'Camiões' : 'Pipelines'}
              </button>
            ))}
          </div>
        </div>

        {/* Deliveries Table list */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-brand-border font-mono text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Modal / Transportador</th>
                <th className="py-3 px-4">Destino</th>
                <th className="py-3 px-4">Carga / Volume</th>
                <th className="py-3 px-4">Progresso de Rota</th>
                <th className="py-3 px-4">Previsão (ETA)</th>
                <th className="py-3 px-4">Estado</th>
                <th className="py-3 px-4 text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/40 font-medium">
              {simulatedDeliveries
                .filter(d => filterType === 'All' || d.carrierType === filterType)
                .map((del) => {
                  const isSelected = del.id === selectedDeliveryId;
                  return (
                    <tr 
                      key={del.id} 
                      className={`transition-colors cursor-pointer ${
                        isSelected ? 'bg-blue-950/15 hover:bg-blue-950/20' : 'hover:bg-brand-bg/20'
                      }`}
                      onClick={() => setSelectedDeliveryId(del.id)}
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-7 h-7 bg-brand-bg border rounded-lg flex items-center justify-center transition-all ${
                            isSelected ? 'border-brand-highlight/60 shadow-inner' : 'border-brand-border'
                          }`}>
                            {getTransitIcon(del.carrierType)}
                          </div>
                          <div>
                            <span className="text-slate-200 block font-bold">{del.carrierName}</span>
                            <span className="text-[9px] text-slate-500 font-mono uppercase">{del.carrierType} ID: #{del.id}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-300">
                        {del.destination}
                      </td>

                      <td className="py-3.5 px-4 font-mono">
                        <span className="text-slate-200 block font-semibold">{del.volume.toLocaleString()} {del.unit}</span>
                        <span className="text-[9px] text-slate-500">{del.cargoType}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="max-w-[140px] space-y-1">
                          <div className="flex justify-between font-mono text-[9px] text-slate-500">
                            <span>Rota</span>
                            <span>{del.progress}%</span>
                          </div>
                          <div className="w-full bg-brand-bg h-1 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                del.status === 'Delayed' ? 'bg-rose-500' : 'bg-blue-500'
                              }`} 
                              style={{ width: `${del.progress}%` }} 
                            />
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-slate-400 font-mono">
                        {del.eta}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className={`text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded ${
                          del.status === 'In Transit' ? 'bg-blue-950 text-blue-400' :
                          del.status === 'Delayed' ? 'bg-rose-950 text-rose-400' :
                          del.status === 'Delivered' ? 'bg-emerald-950 text-emerald-400' :
                          'bg-slate-800 text-slate-400'
                        }`}>
                          {del.status === 'In Transit' ? 'Trânsito' :
                           del.status === 'Delayed' ? 'Atrasado' :
                           del.status === 'Delivered' ? 'Entregue' : 'Agendado'}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDeliveryId(del.id);
                            // Scroll up smoothly to map
                            const el = document.getElementById('satellite-control-center');
                            if (el) {
                              el.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                            isSelected 
                              ? 'bg-brand-highlight text-black border-brand-highlight hover:opacity-90' 
                              : 'bg-transparent text-slate-400 border-brand-border hover:text-white hover:border-slate-500'
                          }`}
                        >
                          {isSelected ? 'Rastreado' : 'Rastrear'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
