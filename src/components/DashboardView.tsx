/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ProductionAsset, 
  RefiningProcess, 
  Delivery, 
  FuelStock, 
  HSEIncident, 
  User 
} from '../types';
import { 
  TrendingUp, 
  ShieldCheck, 
  Wrench, 
  Ship, 
  AlertTriangle, 
  Clock, 
  Sparkles, 
  Sun, 
  Wind, 
  Droplet, 
  Flame, 
  Battery, 
  Gauge, 
  RefreshCw 
} from 'lucide-react';

interface DashboardViewProps {
  productionAssets: ProductionAsset[];
  refiningProcesses: RefiningProcess[];
  deliveries: Delivery[];
  fuelStocks: FuelStock[];
  incidents: HSEIncident[];
  currentUser: User;
  onSimulateFluctuations: () => void;
}

export default function DashboardView({
  productionAssets,
  refiningProcesses,
  deliveries,
  fuelStocks,
  incidents,
  currentUser,
  onSimulateFluctuations
}: DashboardViewProps) {
  
  const [hoveredTrendDay, setHoveredTrendDay] = useState<number | null>(null);

  // Calculate stats
  const totalOilBbl = productionAssets
    .filter(p => p.type === 'Oil' && p.status === 'Active')
    .reduce((sum, p) => sum + p.dailyProduction, 0);

  const totalGasMscf = productionAssets
    .filter(p => p.type === 'Gas' && p.status === 'Active')
    .reduce((sum, p) => sum + p.dailyProduction, 0);

  const totalRenewableMW = productionAssets
    .filter(p => (p.type === 'Solar' || p.type === 'Wind' || p.type === 'Electricity') && p.status === 'Active')
    .reduce((sum, p) => sum + p.dailyProduction, 0);

  const activeEquipmentCount = productionAssets.filter(p => p.status === 'Active').length;
  const maintenanceCount = productionAssets.filter(p => p.status === 'Maintenance').length + 
                           refiningProcesses.filter(r => r.status === 'Maintenance').length;

  const openIncidents = incidents.filter(i => i.status !== 'Resolved');
  const criticalAlarmsCount = openIncidents.filter(i => i.severity === 'Critical' || i.severity === 'High').length;

  // Simulate OEE (Refining efficiency)
  const averageOEE = refiningProcesses.length > 0 
    ? Math.round((refiningProcesses.reduce((acc, r) => acc + (r.throughput / r.capacity * 100), 0) / refiningProcesses.length))
    : 88;

  // Safe Days Calculation
  const lastHighIncident = incidents.find(i => i.severity === 'Critical' || i.severity === 'High');
  const safeDays = lastHighIncident ? 48 : 348; // Simulated safe operational days

  // Trend Data for production mix (7 days)
  const trendDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const oilTrend = [121, 123, 126, 125, 124, 125, 125]; // in k bbl
  const gasTrend = [42.1, 43.5, 44.0, 45.2, 45.1, 44.8, 45.2]; // in Mscf
  const renewableTrend = [350, 362, 380, 387, 392, 375, 387]; // in MW

  // Deliveries status
  const totalTransitVal = deliveries.filter(d => d.status === 'In Transit').length;
  return (
    <div className="space-y-6">
      
      {/* Welcome banner and simulation controller */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-brand-card border border-brand-border rounded-2xl shadow-xl relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-brand-highlight/10 to-transparent blur-2xl pointer-events-none" />
        
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-brand-highlight/10 text-brand-highlight border border-brand-highlight/20 text-xs px-2.5 py-0.5 rounded-full font-bold uppercase font-mono tracking-wider">
              Operações Ativas
            </span>
            <span className="text-slate-500 text-xs font-mono">• Sines &amp; Offshore Margins</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white uppercase">
            Painel de Operações Integradas SmartEnergy
          </h2>
          <p className="text-sm text-slate-400">
            Monitoramento de produção global, conformidade de segurança e logística marítima/terrestre.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 z-10">
          <button 
            onClick={onSimulateFluctuations}
            className="flex items-center gap-2 bg-brand-bg hover:bg-brand-sidebar border border-brand-border hover:border-brand-highlight/50 text-slate-200 hover:text-white px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer active:scale-95"
          >
            <RefreshCw className="w-4 h-4 animate-spin text-brand-highlight" style={{ animationDuration: '4s' }} />
            <span>Simular Flutuações 1h</span>
          </button>
          
          <div className="hidden lg:flex flex-col items-end text-right border-l border-brand-border pl-4">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Última Atualização</span>
            <span className="text-xs font-bold text-slate-300 font-mono">2026-07-02 12:00 UTC</span>
          </div>
        </div>
      </div>

      {/* Main Grid KPI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Total Production */}
        <div className="bg-brand-card/60 border border-brand-border p-5 rounded-xl shadow-md flex flex-col justify-between hover:border-brand-highlight/30 transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Produção Diária</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-white font-mono tracking-tight">{(totalOilBbl/1000).toFixed(0)}k</span>
                <span className="text-xs text-slate-400">bbl/d</span>
              </div>
            </div>
            <div className="p-2 bg-brand-bg text-blue-400 rounded-lg border border-brand-border">
              <Droplet className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1 font-mono text-[10px]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> {activeEquipmentCount} Fontes Ativas
            </span>
            <span className="font-semibold text-emerald-400 font-mono">Estável</span>
          </div>
        </div>

        {/* KPI 2: Gas and Renewables Mix */}
        <div className="bg-brand-card/60 border border-brand-border p-5 rounded-xl shadow-md flex flex-col justify-between hover:border-emerald-500/30 transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Energias Renováveis</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-white font-mono tracking-tight">{totalRenewableMW.toFixed(0)}</span>
                <span className="text-xs text-slate-400">MW Potência</span>
              </div>
            </div>
            <div className="p-2 bg-brand-bg text-emerald-400 rounded-lg border border-brand-border">
              <Sun className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1 font-mono text-[10px]">
              Gás: <span className="text-slate-200 font-bold">{totalGasMscf.toFixed(1)} Mscf/d</span>
            </span>
            <span className="font-semibold text-emerald-400 font-mono">+4.2% Solar</span>
          </div>
        </div>

        {/* KPI 3: HSE Safe Days */}
        <div className="bg-brand-card/60 border border-brand-border p-5 rounded-xl shadow-md flex flex-col justify-between hover:border-rose-500/30 transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Segurança Industrial</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-white font-mono tracking-tight">{safeDays}</span>
                <span className="text-xs text-slate-400">Dias sem Incidentes</span>
              </div>
            </div>
            <div className="p-2 bg-brand-bg text-rose-400 rounded-lg border border-brand-border">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1 text-[10px] font-mono">
              Alerta de Risco: <span className={`font-bold ${criticalAlarmsCount > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {criticalAlarmsCount > 0 ? `${criticalAlarmsCount} Críticos` : 'Baixo'}
              </span>
            </span>
            <span className="text-slate-500 font-mono text-[10px]">Meta: 365d</span>
          </div>
        </div>

        {/* KPI 4: Global Refining OEE */}
        <div className="bg-brand-card/60 border border-brand-border p-5 rounded-xl shadow-md flex flex-col justify-between hover:border-brand-highlight/30 transition-all">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Eficiência Refinação (OEE)</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-white font-mono tracking-tight">{averageOEE}%</span>
                <span className="text-xs text-slate-400">Capacidade Ativa</span>
              </div>
            </div>
            <div className="p-2 bg-brand-bg text-brand-highlight rounded-lg border border-brand-border">
              <Gauge className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-brand-border/60 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1 font-mono text-[10px]">
              <Wrench className="w-3 h-3 text-slate-500" /> {maintenanceCount} Equipamentos em Manut.
            </span>
            <span className="font-semibold text-brand-highlight font-mono">Otimizado</span>
          </div>
        </div>

      </div>

      {/* Interactive Charts and Multi-Energy Transition Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Production Trends Chart (SVG) */}
        <div className="lg:col-span-2 bg-brand-card border border-brand-border p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase">
                <TrendingUp className="w-4.5 h-4.5 text-blue-400" />
                Curva de Rendimento Semanal (Produção Combina de Energia)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Representação ponderada por fontes de petróleo, gás natural e eletrificação renovável.
              </p>
            </div>
            
            <div className="flex items-center gap-3 text-[10px] font-mono">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-blue-500" /> Petróleo (kbbl/d)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-brand-highlight" /> Gás (Mscf/d)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Renováveis (MW)
              </span>
            </div>
          </div>

          {/* SVG Line Graph */}
          <div className="relative h-56 bg-brand-bg/40 border border-brand-border/60 rounded-xl p-4 flex flex-col justify-between">
            {/* Guide lines */}
            <div className="absolute inset-x-0 top-1/4 border-b border-brand-border/20 pointer-events-none" />
            <div className="absolute inset-x-0 top-2/4 border-b border-brand-border/20 pointer-events-none" />
            <div className="absolute inset-x-0 top-3/4 border-b border-brand-border/20 pointer-events-none" />

            <div className="flex-1 w-full relative">
              <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                {/* Petróleo Trend Path */}
                <path
                  d={`M 5 22 L 20 21.5 L 35 20 M 35 20 L 50 20.5 L 65 21 L 80 20.5 L 95 20`}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="0.8"
                  className="transition-all duration-500"
                />
                
                {/* Gás Trend Path */}
                <path
                  d={`M 5 30 L 20 29 L 35 28 L 50 27 L 65 27.2 L 80 27.6 L 95 27`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="0.8"
                  className="transition-all duration-500"
                />

                {/* Renewable Trend Path */}
                <path
                  d={`M 5 15 L 20 13 L 35 11 L 50 10 L 65 9 M 65 9 L 80 12 L 95 9.5`}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="0.8"
                  className="transition-all duration-500"
                />

                {/* Nodes & Interactive markers */}
                {trendDays.map((_, i) => {
                  const x = 5 + (i * (90 / 6));
                  return (
                    <g key={i} className="cursor-pointer" onMouseEnter={() => setHoveredTrendDay(i)} onMouseLeave={() => setHoveredTrendDay(null)}>
                      <circle cx={x} cy={10 + (i % 2 === 0 ? 1 : -1)} r={hoveredTrendDay === i ? 1.5 : 0.8} fill="#10b981" className="transition-all" />
                      <circle cx={x} cy={20 + (i % 3 === 0 ? 0.5 : -0.5)} r={hoveredTrendDay === i ? 1.5 : 0.8} fill="#3b82f6" className="transition-all" />
                      <circle cx={x} cy={27 + (i % 4 === 0 ? 0.4 : -0.4)} r={hoveredTrendDay === i ? 1.5 : 0.8} fill="#f59e0b" className="transition-all" />
                    </g>
                  );
                })}
              </svg>

              {/* Dynamic Overlay Tooltip */}
              {hoveredTrendDay !== null && (
                <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-brand-card border border-brand-border px-3 py-2 rounded-lg text-[10px] font-mono shadow-xl z-20 flex flex-col gap-1 w-36">
                  <p className="font-bold text-slate-350 border-b border-brand-border pb-1">Dia: {trendDays[hoveredTrendDay]}</p>
                  <p className="flex justify-between text-blue-400"><span>Petróleo:</span> <span>{oilTrend[hoveredTrendDay]}k bbl</span></p>
                  <p className="flex justify-between text-brand-highlight"><span>Gás:</span> <span>{gasTrend[hoveredTrendDay]} Mscf</span></p>
                  <p className="flex justify-between text-emerald-400"><span>Renovável:</span> <span>{renewableTrend[hoveredTrendDay]} MW</span></p>
                </div>
              )}
            </div>

            {/* Days axis labels */}
            <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-2 border-t border-brand-border/30">
              {trendDays.map((day, idx) => (
                <span key={day} className={`w-8 text-center transition-colors ${hoveredTrendDay === idx ? 'text-white font-bold' : ''}`}>
                  {day}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-[11px] text-slate-400 mt-3 p-3 bg-brand-bg/60 border border-brand-border rounded-lg flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-highlight shrink-0 animate-pulse" />
            <span><strong>Nota Técnica:</strong> A transição energética de baixas emissões progrediu em <strong>+1.8%</strong> esta semana graças ao aumento de eficiência solar na central de Ourique (Alentejo-Sun).</span>
          </div>

        </div>

        {/* Transition Goal & Energy Mix Ring */}
        <div className="bg-brand-card border border-brand-border p-6 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-1 uppercase">
              <Sun className="w-4.5 h-4.5 text-emerald-400 animate-pulse" />
              Mix de Energia Mundial
            </h3>
            <p className="text-xs text-slate-400">
              Percentagem do portfólio de produção ativa de energia da SmartEnergy Platform.
            </p>
          </div>

          <div className="my-6 flex flex-col items-center justify-center relative">
            {/* Elegant SVG Circular Gauge */}
            <div className="w-36 h-36 relative flex items-center justify-center">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                {/* Traditional Background */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#2D3139" strokeWidth="2.8" />
                {/* Traditional Arc: Oil (48%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#3b82f6" strokeWidth="2.8" strokeDasharray="48 100" strokeDashoffset="0" />
                {/* Gas Arc: (25%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeDasharray="25 100" strokeDashoffset="-48" />
                {/* Renewables Arc: (27%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="2.8" strokeDasharray="27 100" strokeDashoffset="-73" />
              </svg>

              {/* Central text displaying renewable share */}
              <div className="absolute flex flex-col items-center text-center">
                <span className="text-2xl font-black text-white font-mono tracking-tight">27%</span>
                <span className="text-[9px] text-slate-450 font-mono uppercase font-bold tracking-wider">Renovável</span>
              </div>
            </div>

            {/* Micro breakdown indicators */}
            <div className="w-full mt-4 space-y-1.5 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span className="flex items-center gap-1.5 font-mono text-[10px]">
                  <span className="w-2.5 h-2.5 rounded bg-blue-500 block" /> Petróleo (48%)
                </span>
                <span className="font-bold text-slate-400 font-mono">{(totalOilBbl/1000).toFixed(0)}k bbl</span>
              </div>
              
              <div className="flex justify-between items-center text-slate-300">
                <span className="flex items-center gap-1.5 font-mono text-[10px]">
                  <span className="w-2.5 h-2.5 rounded bg-brand-highlight block" /> Gás Natural (25%)
                </span>
                <span className="font-bold text-slate-400 font-mono">{totalGasMscf.toFixed(1)} Mscf</span>
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <span className="flex items-center gap-1.5 font-mono text-[10px]">
                  <span className="w-2.5 h-2.5 rounded bg-emerald-500 block" /> Solar / Eólico (27%)
                </span>
                <span className="font-bold text-slate-400 font-mono">{totalRenewableMW.toFixed(0)} MW</span>
              </div>
            </div>
          </div>

          <div className="border-t border-brand-border pt-4 text-center">
            <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Meta Corporativa 2030</span>
            <div className="w-full bg-brand-bg h-2 rounded-full overflow-hidden mt-1.5 border border-brand-border">
              <div className="bg-gradient-to-r from-blue-500 via-amber-400 to-emerald-500 h-full rounded-full transition-all" style={{ width: '60%' }} />
            </div>
            <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1">
              <span>Atual: 27%</span>
              <span>Progresso: 60%</span>
              <span>Meta: 45%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Alarms and Logistics Quick Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Alarms & Security Stream */}
        <div className="bg-brand-card border border-brand-border p-6 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-brand-border/60">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase">
              <AlertTriangle className="w-4.5 h-4.5 text-brand-highlight" />
              Alertas de Segurança e Risco HSE
            </h3>
            <span className="bg-rose-950/40 text-rose-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-rose-900/40">
              {openIncidents.length} Ativos
            </span>
          </div>

          <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
            {openIncidents.length === 0 ? (
              <div className="text-center py-10 text-slate-500 space-y-2">
                <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto opacity-70" />
                <p className="text-xs">Todas as instalações operam sem desvios de segurança.</p>
              </div>
            ) : (
              openIncidents.map((inc) => (
                <div 
                  key={inc.id} 
                  className={`p-3 bg-brand-bg border rounded-xl text-xs space-y-1.5 transition-all ${
                    inc.severity === 'Critical' 
                      ? 'border-rose-950/60 hover:border-rose-800/60' 
                      : inc.severity === 'High' 
                        ? 'border-orange-950/60 hover:border-orange-800/60' 
                        : 'border-amber-950/60 hover:border-amber-800/60'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="font-bold text-slate-200 line-clamp-1">{inc.title}</span>
                    <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded font-mono uppercase tracking-wider shrink-0 ${
                      inc.severity === 'Critical' 
                        ? 'bg-rose-950 text-rose-400 border border-rose-900/30' 
                        : inc.severity === 'High' 
                          ? 'bg-orange-950 text-orange-400 border border-orange-900/30' 
                          : 'bg-amber-950 text-amber-400 border border-amber-900/30'
                    }`}>
                      {inc.severity}
                    </span>
                  </div>
                  
                  <p className="text-slate-400 text-[11px] line-clamp-2">{inc.description}</p>
                  
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-1.5 border-t border-brand-border/20">
                    <span className="truncate">Local: {inc.location}</span>
                    <span className="flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3 text-brand-highlight" /> {inc.date}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Global Shipments / Fleet Tracker Stream */}
        <div className="bg-brand-card border border-brand-border p-6 rounded-2xl shadow-xl">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-brand-border/60">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 uppercase">
              <Ship className="w-4.5 h-4.5 text-blue-400 animate-pulse" />
              Monitoramento Logístico Global
            </h3>
            <span className="bg-blue-950/40 text-blue-300 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-blue-900/40">
              {totalTransitVal} Em Trânsito
            </span>
          </div>

          <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
            {deliveries.slice(0, 4).map((del) => (
              <div key={del.id} className="p-3 bg-brand-bg border border-brand-border hover:border-brand-highlight/30 rounded-xl text-xs space-y-2 transition-all">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <span className="font-bold text-slate-200">{del.carrierName}</span>
                    <span className="text-[10px] text-slate-500 font-mono block">Carga: {del.cargoType}</span>
                  </div>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded font-mono uppercase tracking-wider ${
                    del.status === 'In Transit' 
                      ? 'bg-blue-950 text-blue-400 border border-blue-900/30' 
                      : del.status === 'Delayed'
                        ? 'bg-rose-950 text-rose-400 border border-rose-900/30'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-900/30'
                  }`}>
                    {del.status === 'In Transit' ? 'Trânsito' : del.status === 'Delayed' ? 'Atrasado' : 'Carregado'}
                  </span>
                </div>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Progresso de Rota</span>
                    <span>{del.progress}%</span>
                  </div>
                  <div className="w-full bg-brand-bg h-1.5 rounded-full overflow-hidden border border-brand-border">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        del.status === 'Delayed' ? 'bg-rose-500' : 'bg-blue-500'
                      }`} 
                      style={{ width: `${del.progress}%` }} 
                    />
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-1 border-t border-brand-border/20">
                  <span className="truncate">Destino: {del.destination}</span>
                  <span>ETA: {del.eta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
