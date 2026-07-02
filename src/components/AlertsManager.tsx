import React, { useState } from 'react';
import { 
  Bell, 
  Settings, 
  Mail, 
  Trash2, 
  CheckCheck, 
  X, 
  Sliders, 
  ShieldAlert, 
  Gauge, 
  Thermometer, 
  Boxes, 
  Truck, 
  AlertTriangle, 
  Check,
  ChevronRight,
  Info,
  Send,
  UserCheck
} from 'lucide-react';
import { Alert, AlertRule, EmailNotificationLog, User } from '../types';

interface AlertsManagerProps {
  alerts: Alert[];
  alertRules: AlertRule[];
  emailLogs: EmailNotificationLog[];
  currentUser: User;
  onMarkAllRead: () => void;
  onClearAlert: (id: string) => void;
  onUpdateAlertRule: (updated: AlertRule) => void;
  onTriggerManualAlert?: (title: string, message: string, category: 'HSE' | 'Equipment' | 'Production' | 'Logistics' | 'Stock', severity: 'Info' | 'Warning' | 'High' | 'Critical') => void;
}

export default function AlertsManager({
  alerts,
  alertRules,
  emailLogs,
  currentUser,
  onMarkAllRead,
  onClearAlert,
  onUpdateAlertRule,
  onTriggerManualAlert
}: AlertsManagerProps) {
  const [activeTab, setActiveTab] = useState<'history' | 'rules' | 'emails'>('history');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isEditingRule, setIsEditingRule] = useState<string | null>(null);

  // Manual test trigger state
  const [manualTitle, setManualTitle] = useState('');
  const [manualMessage, setManualMessage] = useState('');
  const [manualCategory, setManualCategory] = useState<'HSE' | 'Equipment' | 'Production' | 'Logistics' | 'Stock'>('Production');
  const [manualSeverity, setManualSeverity] = useState<'Info' | 'Warning' | 'High' | 'Critical'>('High');

  // Filtered alerts
  const filteredAlerts = alerts.filter(a => {
    if (categoryFilter === 'all') return true;
    return a.category.toLowerCase() === categoryFilter.toLowerCase();
  });

  const unreadCount = alerts.filter(a => !a.read).length;

  const handleToggleRule = (rule: AlertRule) => {
    onUpdateAlertRule({
      ...rule,
      enabled: !rule.enabled
    });
  };

  const handleSaveRuleValue = (rule: AlertRule, value: number) => {
    onUpdateAlertRule({
      ...rule,
      thresholdValue: value
    });
  };

  const handleSaveRuleSeverity = (rule: AlertRule, severity: AlertRule['severity']) => {
    onUpdateAlertRule({
      ...rule,
      severity
    });
  };

  const handleToggleRuleEmail = (rule: AlertRule) => {
    onUpdateAlertRule({
      ...rule,
      notifyEmail: !rule.notifyEmail
    });
  };

  const handleTriggerTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualTitle || !manualMessage) return;
    if (onTriggerManualAlert) {
      onTriggerManualAlert(manualTitle, manualMessage, manualCategory, manualSeverity);
      setManualTitle('');
      setManualMessage('');
    }
  };

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return {
          bg: 'bg-rose-950/40 border-rose-900/50',
          badge: 'bg-rose-950 text-rose-400 border border-rose-900/50',
          text: 'text-rose-400',
          glow: 'bg-rose-500'
        };
      case 'High':
        return {
          bg: 'bg-orange-950/40 border-orange-900/50',
          badge: 'bg-orange-950 text-orange-400 border border-orange-900/50',
          text: 'text-orange-400',
          glow: 'bg-orange-500'
        };
      case 'Warning':
        return {
          bg: 'bg-amber-950/40 border-amber-900/50',
          badge: 'bg-amber-950 text-amber-400 border border-amber-900/50',
          text: 'text-amber-400',
          glow: 'bg-amber-500'
        };
      default:
        return {
          bg: 'bg-blue-950/40 border-blue-900/50',
          badge: 'bg-blue-950 text-blue-400 border border-blue-900/50',
          text: 'text-blue-400',
          glow: 'bg-blue-500'
        };
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'HSE':
        return <ShieldAlert className="w-4 h-4 text-rose-400" />;
      case 'Production':
        return <Gauge className="w-4 h-4 text-blue-400" />;
      case 'Equipment':
        return <Thermometer className="w-4 h-4 text-amber-400" />;
      case 'Stock':
        return <Boxes className="w-4 h-4 text-emerald-400" />;
      case 'Logistics':
        return <Truck className="w-4 h-4 text-purple-400" />;
      default:
        return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="bg-brand-card border border-brand-border rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[650px] animate-fadeIn">
      {/* Header */}
      <div className="p-5 border-b border-brand-border bg-[#101114] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative p-2.5 bg-brand-bg rounded-xl border border-brand-border">
            <Bell className={`w-5 h-5 ${unreadCount > 0 ? 'text-brand-highlight animate-swing' : 'text-slate-400'}`} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border border-brand-card">
                {unreadCount}
              </span>
            )}
          </div>
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-tight flex items-center gap-2">
              Central de Alertas Operacionais
              <span className="bg-red-950 text-red-400 text-[8px] font-mono px-2 py-0.5 rounded border border-red-900/30 uppercase">Tempo Real</span>
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">EMS Notification Hub & Configuração de Severidade</p>
          </div>
        </div>

        {/* Global Toolbar */}
        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              onClick={onMarkAllRead}
              className="flex items-center gap-1 text-[10px] font-medium py-1.5 px-3 bg-brand-bg hover:bg-brand-sidebar border border-brand-border hover:border-brand-highlight/30 text-slate-300 rounded-lg cursor-pointer transition-all"
            >
              <CheckCheck className="w-3.5 h-3.5 text-brand-highlight" />
              <span>Marcar lidos</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-brand-border bg-[#0E0F11]">
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer border-b-2 ${
            activeTab === 'history' 
              ? 'border-brand-highlight text-white bg-brand-card/40' 
              : 'border-transparent text-slate-400 hover:text-white hover:bg-brand-card/10'
          }`}
        >
          <Bell className="w-3.5 h-3.5" />
          <span>Histórico de Notificações</span>
          {unreadCount > 0 && (
            <span className="bg-brand-highlight text-brand-bg text-[9px] font-bold px-1.5 py-0.2 rounded font-mono">
              {unreadCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex-1 py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer border-b-2 ${
            activeTab === 'rules' 
              ? 'border-brand-highlight text-white bg-brand-card/40' 
              : 'border-transparent text-slate-400 hover:text-white hover:bg-brand-card/10'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Gatilhos Personalizáveis</span>
        </button>
        <button
          onClick={() => setActiveTab('emails')}
          className={`flex-1 py-3 px-4 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer border-b-2 ${
            activeTab === 'emails' 
              ? 'border-brand-highlight text-white bg-brand-card/40' 
              : 'border-transparent text-slate-400 hover:text-white hover:bg-brand-card/10'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>E-mails Disparados</span>
          <span className="bg-[#1D1E24] text-slate-400 text-[9px] font-bold px-1.5 py-0.2 rounded font-mono border border-brand-border/40">
            {emailLogs.length}
          </span>
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden flex flex-col bg-[#0A0B0D]">
        {/* VIEW 1: HISTORY */}
        {activeTab === 'history' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Filter Pills */}
            <div className="p-4 border-b border-brand-border/40 flex items-center justify-between gap-4 shrink-0 bg-[#0E0F11]">
              <div className="flex gap-1.5 overflow-x-auto pr-2">
                {['all', 'HSE', 'Production', 'Equipment', 'Stock', 'Logistics'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border cursor-pointer transition-all uppercase font-mono ${
                      (cat === 'all' ? categoryFilter === 'all' : categoryFilter === cat)
                        ? 'bg-brand-highlight/10 text-brand-highlight border-brand-highlight/30'
                        : 'bg-brand-bg/40 text-slate-400 border-brand-border/60 hover:text-white'
                    }`}
                  >
                    {cat === 'all' ? 'Ver Todos' : cat}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-slate-500 font-mono hidden sm:block shrink-0">
                A exibir: {filteredAlerts.length} registos
              </p>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {filteredAlerts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                  <Bell className="w-10 h-10 text-slate-600 mb-2 stroke-1" />
                  <p className="text-xs font-semibold text-slate-400">Nenhum alerta registado neste filtro.</p>
                  <p className="text-[10px] text-slate-500 mt-1">Os alarmes surgirão em tempo real de acordo com as flutuações e eventos operacionais.</p>
                </div>
              ) : (
                filteredAlerts.map(alert => {
                  const sty = getSeverityStyles(alert.severity);
                  return (
                    <div 
                      key={alert.id}
                      className={`p-4 rounded-xl border transition-all relative overflow-hidden ${sty.bg} ${!alert.read ? 'border-brand-highlight/40' : 'border-brand-border/40'}`}
                    >
                      {/* Left vertical border light */}
                      <span className={`absolute left-0 top-0 bottom-0 w-1 ${sty.glow}`} />

                      <div className="flex items-start justify-between gap-4 ml-1">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="p-2 bg-brand-bg rounded-lg border border-brand-border shrink-0 mt-0.5">
                            {getCategoryIcon(alert.category)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold text-white">{alert.title}</span>
                              <span className={`text-[8px] font-bold font-mono px-1.5 py-0.2 rounded uppercase ${sty.badge}`}>
                                {alert.severity}
                              </span>
                              {!alert.read && (
                                <span className="w-1.5 h-1.5 bg-brand-highlight rounded-full animate-pulse" />
                              )}
                            </div>
                            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{alert.message}</p>
                            <div className="flex items-center gap-3 mt-2 text-[9px] text-slate-500 font-mono">
                              <span>Hora: {alert.timestamp}</span>
                              <span>•</span>
                              <span className="uppercase text-slate-400 font-semibold">{alert.category}</span>
                              {alert.isEmailSent && (
                                <>
                                  <span>•</span>
                                  <span className="flex items-center gap-1 text-emerald-400">
                                    <Mail className="w-3 h-3" /> E-mail enviado
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Action Toolbar */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => onClearAlert(alert.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-950/20 rounded-lg cursor-pointer border border-transparent hover:border-rose-950/40 transition-all"
                            title="Eliminar Notificação"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* VIEW 2: RULES */}
        {activeTab === 'rules' && (
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            <div className="bg-[#0E0F11] border border-brand-border/40 rounded-xl p-4">
              <h3 className="text-xs font-bold text-white uppercase flex items-center gap-1.5 mb-2">
                <Settings className="w-3.5 h-3.5 text-brand-highlight" />
                Princípios de Gatilho de Segurança
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Configure os limites operacionais do sistema. Quando as simulações ou relatórios operacionais excederem estes limites de tolerância, o EMS gerará automaticamente uma notificação na interface e emitirá e-mails preventivos com relatórios técnicos e diretrizes operacionais.
              </p>
            </div>

            {/* Rules Grid */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono px-1">Gatilhos Críticos & Limiares de Alarme</h4>
              
              {alertRules.map(rule => {
                const sty = getSeverityStyles(rule.severity);
                return (
                  <div 
                    key={rule.id}
                    className="p-4 bg-[#101114] border border-brand-border rounded-xl flex flex-col gap-4 transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex gap-3 min-w-0">
                        <div className="p-2.5 bg-brand-bg rounded-xl border border-brand-border shrink-0 text-slate-400 mt-0.5">
                          {getCategoryIcon(rule.category)}
                        </div>
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold text-white flex items-center gap-2">
                            {rule.name}
                            <span className="text-[8px] uppercase tracking-wider text-slate-500 font-mono">#{rule.id}</span>
                          </h5>
                          <p className="text-[10px] text-slate-400 mt-0.5">
                            Gatilho: <span className="font-mono text-white text-[10.5px]">
                              {rule.parameter === 'incident' && 'Qualquer reporte de incidente'}
                              {rule.parameter === 'logistic_delay' && 'Qualquer expedição com status atrasado'}
                              {rule.parameter === 'equipment_status' && `Equipamento com status = ${rule.thresholdString}`}
                              {rule.parameter === 'pressure' && `Pressão > ${rule.thresholdValue} bar`}
                              {rule.parameter === 'temperature' && rule.id === 'rule-4' && `Temperatura LNG > ${rule.thresholdValue}°C`}
                              {rule.parameter === 'temperature' && rule.id !== 'rule-4' && `Temperatura normal > ${rule.thresholdValue}°C`}
                              {rule.parameter === 'stock' && `Capacidade de estoque < ${rule.thresholdValue}%`}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Rule switch toggle */}
                      <button
                        onClick={() => handleToggleRule(rule)}
                        className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer relative shrink-0 ${
                          rule.enabled ? 'bg-brand-highlight' : 'bg-brand-bg border border-brand-border'
                        }`}
                      >
                        <span className={`w-4.5 h-4.5 rounded-full bg-white block transition-transform shadow ${
                          rule.enabled ? 'translate-x-4' : 'translate-x-0'
                        }`} />
                      </button>
                    </div>

                    {/* Expandable parameters adjustment */}
                    {rule.enabled && (
                      <div className="pt-3 border-t border-brand-border/40 grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-[#0C0D10]/50 p-3 rounded-lg">
                        
                        {/* 1. Value threshold slider if numeric */}
                        {(rule.parameter === 'pressure' || rule.parameter === 'temperature' || rule.parameter === 'stock') && (
                          <div className="space-y-1.5">
                            <label className="text-[10px] text-slate-400 font-medium flex justify-between">
                              <span>Valor Limite:</span>
                              <span className="font-bold text-brand-highlight font-mono">
                                {rule.thresholdValue}
                                {rule.parameter === 'pressure' ? ' bar' : rule.parameter === 'temperature' ? '°C' : '%'}
                              </span>
                            </label>
                            <input 
                              type="range"
                              min={rule.parameter === 'pressure' ? 50 : rule.parameter === 'temperature' ? (rule.id === 'rule-4' ? -165 : 50) : 5}
                              max={rule.parameter === 'pressure' ? 300 : rule.parameter === 'temperature' ? (rule.id === 'rule-4' ? -140 : 200) : 75}
                              value={rule.thresholdValue}
                              onChange={(e) => handleSaveRuleValue(rule, Number(e.target.value))}
                              className="w-full accent-brand-highlight h-1 bg-brand-bg rounded-lg cursor-pointer"
                            />
                          </div>
                        )}

                        {/* Special parameters description */}
                        {(rule.parameter === 'incident' || rule.parameter === 'logistic_delay' || rule.parameter === 'equipment_status') && (
                          <div className="text-[10px] text-slate-500 italic">
                            Ação automática em tempo real para qualquer alteração técnica.
                          </div>
                        )}

                        {/* 2. Severity Level Dropdown */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 font-medium">Nível de Severidade:</label>
                          <select
                            value={rule.severity}
                            onChange={(e) => handleSaveRuleSeverity(rule, e.target.value as AlertRule['severity'])}
                            className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-lg py-1 px-2 text-[10px] text-white outline-none"
                          >
                            <option value="Info">Info (Baixo)</option>
                            <option value="Warning">Warning (Aviso)</option>
                            <option value="High">High (Elevado)</option>
                            <option value="Critical">Critical (Crítico)</option>
                          </select>
                        </div>

                        {/* 3. Notification channel toggle */}
                        <div className="flex flex-col gap-1.5 justify-center">
                          <span className="text-[10px] text-slate-400 font-medium">Disparo Automático de E-mail:</span>
                          <button
                            onClick={() => handleToggleRuleEmail(rule)}
                            className={`flex items-center gap-1.5 text-[10px] font-bold py-1 px-2.5 rounded border transition-all cursor-pointer w-fit ${
                              rule.notifyEmail 
                                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-900/50' 
                                : 'bg-brand-bg text-slate-400 border-brand-border hover:text-white'
                            }`}
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>{rule.notifyEmail ? 'Ativado (Email)' : 'Apenas Interface'}</span>
                          </button>
                        </div>

                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Simulated manual test alert triggers */}
            <div className="bg-[#101114] border border-brand-border rounded-xl p-5 mt-6 space-y-4">
              <div className="flex items-center gap-2">
                <Send className="w-4 h-4 text-brand-highlight" />
                <h4 className="text-xs font-bold text-white uppercase">Simulador de Disparos de Alarme (Testes HSE)</h4>
              </div>
              <p className="text-[11px] text-slate-400">
                Simule um incidente ou desvio pontual para auditar o comportamento das notificações e o fluxo automático de e-mails de alerta.
              </p>

              <form onSubmit={handleTriggerTest} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400">Título do Alerta Técnico</label>
                  <input 
                    type="text"
                    required
                    placeholder="Ex: Vazamento de Vedante Primário TK-01"
                    value={manualTitle}
                    onChange={(e) => setManualTitle(e.target.value)}
                    className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400">Canal / Categoria</label>
                  <select
                    value={manualCategory}
                    onChange={(e) => setManualCategory(e.target.value as any)}
                    className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
                  >
                    <option value="Production">Production (Ativos de Produção)</option>
                    <option value="HSE">HSE (Segurança & Ambiente)</option>
                    <option value="Equipment">Equipment (Falha Industrial)</option>
                    <option value="Stock">Stock (Reservatórios)</option>
                    <option value="Logistics">Logistics (Distribuição)</option>
                  </select>
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[10px] text-slate-400">Descrição do Evento Crítico</label>
                  <input 
                    type="text"
                    required
                    placeholder="Indique os sensores afetados e localização específica..."
                    value={manualMessage}
                    onChange={(e) => setManualMessage(e.target.value)}
                    className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400">Severidade Padrão</label>
                  <select
                    value={manualSeverity}
                    onChange={(e) => setManualSeverity(e.target.value as any)}
                    className="w-full bg-brand-bg border border-brand-border focus:border-brand-highlight/50 rounded-xl py-2 px-3 text-xs text-white outline-none"
                  >
                    <option value="Info">Info (Informativo)</option>
                    <option value="Warning">Warning (Aviso)</option>
                    <option value="High">High (Perigoso)</option>
                    <option value="Critical">Critical (Crítico)</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-brand-highlight text-brand-bg hover:bg-brand-highlight/90 font-bold text-xs py-2 px-4 rounded-xl cursor-pointer flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Disparar Alarme de Teste</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* VIEW 3: EMAILS */}
        {activeTab === 'emails' && (
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-brand-border/40 bg-[#0E0F11] shrink-0">
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-white uppercase">Lista de Subscrição do Servidor SMTP</span>
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                E-mails configurados de acordo com os perfis do EMS: 
                <span className="text-slate-300 ml-1 font-mono">Administradores: admin@smartenergy.com | Técnicos: tecnico@smartenergy.com</span>
              </p>
            </div>

            {/* List of emails dispatched */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {emailLogs.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-8">
                  <Mail className="w-10 h-10 text-slate-600 mb-2 stroke-1" />
                  <p className="text-xs font-semibold text-slate-400">Nenhum e-mail enviado ainda.</p>
                  <p className="text-[10px] text-slate-500 mt-1">Ative o canal de E-mail nos gatilhos para que os alarmes disparem notificações reais de correio eletrónico.</p>
                </div>
              ) : (
                emailLogs.map(log => (
                  <div 
                    key={log.id}
                    className="bg-[#101114] border border-brand-border/60 rounded-xl p-4 space-y-3 font-sans relative overflow-hidden"
                  >
                    {/* Status badge */}
                    <span className="absolute top-4 right-4 bg-emerald-950 text-emerald-400 border border-emerald-900/40 text-[9px] font-mono px-2 py-0.5 rounded">
                      Enviado (SMTP Sucedido)
                    </span>

                    <div className="space-y-1">
                      <div className="text-[10px] text-slate-400">
                        Assunto: <span className="text-white font-bold">{log.subject}</span>
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Destinatários: <span className="text-emerald-400 font-mono font-bold">{log.recipients.join(', ')}</span>
                      </div>
                      <div className="text-[9px] text-slate-500 font-mono">
                        Data de Envio: {log.timestamp} | ID: {log.id}
                      </div>
                    </div>

                    {/* Email Body Panel resembling a physical email client */}
                    <div className="bg-brand-bg/60 p-3 rounded-lg border border-brand-border/50 text-[11px] text-slate-300 whitespace-pre-line font-mono leading-relaxed max-h-[150px] overflow-y-auto">
                      {log.body}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
