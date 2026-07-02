/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProductionAsset, User, EnergyType } from '../types';
import { 
  Gauge, 
  Thermometer, 
  Droplet, 
  Sun, 
  Wind, 
  Settings, 
  CheckCircle, 
  AlertTriangle, 
  Wrench, 
  Power, 
  Plus, 
  ChevronRight, 
  Flame, 
  Zap, 
  Database,
  MapPin
} from 'lucide-react';

interface ProductionViewProps {
  assets: ProductionAsset[];
  currentUser: User;
  onUpdateAsset: (updatedAsset: ProductionAsset) => void;
  onAddAsset: (newAsset: Omit<ProductionAsset, 'id' | 'lastUpdated'>) => void;
}

export default function ProductionView({
  assets,
  currentUser,
  onUpdateAsset,
  onAddAsset
}: ProductionViewProps) {
  
  const [selectedAsset, setSelectedAsset] = useState<ProductionAsset | null>(assets[0] || null);
  const [isAdding, setIsAdding] = useState(false);
  
  // Form state for adding asset
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState<EnergyType>('Oil');
  const [newLocation, setNewLocation] = useState('');
  const [newDaily, setNewDaily] = useState(10000);
  const [newUnit, setNewUnit] = useState('bbl/d');
  const [newPressure, setNewPressure] = useState(150);
  const [newTemp, setNewTemp] = useState(65);

  const isAdmin = currentUser.role === 'Admin';

  const handleStatusChange = (asset: ProductionAsset, nextStatus: ProductionAsset['status']) => {
    const updated = {
      ...asset,
      status: nextStatus,
      lastUpdated: 'Modificado agora'
    };
    onUpdateAsset(updated);
    if (selectedAsset && selectedAsset.id === asset.id) {
      setSelectedAsset(updated);
    }
  };

  const handleMetricChange = (asset: ProductionAsset, key: 'pressure' | 'temperature' | 'dailyProduction', value: number) => {
    const updated = {
      ...asset,
      [key]: value,
      lastUpdated: 'Atualizado por técnico'
    };
    onUpdateAsset(updated);
    if (selectedAsset && selectedAsset.id === asset.id) {
      setSelectedAsset(updated);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newLocation) return;

    onAddAsset({
      name: newName,
      type: newType,
      location: newLocation,
      dailyProduction: Number(newDaily),
      unit: newUnit,
      pressure: Number(newPressure),
      temperature: Number(newTemp),
      status: 'Active'
    });

    // Reset Form
    setNewName('');
    setNewLocation('');
    setIsAdding(false);
  };

  // Helper icon selection
  const getAssetIcon = (type: EnergyType) => {
    switch (type) {
      case 'Oil': return <Droplet className="w-5 h-5 text-blue-400" />;
      case 'Gas': return <Flame className="w-5 h-5 text-amber-500" />;
      case 'Solar': return <Sun className="w-5 h-5 text-yellow-400 animate-pulse" />;
      case 'Wind': return <Wind className="w-5 h-5 text-emerald-400" />;
      default: return <Zap className="w-5 h-5 text-indigo-400" />;
    }
  };

  // Helper status badge selection
  const getStatusBadge = (status: ProductionAsset['status']) => {
    switch (status) {
      case 'Active':
        return <span className="bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase font-mono tracking-wider flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />Ativo</span>;
      case 'Maintenance':
        return <span className="bg-amber-950/40 text-amber-400 border border-amber-900/30 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase font-mono tracking-wider flex items-center gap-1"><Wrench className="w-3 h-3" />Manutenção</span>;
      case 'Standby':
        return <span className="bg-slate-850 text-slate-400 border border-slate-750 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase font-mono tracking-wider flex items-center gap-1"><Power className="w-3 h-3" />Standby</span>;
      default:
        return <span className="bg-rose-950/40 text-rose-400 border border-rose-900/30 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase font-mono tracking-wider flex items-center gap-1"><AlertTriangle className="w-3 h-3 text-rose-500 animate-bounce" />Perigo</span>;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono">Fase Operacional</span>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <Database className="w-6 h-6 text-blue-500" />
            Exploração &amp; Produção de Energia (Upstream)
          </h2>
          <p className="text-sm text-slate-400">
            Monitoramento de poços de extração de petróleo e gás, usinas solares integradas e turbinas eólicas.
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white font-semibold text-xs py-2 px-4 rounded-xl shadow-lg shadow-blue-950/20 active:scale-95 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Adicionar Ativo de Produção</span>
          </button>
        )}
      </div>

      {/* Add Asset Form Panel (Admin only) */}
      {isAdding && isAdmin && (
        <form onSubmit={handleAddSubmit} className="p-6 bg-brand-card border border-brand-border rounded-2xl shadow-xl space-y-4 animate-fadeIn">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono border-b border-brand-border/60 pb-2">
            Novo Ativo de Produção
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Nome da Instalação</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Sonda Offshore Gama" 
                value={newName} 
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500/50 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Tipo de Energia</label>
              <select 
                value={newType} 
                onChange={(e) => {
                  const t = e.target.value as EnergyType;
                  setNewType(t);
                  // Auto units
                  if (t === 'Oil') setNewUnit('bbl/d');
                  else if (t === 'Gas') setNewUnit('Mscf/d');
                  else setNewUnit('MW');
                }}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
              >
                <option value="Oil">Petróleo</option>
                <option value="Gas">Gás Natural</option>
                <option value="Solar">Energia Solar</option>
                <option value="Wind">Energia Eólica</option>
                <option value="Electricity">Rede Elétrica / Hídrica</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Localização Geográfica</label>
              <input 
                type="text" 
                required 
                placeholder="Ex: Costa de Sines" 
                value={newLocation} 
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white placeholder-slate-600 outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Produção Diária Inicial</label>
              <input 
                type="number" 
                required 
                value={newDaily} 
                onChange={(e) => setNewDaily(Number(e.target.value))}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Pressão Nominal (bar)</label>
              <input 
                type="number" 
                required 
                value={newPressure} 
                onChange={(e) => setNewPressure(Number(e.target.value))}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Temperatura (°C)</label>
              <input 
                type="number" 
                required 
                value={newTemp} 
                onChange={(e) => setNewTemp(Number(e.target.value))}
                className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button 
              type="button" 
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 bg-brand-bg hover:bg-brand-sidebar border border-brand-border rounded-xl text-xs font-semibold text-slate-400 cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-emerald-950/20 cursor-pointer"
            >
              Salvar Ativo
            </button>
          </div>
        </form>
      )}

      {/* Main Upstream Split view */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Asset list */}
        <div className="lg:col-span-1 bg-brand-card border border-brand-border rounded-2xl p-4 flex flex-col gap-3">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono px-2">
            Instalações de Extração e Captação
          </p>
          
          <div className="space-y-2 overflow-y-auto max-h-[500px] pr-1">
            {assets.map((asset) => {
              const isSelected = selectedAsset?.id === asset.id;
              return (
                <button
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected 
                      ? 'bg-brand-bg border-brand-highlight shadow-lg' 
                      : 'bg-brand-bg/40 border-brand-border/80 hover:bg-brand-bg/80 hover:border-brand-highlight/30'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-brand-bg border border-brand-border flex items-center justify-center shrink-0">
                      {getAssetIcon(asset.type)}
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-slate-200 block truncate">{asset.name}</span>
                      <span className="text-[9px] text-slate-500 block font-mono truncate">{asset.location}</span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[11px] font-bold text-slate-300 font-mono block">
                      {asset.dailyProduction.toLocaleString()} <span className="text-[9px] text-slate-500">{asset.unit}</span>
                    </span>
                    <span className="inline-block mt-1 scale-90">
                      {getStatusBadge(asset.status)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Selected Asset telemetry & Controls */}
        <div className="lg:col-span-2 space-y-4">
          {selectedAsset ? (
            <div className="bg-brand-card border border-brand-border rounded-2xl p-6 shadow-xl space-y-6">
              
              {/* Telemetry Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-brand-border/60 pb-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-bg border border-brand-border flex items-center justify-center shrink-0">
                    {getAssetIcon(selectedAsset.type)}
                  </div>
                  <div>
                    <h3 className="text-md font-bold text-white">{selectedAsset.name}</h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" /> {selectedAsset.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end">
                  <span className="text-[10px] text-slate-500 font-mono uppercase">Estado de Operação</span>
                  <div className="mt-1">{getStatusBadge(selectedAsset.status)}</div>
                </div>
              </div>

              {/* Gauges display grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Gauge 1: Output volume */}
                <div className="bg-brand-bg p-4 rounded-xl border border-brand-border text-center flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono block">Volume Extraído</span>
                  <div className="my-3">
                    <span className="text-2xl font-black text-white font-mono">{selectedAsset.dailyProduction.toLocaleString()}</span>
                    <span className="text-xs text-slate-500 font-mono ml-1">{selectedAsset.unit}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 border-t border-brand-border/20 pt-2 font-mono">
                    Atualizado: {selectedAsset.lastUpdated}
                  </div>
                </div>

                {/* Gauge 2: Pressure (bar) */}
                <div className="bg-brand-bg p-4 rounded-xl border border-brand-border text-center flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono block flex items-center justify-center gap-1">
                    <Gauge className="w-3.5 h-3.5 text-blue-400" /> Pressão do Poço
                  </span>
                  
                  {selectedAsset.pressure > 0 ? (
                    <div className="my-3">
                      <span className="text-2xl font-black text-white font-mono">{selectedAsset.pressure.toFixed(1)}</span>
                      <span className="text-xs text-slate-500 font-mono ml-1">bar</span>
                    </div>
                  ) : (
                    <div className="my-3 text-xs text-slate-600 font-mono font-semibold py-1">N/D (Solar/Eólico)</div>
                  )}

                  <div className="text-[10px] text-slate-500 border-t border-brand-border/20 pt-2 font-mono">
                    Limite Alarme: 220 bar
                  </div>
                </div>

                {/* Gauge 3: Temperature */}
                <div className="bg-brand-bg p-4 rounded-xl border border-brand-border text-center flex flex-col justify-between">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono block flex items-center justify-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-amber-500" /> Temperatura Núcleo
                  </span>
                  <div className="my-3">
                    <span className="text-2xl font-black text-white font-mono">{selectedAsset.temperature.toFixed(1)}</span>
                    <span className="text-xs text-slate-500 font-mono ml-1">°C</span>
                  </div>
                  <div className="text-[10px] text-slate-500 border-t border-brand-border/20 pt-2 font-mono">
                    Estabilidade: Ponto Ideal
                  </div>
                </div>

              </div>

              {/* Live Status Diagram simulated */}
              <div className="p-4 bg-brand-bg/40 rounded-xl border border-brand-border text-xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono block mb-2">Representação Esquemática (Simulado)</span>
                <div className="flex items-center justify-between gap-4 p-3 bg-brand-bg border border-brand-border/20 rounded-lg">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-mono font-bold">
                    <CheckCircle className="w-4 h-4 text-emerald-400" /> FLOW RATE OK
                  </span>
                  <div className="flex-1 max-w-xs h-1 bg-brand-bg rounded relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 bg-blue-500 animate-pulse" style={{ width: '75%' }} />
                  </div>
                  <span className="text-slate-400 font-mono font-bold">75% da Válvula de Entrada</span>
                </div>
              </div>

              {/* Operations Control Actions Panel */}
              <div className="p-5 bg-brand-bg border border-brand-border rounded-xl space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Ações de Controlo Técnico</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">Utilize os comandos abaixo para gerir e calibrar o ativo em tempo real.</p>
                </div>

                {/* Controls grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                  {/* Status Toggle Controls */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono block">Alterar Estado Operacional</span>
                    
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleStatusChange(selectedAsset, 'Active')}
                        className={`flex-1 min-w-[100px] text-center py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                          selectedAsset.status === 'Active'
                            ? 'bg-emerald-950 text-emerald-400 border-emerald-500/40'
                            : 'bg-brand-bg text-slate-500 border-brand-border hover:text-slate-300'
                        }`}
                      >
                        Ativar (On)
                      </button>

                      <button
                        onClick={() => handleStatusChange(selectedAsset, 'Maintenance')}
                        className={`flex-1 min-w-[100px] text-center py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                          selectedAsset.status === 'Maintenance'
                            ? 'bg-amber-950 text-amber-400 border-amber-500/40'
                            : 'bg-brand-bg text-slate-500 border-brand-border hover:text-slate-300'
                        }`}
                      >
                        Manutenção
                      </button>

                      <button
                        onClick={() => handleStatusChange(selectedAsset, 'Standby')}
                        className={`flex-1 min-w-[100px] text-center py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                          selectedAsset.status === 'Standby'
                            ? 'bg-slate-800 text-slate-300 border-slate-700'
                            : 'bg-brand-bg text-slate-500 border-brand-border hover:text-slate-300'
                        }`}
                      >
                        Standby
                      </button>

                      {isAdmin && (
                        <button
                          onClick={() => handleStatusChange(selectedAsset, 'Danger')}
                          className={`flex-1 min-w-[100px] text-center py-2 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                            selectedAsset.status === 'Danger'
                              ? 'bg-rose-950 text-rose-400 border-rose-500/40'
                              : 'bg-brand-bg text-slate-500 border-brand-border hover:bg-rose-950/20 hover:text-rose-400'
                          }`}
                        >
                          Paragem Emergência
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Calibration Sliders */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono block">Calibração de Variáveis</span>
                    
                    {/* Flow Rate Slider */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono text-slate-400">
                        <span>Ajustar Produção Diária</span>
                        <span className="font-bold text-slate-200">{selectedAsset.dailyProduction.toLocaleString()} {selectedAsset.unit}</span>
                      </div>
                      <input 
                        type="range"
                        min="0"
                        max={selectedAsset.type === 'Oil' ? 200000 : selectedAsset.type === 'Gas' ? 100 : 300}
                        value={selectedAsset.dailyProduction}
                        onChange={(e) => handleMetricChange(selectedAsset, 'dailyProduction', Number(e.target.value))}
                        className="w-full accent-blue-500 bg-brand-bg rounded-lg cursor-pointer"
                      />
                    </div>

                    {/* Pressure Slider (only for liquids/gas) */}
                    {selectedAsset.pressure > 0 && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-mono text-slate-400">
                          <span>Controlo de Pressão do Fluxo</span>
                          <span className={`font-bold ${selectedAsset.pressure > 210 ? 'text-rose-400' : 'text-slate-200'}`}>{selectedAsset.pressure.toFixed(1)} bar</span>
                        </div>
                        <input 
                          type="range"
                          min="10"
                          max="300"
                          value={selectedAsset.pressure}
                          onChange={(e) => handleMetricChange(selectedAsset, 'pressure', Number(e.target.value))}
                          className="w-full accent-emerald-500 bg-brand-bg rounded-lg cursor-pointer"
                        />
                      </div>
                    )}

                    {/* Temperature Slider */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono text-slate-400">
                        <span>Ajustar Limiar de Temperatura</span>
                        <span className="font-bold text-slate-200">{selectedAsset.temperature.toFixed(1)} °C</span>
                      </div>
                      <input 
                        type="range"
                        min="-170"
                        max="150"
                        value={selectedAsset.temperature}
                        onChange={(e) => handleMetricChange(selectedAsset, 'temperature', Number(e.target.value))}
                        className="w-full accent-amber-500 bg-brand-bg rounded-lg cursor-pointer"
                      />
                    </div>
                  </div>

                </div>

                {!isAdmin && (
                  <div className="mt-4 p-3 bg-blue-950/20 border border-blue-900/30 rounded-lg text-[11px] text-blue-300">
                    <strong>Informação de Perfil:</strong> Como Técnico Operacional, pode registar valores de manutenção e calibrar variáveis de fluxo. Apenas os Administradores podem registar novas instalações no sistema.
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="bg-brand-card border border-brand-border rounded-2xl p-10 text-center text-slate-500">
              Selecione um ativo na barra lateral para ver a telemetria em tempo real.
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
