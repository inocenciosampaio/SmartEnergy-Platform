/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  User, 
  ProductionAsset, 
  RefiningProcess, 
  Delivery, 
  FuelStock, 
  HSEIncident, 
  SafetyChecklist, 
  Task, 
  TeamMessage, 
  EnvironmentalMetric,
  Alert,
  AlertRule,
  EmailNotificationLog,
  AlertSeverity,
  AlertCategory
} from './types';

import { 
  PRESET_USERS, 
  INITIAL_PRODUCTION_ASSETS, 
  INITIAL_REFINING_PROCESSES, 
  INITIAL_DELIVERIES, 
  INITIAL_FUEL_STOCKS, 
  INITIAL_HSE_INCIDENTS, 
  INITIAL_SAFETY_CHECKLISTS, 
  INITIAL_ENVIRONMENTAL_METRICS, 
  INITIAL_TASKS, 
  INITIAL_MESSAGES,
  INITIAL_ALERT_RULES,
  INITIAL_ALERTS,
  INITIAL_EMAIL_LOGS,
  loadFromStorage,
  saveToStorage
} from './data/mockData';

// Modular views imports
import LoginView from './components/LoginView';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ProductionView from './components/ProductionView';
import RefiningView from './components/RefiningView';
import LogisticsView from './components/LogisticsView';
import HseView from './components/HseView';
import UsersView from './components/UsersView';
import ReportView from './components/ReportView';
import AlertsManager from './components/AlertsManager';

import { 
  Bell, 
  X, 
  AlertTriangle, 
  Mail, 
  ShieldAlert, 
  Gauge, 
  Thermometer, 
  Boxes, 
  Truck,
  Menu
} from 'lucide-react';

export default function App() {
  // Current user state (simulated session)
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    return loadFromStorage<User | null>('ems_user_session', null);
  });

  // Active Tab
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Mobile navigation drawer toggle
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Database State Model loaded from localStorage
  const [productionAssets, setProductionAssets] = useState<ProductionAsset[]>(() => 
    loadFromStorage<ProductionAsset[]>('ems_production_assets', INITIAL_PRODUCTION_ASSETS)
  );

  const [refiningProcesses, setRefiningProcesses] = useState<RefiningProcess[]>(() => 
    loadFromStorage<RefiningProcess[]>('ems_refining_processes', INITIAL_REFINING_PROCESSES)
  );

  const [deliveries, setDeliveries] = useState<Delivery[]>(() => 
    loadFromStorage<Delivery[]>('ems_deliveries', INITIAL_DELIVERIES)
  );

  const [fuelStocks, setFuelStocks] = useState<FuelStock[]>(() => 
    loadFromStorage<FuelStock[]>('ems_fuel_stocks', INITIAL_FUEL_STOCKS)
  );

  const [incidents, setIncidents] = useState<HSEIncident[]>(() => 
    loadFromStorage<HSEIncident[]>('ems_incidents', INITIAL_HSE_INCIDENTS)
  );

  const [checklists, setChecklists] = useState<SafetyChecklist[]>(() => 
    loadFromStorage<SafetyChecklist[]>('ems_checklists', INITIAL_SAFETY_CHECKLISTS)
  );

  const [envMetrics, setEnvMetrics] = useState<EnvironmentalMetric[]>(() => 
    loadFromStorage<EnvironmentalMetric[]>('ems_env_metrics', INITIAL_ENVIRONMENTAL_METRICS)
  );

  const [tasks, setTasks] = useState<Task[]>(() => 
    loadFromStorage<Task[]>('ems_tasks', INITIAL_TASKS)
  );

  const [messages, setMessages] = useState<TeamMessage[]>(() => 
    loadFromStorage<TeamMessage[]>('ems_messages', INITIAL_MESSAGES)
  );

  const [users, setUsers] = useState<User[]>(() => 
    loadFromStorage<User[]>('ems_users', PRESET_USERS)
  );

  const [alerts, setAlerts] = useState<Alert[]>(() => 
    loadFromStorage<Alert[]>('ems_alerts', INITIAL_ALERTS)
  );

  const [alertRules, setAlertRules] = useState<AlertRule[]>(() => 
    loadFromStorage<AlertRule[]>('ems_alert_rules', INITIAL_ALERT_RULES)
  );

  const [emailLogs, setEmailLogs] = useState<EmailNotificationLog[]>(() => 
    loadFromStorage<EmailNotificationLog[]>('ems_email_logs', INITIAL_EMAIL_LOGS)
  );

  // Sync state to localStorage on any modification
  useEffect(() => {
    saveToStorage('ems_user_session', currentUser);
  }, [currentUser]);

  useEffect(() => {
    saveToStorage('ems_production_assets', productionAssets);
  }, [productionAssets]);

  useEffect(() => {
    saveToStorage('ems_refining_processes', refiningProcesses);
  }, [refiningProcesses]);

  useEffect(() => {
    saveToStorage('ems_deliveries', deliveries);
  }, [deliveries]);

  useEffect(() => {
    saveToStorage('ems_fuel_stocks', fuelStocks);
  }, [fuelStocks]);

  useEffect(() => {
    saveToStorage('ems_incidents', incidents);
  }, [incidents]);

  useEffect(() => {
    saveToStorage('ems_checklists', checklists);
  }, [checklists]);

  useEffect(() => {
    saveToStorage('ems_env_metrics', envMetrics);
  }, [envMetrics]);

  useEffect(() => {
    saveToStorage('ems_tasks', tasks);
  }, [tasks]);

  useEffect(() => {
    saveToStorage('ems_messages', messages);
  }, [messages]);

  useEffect(() => {
    saveToStorage('ems_users', users);
  }, [users]);

  useEffect(() => {
    saveToStorage('ems_alerts', alerts);
  }, [alerts]);

  useEffect(() => {
    saveToStorage('ems_alert_rules', alertRules);
  }, [alertRules]);

  useEffect(() => {
    saveToStorage('ems_email_logs', emailLogs);
  }, [emailLogs]);

  // Auto-upgrade database state if older administrator data is present in localStorage
  useEffect(() => {
    // 1. Upgrade currentUser session if it has old data
    if (currentUser && currentUser.id === 'usr-1' && (currentUser.name !== 'Inocêncio Sampaio' || !currentUser.avatar.includes('inocencio'))) {
      const updatedAdmin = {
        ...currentUser,
        name: 'Inocêncio Sampaio',
        avatar: PRESET_USERS[0].avatar
      };
      setCurrentUser(updatedAdmin);
    }

    // 2. Upgrade ems_users state if it has old data
    let usersUpdated = false;
    const nextUsers = users.map(u => {
      if (u.id === 'usr-1' && (u.name !== 'Inocêncio Sampaio' || !u.avatar.includes('inocencio'))) {
        usersUpdated = true;
        return {
          ...u,
          name: 'Inocêncio Sampaio',
          avatar: PRESET_USERS[0].avatar
        };
      }
      return u;
    });
    if (usersUpdated) {
      setUsers(nextUsers);
    }

    // 3. Upgrade message senders
    let messagesUpdated = false;
    const nextMessages = messages.map(m => {
      if (m.senderId === 'usr-1' && (m.senderName !== 'Inocêncio Sampaio' || !m.senderAvatar.includes('inocencio'))) {
        messagesUpdated = true;
        return {
          ...m,
          senderName: 'Inocêncio Sampaio',
          senderAvatar: PRESET_USERS[0].avatar
        };
      }
      return m;
    });
    if (messagesUpdated) {
      setMessages(nextMessages);
    }

    // 4. Upgrade tasks createdBy
    let tasksUpdated = false;
    const nextTasks = tasks.map(t => {
      if (t.createdBy === 'Roberto Mendes') {
        tasksUpdated = true;
        return {
          ...t,
          createdBy: 'Inocêncio Sampaio'
        };
      }
      return t;
    });
    if (tasksUpdated) {
      setTasks(nextTasks);
    }
  }, []);

  // Session Handlers
  const [toasts, setToasts] = useState<{ id: string; title: string; message: string; severity: AlertSeverity; category: AlertCategory }[]>([]);

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const triggerAlert = (
    category: AlertCategory,
    title: string,
    message: string,
    defaultSeverity: AlertSeverity
  ) => {
    // Look up rule matching this category
    const matchingRule = alertRules.find(r => r.category === category && r.enabled);
    const severity = matchingRule ? matchingRule.severity : defaultSeverity;
    
    const newAlert: Alert = {
      id: `alt-${Math.floor(100 + Math.random() * 900)}-${Date.now().toString().slice(-4)}`,
      title,
      message,
      severity,
      category,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      read: false,
      isEmailSent: matchingRule ? matchingRule.notifyEmail : false
    };

    if (matchingRule && matchingRule.notifyEmail) {
      const emails = matchingRule.emailRecipients.map(r => {
        if (r === 'Admin') return 'admin@smartenergy.com';
        if (r === 'Technician') return 'tecnico@smartenergy.com';
        return r;
      });
      newAlert.emailRecipients = emails;

      const newEmailLog: EmailNotificationLog = {
        id: `elog-${Math.floor(100 + Math.random() * 900)}-${Date.now().toString().slice(-4)}`,
        alertId: newAlert.id,
        subject: `[SmartEnergy Platform - ALERTA ${severity.toUpperCase()}] ${title}`,
        body: `Caro Operador,\n\nIdentificámos um evento crítico no sistema que cruzou o gatilho configurado:\n\n- Categoria: ${category}\n- Alerta: ${title}\n- Severidade: ${severity}\n- Descrição: ${message}\n- Data/Hora: ${newAlert.timestamp}\n\nPor favor, tome as devidas ações corretivas através do portal EMS.\n\nAtenciosamente,\nSmartEnergy Platform Integrated Control Unit`,
        recipients: emails,
        timestamp: newAlert.timestamp,
        status: 'Sent'
      };

      setEmailLogs(prev => [newEmailLog, ...prev]);
    }

    setAlerts(prev => [newAlert, ...prev]);

    // Toast logic
    const toastId = `${Date.now()}-${Math.random()}`;
    setToasts(prev => [...prev, { id: toastId, title, message, severity, category }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== toastId));
    }, 6000);
  };

  const handleMarkAllAlertsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
  };

  const handleClearAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  const handleUpdateAlertRule = (updated: AlertRule) => {
    setAlertRules(prev => prev.map(r => r.id === updated.id ? updated : r));
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Upstream handlers
  const handleUpdateAsset = (updated: ProductionAsset) => {
    setProductionAssets(prev => prev.map(p => p.id === updated.id ? updated : p));

    // Automated Alert Checks
    if (updated.status === 'Danger') {
      triggerAlert(
        'Equipment',
        `Ativo de Produção em Perigo: ${updated.name}`,
        `O ativo de produção ${updated.name} em ${updated.location} entrou em estado crítico (DANGER). Pressão atual: ${updated.pressure} bar, Temperatura: ${updated.temperature}°C. Intervenção imediata recomendada.`,
        'Critical'
      );
    }

    const pressureRule = alertRules.find(r => r.parameter === 'pressure' && r.enabled);
    if (pressureRule && updated.pressure > pressureRule.thresholdValue) {
      triggerAlert(
        'Production',
        `Alerta de Pressão Elevada: ${updated.name}`,
        `Pressão no ativo ${updated.name} atingiu ${updated.pressure} bar, ultrapassando o limite nominal configurado de ${pressureRule.thresholdValue} bar.`,
        pressureRule.severity
      );
    }
    const tempRule = alertRules.find(r => r.parameter === 'temperature' && r.enabled);
    if (tempRule && updated.temperature > tempRule.thresholdValue) {
      triggerAlert(
        'Production',
        `Alerta de Temperatura Excessiva: ${updated.name}`,
        `Temperatura no ativo ${updated.name} atingiu ${updated.temperature}°C, ultrapassando o limite nominal configurado de ${tempRule.thresholdValue}°C.`,
        tempRule.severity
      );
    }
  };

  const handleAddAsset = (newAsset: Omit<ProductionAsset, 'id' | 'lastUpdated'>) => {
    const asset: ProductionAsset = {
      ...newAsset,
      id: `prod-${Math.floor(100 + Math.random() * 900)}`,
      lastUpdated: 'Registrado agora'
    };
    setProductionAssets(prev => [asset, ...prev]);

    // Check additions
    const pressureRule = alertRules.find(r => r.parameter === 'pressure' && r.enabled);
    if (pressureRule && asset.pressure > pressureRule.thresholdValue) {
      triggerAlert(
        'Production',
        `Novo Ativo Registado com Pressão Elevada: ${asset.name}`,
        `O novo ativo ${asset.name} foi registado com pressão inicial de ${asset.pressure} bar, acima do limite de ${pressureRule.thresholdValue} bar.`,
        pressureRule.severity
      );
    }
  };

  // Downstream handlers
  const handleUpdateProcess = (updated: RefiningProcess) => {
    setRefiningProcesses(prev => prev.map(r => r.id === updated.id ? updated : r));

    if (updated.status === 'Shutdown') {
      triggerAlert(
        'Equipment',
        `Paragem de Emergência: ${updated.name}`,
        `A unidade de refinação ${updated.name} foi desligada repentinamente (SHUTDOWN). Temperatura atual: ${updated.temperature}°C. Redução temporária de capacidade de processamento associada.`,
        'Critical'
      );
    }
  };

  // Logistics handlers
  const handleDispatchDelivery = (newDel: Omit<Delivery, 'id' | 'progress'>) => {
    const delivery: Delivery = {
      ...newDel,
      id: `del-${Math.floor(100 + Math.random() * 900)}`,
      progress: 0
    };
    setDeliveries(prev => [delivery, ...prev]);
  };

  const handleUpdateStocks = (updatedStocks: FuelStock[]) => {
    setFuelStocks(updatedStocks);

    const stockRule = alertRules.find(r => r.parameter === 'stock' && r.enabled);
    if (stockRule) {
      updatedStocks.forEach(s => {
        const percentage = (s.currentLevel / s.capacity) * 100;
        if (percentage < stockRule.thresholdValue) {
          triggerAlert(
            'Stock',
            `Nível Baixo de Stock: ${s.name}`,
            `O nível atual no ${s.name} caiu para ${s.currentLevel} ${s.unit} (${percentage.toFixed(1)}% de capacidade), que é inferior ao limite de gatilho de ${stockRule.thresholdValue}%.`,
            stockRule.severity
          );
        }
      });
    }
  };

  // HSE handlers
  const handleLogIncident = (newInc: Omit<HSEIncident, 'id' | 'status'>) => {
    const incident: HSEIncident = {
      ...newInc,
      id: `inc-${Math.floor(100 + Math.random() * 900)}`,
      status: 'Investigating'
    };
    setIncidents(prev => [incident, ...prev]);

    // Trigger HSE Real-time alert
    triggerAlert(
      'HSE',
      `Novo Incidente HSE Registado: ${newInc.title}`,
      `Ocorrência do tipo ${newInc.category} foi registada em ${newInc.location}. Severidade: ${newInc.severity}. Relatado por: ${newInc.reporter || 'Operador'}. Descrição: ${newInc.description}`,
      newInc.severity === 'Critical' ? 'Critical' : newInc.severity === 'High' ? 'High' : 'Warning'
    );

    // Update environmental score slightly to reflect incident
    if (newInc.category === 'Environment') {
      setEnvMetrics(prev => prev.map(met => {
        if (met.name.includes('CO2')) {
          return { ...met, value: Math.min(200, met.value + 15) };
        }
        return met;
      }));
    }
  };

  const handleUpdateIncidentStatus = (id: string, nextStatus: HSEIncident['status'], actionTaken?: string) => {
    setIncidents(prev => prev.map(inc => {
      if (inc.id === id) {
        return { ...inc, status: nextStatus, actionTaken };
      }
      return inc;
    }));
  };

  const handleSubmitChecklist = (newCheck: Omit<SafetyChecklist, 'id' | 'date' | 'checkedBy'>) => {
    const checklist: SafetyChecklist = {
      ...newCheck,
      id: `chk-${Math.floor(100 + Math.random() * 900)}`,
      date: new Date().toISOString().split('T')[0],
      checkedBy: currentUser?.name || 'Técnico Operacional'
    };
    setChecklists(prev => [checklist, ...prev]);
  };

  // Tasks handlers
  const handleAddTask = (newTask: Omit<Task, 'id' | 'createdBy'>) => {
    const task: Task = {
      ...newTask,
      id: `tsk-${Math.floor(100 + Math.random() * 900)}`,
      createdBy: currentUser?.name || 'Admin'
    };
    setTasks(prev => [task, ...prev]);
  };

  const handleUpdateTaskStatus = (id: string, nextStatus: Task['status']) => {
    setTasks(prev => prev.map(tsk => tsk.id === id ? { ...tsk, status: nextStatus } : tsk));
  };

  // Chat Communication handlers
  const handlePostMessage = (messageText: string, isNotice: boolean) => {
    if (!currentUser) return;
    const msg: TeamMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderRole: currentUser.role,
      senderAvatar: currentUser.avatar,
      message: messageText,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isNotice
    };
    setMessages(prev => [...prev, msg]);
  };

  // User list management
  const handleToggleUserActive = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, active: !u.active } : u));
  };

  // Dynamic fluctuation simulator trigger
  const handleSimulateFluctuations = () => {
    // 1. Production assets fluctuations
    const nextAssets = productionAssets.map(p => {
      if (p.status !== 'Active') return p;
      const pressureDelta = (Math.random() - 0.5) * 8;
      const tempDelta = (Math.random() - 0.5) * 4;
      const productionDelta = Math.round((Math.random() - 0.5) * 1000);
      
      return {
        ...p,
        pressure: p.pressure > 0 ? Number(Math.max(10, p.pressure + pressureDelta).toFixed(1)) : 0,
        temperature: Number(Math.max(-165, p.temperature + tempDelta).toFixed(1)),
        dailyProduction: Math.max(0, p.dailyProduction + productionDelta),
        lastUpdated: 'Flutuação simulada'
      };
    });

    setProductionAssets(nextAssets);

    // 2. Refining processes fluctuations
    const nextProcesses = refiningProcesses.map(r => {
      if (r.status !== 'Operational') return r;
      const flowDelta = Math.round((Math.random() - 0.5) * 120);
      const tempDelta = Math.round((Math.random() - 0.5) * 10);
      const metricDelta = Number((r.qualityMetricValue + (Math.random() - 0.5) * 0.4).toFixed(2));
      
      return {
        ...r,
        throughput: Math.max(0, Math.min(r.capacity, r.throughput + flowDelta)),
        temperature: Math.max(100, r.temperature + tempDelta),
        qualityMetricValue: Math.max(5, Math.min(100, metricDelta))
      };
    });

    setRefiningProcesses(nextProcesses);

    // 3. Deliveries progress updates
    const nextDeliveries = deliveries.map(d => {
      if (d.status !== 'In Transit') return d;
      const nextProgress = Math.min(100, d.progress + Math.floor(Math.random() * 8) + 2);
      // Introduce an occasional delays in transit
      const isDelayedNow = Math.random() < 0.08;
      return {
        ...d,
        progress: nextProgress,
        status: isDelayedNow ? 'Delayed' : (nextProgress === 100 ? 'Delivered' : 'In Transit')
      };
    });

    setDeliveries(nextDeliveries);

    // 4. Stocks values depletion
    const nextStocks = fuelStocks.map(s => {
      const depletion = Math.round(Math.random() * 1500);
      return {
        ...s,
        currentLevel: Math.max(2000, s.currentLevel - depletion)
      };
    });

    setFuelStocks(nextStocks);

    // 5. Environmental metrics updates
    const nextEnv = envMetrics.map(m => {
      const delta = (Math.random() - 0.5) * (m.name.includes('CO2') ? 10 : 0.2);
      return {
        ...m,
        value: Number(Math.max(1, m.value + delta).toFixed(1))
      };
    });

    setEnvMetrics(nextEnv);

    // Evaluate Rules & Trigger Alerts
    const pressureRule = alertRules.find(r => r.parameter === 'pressure' && r.enabled);
    if (pressureRule) {
      nextAssets.forEach(p => {
        if (p.pressure > pressureRule.thresholdValue) {
          triggerAlert(
            'Production',
            `Pressão Excessiva em ${p.name}`,
            `Pressão subiu para ${p.pressure} bar no ativo ${p.name}, excedendo o limite de segurança de ${pressureRule.thresholdValue} bar.`,
            pressureRule.severity
          );
        }
      });
    }

    const tempRule = alertRules.find(r => r.parameter === 'temperature' && r.enabled);
    if (tempRule) {
      nextAssets.forEach(p => {
        // Special cryogenic check for LNG Sagres (id: prod-2 or type Gas)
        if (p.type === 'Gas' && p.temperature > -155) {
          const cryoRule = alertRules.find(r => r.id === 'rule-4' && r.enabled);
          if (cryoRule) {
            triggerAlert(
              'Production',
              `Desvio Criogénico em ${p.name}`,
              `Temperatura do LNG subiu para ${p.temperature}°C no terminal ${p.name}, ultrapassando o limite nominal de -155°C.`,
              cryoRule.severity
            );
          }
        } else if (p.type !== 'Gas' && p.temperature > tempRule.thresholdValue) {
          triggerAlert(
            'Production',
            `Temperatura Excessiva em ${p.name}`,
            `Temperatura atingiu ${p.temperature}°C no ativo ${p.name}, excedendo o limite de ${tempRule.thresholdValue}°C.`,
            tempRule.severity
          );
        }
      });
    }

    const stockRule = alertRules.find(r => r.parameter === 'stock' && r.enabled);
    if (stockRule) {
      nextStocks.forEach(s => {
        const percentage = (s.currentLevel / s.capacity) * 100;
        if (percentage < stockRule.thresholdValue) {
          triggerAlert(
            'Stock',
            `Stock Crítico em ${s.name}`,
            `Capacidade volumétrica caiu para ${percentage.toFixed(1)}% (${s.currentLevel} ${s.unit}) no ${s.name}, abaixo do limite mínimo de ${stockRule.thresholdValue}%.`,
            stockRule.severity
          );
        }
      });
    }

    const delayRule = alertRules.find(r => r.parameter === 'logistic_delay' && r.enabled);
    if (delayRule) {
      nextDeliveries.forEach(d => {
        if (d.status === 'Delayed') {
          triggerAlert(
            'Logistics',
            `Atraso Logístico detetado: ${d.carrierName}`,
            `O transporte ${d.carrierName} para ${d.destination} está retido ou atrasado. ETA atualizada: ${d.eta}.`,
            delayRule.severity
          );
        }
      });
    }
  };

  // Render correct panel
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView 
            productionAssets={productionAssets}
            refiningProcesses={refiningProcesses}
            deliveries={deliveries}
            fuelStocks={fuelStocks}
            incidents={incidents}
            currentUser={currentUser!}
            onSimulateFluctuations={handleSimulateFluctuations}
          />
        );
      case 'production':
        return (
          <ProductionView 
            assets={productionAssets}
            currentUser={currentUser!}
            onUpdateAsset={handleUpdateAsset}
            onAddAsset={handleAddAsset}
          />
        );
      case 'refining':
        return (
          <RefiningView 
            processes={refiningProcesses}
            currentUser={currentUser!}
            onUpdateProcess={handleUpdateProcess}
          />
        );
      case 'logistics':
        return (
          <LogisticsView 
            deliveries={deliveries}
            fuelStocks={fuelStocks}
            currentUser={currentUser!}
            onDispatchDelivery={handleDispatchDelivery}
            onUpdateStocks={handleUpdateStocks}
          />
        );
      case 'hse':
        return (
          <HseView 
            incidents={incidents}
            checklists={checklists}
            envMetrics={envMetrics}
            currentUser={currentUser!}
            onLogIncident={handleLogIncident}
            onUpdateIncidentStatus={handleUpdateIncidentStatus}
            onSubmitChecklist={handleSubmitChecklist}
          />
        );
      case 'people':
        return (
          <UsersView 
            users={users}
            tasks={tasks}
            messages={messages}
            currentUser={currentUser!}
            onAddTask={handleAddTask}
            onUpdateTaskStatus={handleUpdateTaskStatus}
            onPostMessage={handlePostMessage}
            onToggleUserActive={handleToggleUserActive}
          />
        );
      case 'reports':
        return (
          <ReportView 
            productionAssets={productionAssets}
            refiningProcesses={refiningProcesses}
            deliveries={deliveries}
            fuelStocks={fuelStocks}
            incidents={incidents}
            checklists={checklists}
            currentUser={currentUser!}
          />
        );
      case 'alerts':
        return (
          <AlertsManager 
            alerts={alerts}
            alertRules={alertRules}
            emailLogs={emailLogs}
            currentUser={currentUser!}
            onMarkAllRead={handleMarkAllAlertsRead}
            onClearAlert={handleClearAlert}
            onUpdateAlertRule={handleUpdateAlertRule}
            onTriggerManualAlert={(title, message, category, severity) => {
              triggerAlert(category, title, message, severity);
            }}
          />
        );
      default:
        return <div className="text-white">Selecione uma secção.</div>;
    }
  };

  if (!currentUser) {
    return <LoginView onLoginSuccess={handleLogin} />;
  }

  const openIncidentsCount = incidents.filter(i => i.status !== 'Resolved').length;
  const openTasksCount = tasks.filter(t => t.assignedTo === currentUser.name && t.status !== 'Completed').length;
  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  return (
    <div className="bg-brand-bg text-brand-text min-h-screen flex flex-col overflow-hidden font-sans">
      
      {/* 1. Corporate Header */}
      <header className="h-16 bg-brand-card border-b border-brand-border flex items-center justify-between px-4 md:px-6 shrink-0 z-20">
        <div className="flex items-center gap-2 md:gap-3 min-w-0">
          {/* Mobile Hamburguer button */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 hover:bg-[#1E1F24] border border-brand-border hover:border-brand-highlight/30 rounded-lg cursor-pointer transition-all flex items-center justify-center shrink-0"
            title="Abrir Menu"
            id="btn-open-mobile-menu"
          >
            <Menu className="w-4 h-4 text-white" />
          </button>

          <div className="w-8 h-8 bg-gradient-to-tr from-orange-500 via-yellow-400 to-green-500 rounded-sm shadow-md flex items-center justify-center font-black text-white text-xs font-mono tracking-tighter shrink-0">SE</div>
          <span className="text-xs md:text-sm font-bold tracking-tight text-white uppercase truncate">
            SmartEnergy <span className="text-slate-500 font-light hidden sm:inline">| Operações Globais</span>
          </span>
        </div>
        
        <div className="flex items-center gap-3 md:gap-6">
          {/* Active HSE Status Notice directly integrated from template */}
          <div className="hidden lg:flex items-center gap-2 text-[10px] font-mono py-1 px-3 bg-red-950/30 text-red-400 border border-red-900/40 rounded animate-pulse">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
            ALERT HSE: SINES OPERAÇÕES ATIVAS
          </div>

          {/* Real-time alerts header shortcut */}
          <button 
            onClick={() => setActiveTab('alerts')}
            className="relative p-2 bg-brand-bg hover:bg-[#1E1F24]/60 text-slate-400 hover:text-white border border-brand-border hover:border-brand-highlight/30 rounded-lg cursor-pointer transition-all flex items-center justify-center"
            title="Ver Central de Alertas"
          >
            <Bell className={`w-4 h-4 ${unreadAlertsCount > 0 ? 'text-brand-highlight animate-swing' : ''}`} />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse" />
            )}
          </button>

          <div className="flex items-center gap-3 border-l border-brand-border pl-6">
            <div className="text-right">
              <div className="text-xs font-semibold leading-none text-white">{currentUser.name}</div>
              <div className="text-[9px] uppercase tracking-wider text-brand-highlight font-bold mt-0.5">
                {currentUser.role === 'Admin' ? 'Administrador de Sistemas' : 'Técnica de Manutenção'}
              </div>
            </div>
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-8 h-8 rounded-full object-cover border border-brand-border bg-brand-sidebar"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=${currentUser.name}`;
              }}
            />
          </div>
        </div>
      </header>

      {/* 2. Middle Navigation + Workspace */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Sidebar Navigation */}
        <Sidebar 
          currentUser={currentUser}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLogout={handleLogout}
          openIncidentsCount={openIncidentsCount}
          openTasksCount={openTasksCount}
          unreadAlertsCount={unreadAlertsCount}
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Workspace Frame */}
        <main className="flex-1 overflow-y-auto relative bg-brand-bg p-4 md:p-8">
          
          {/* Ambient background blur */}
          <div className="absolute top-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-900/5 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-900/5 blur-[120px] pointer-events-none" />

          <div className="max-w-7xl mx-auto space-y-6 relative z-10 animate-fadeIn">
            {renderActiveView()}
          </div>

        </main>
      </div>

      {/* 3. Corporate Footer */}
      <footer className="h-9 bg-[#0A0A0B] border-t border-brand-border px-4 md:px-6 flex items-center justify-between shrink-0 text-[9px] font-mono text-slate-500 z-20">
        <div className="truncate pr-2">UPTIME DO SISTEMA: 104d 12h 04m 22s</div>
        <div className="flex gap-3 md:gap-6 shrink-0">
          <span className="hidden sm:inline">LATÊNCIA: 12ms</span>
          <span className="hidden sm:inline">CRIPTOGRAFIA: AES-256</span>
          <span>© 2026 SmartEnergy Platform - Integrated Operations</span>
        </div>
      </footer>

      {/* Real-time Floating Toasts stack overlay */}
      <div className="fixed bottom-14 right-6 space-y-3 z-[9999] pointer-events-none max-w-sm w-full">
        {toasts.map(toast => {
          let toastBg = 'bg-slate-900 border-slate-850 text-white';
          let toastBorder = 'border-l-4 border-l-blue-500';
          let Icon = Bell;

          if (toast.severity === 'Critical') {
            toastBg = 'bg-[#180C0E]/95 border-rose-950 text-rose-100 backdrop-blur-md';
            toastBorder = 'border-l-4 border-l-rose-500';
            Icon = ShieldAlert;
          } else if (toast.severity === 'High') {
            toastBg = 'bg-[#1E110A]/95 border-orange-950 text-orange-100 backdrop-blur-md';
            toastBorder = 'border-l-4 border-l-orange-500';
            Icon = AlertTriangle;
          } else if (toast.severity === 'Warning') {
            toastBg = 'bg-[#1D170A]/95 border-amber-950 text-amber-100 backdrop-blur-md';
            toastBorder = 'border-l-4 border-l-amber-500';
            Icon = AlertTriangle;
          }

          return (
            <div 
              key={toast.id}
              className={`p-4 rounded-xl border shadow-2xl flex items-start gap-3 pointer-events-auto transition-all duration-300 transform translate-x-0 animate-fadeIn ${toastBg} ${toastBorder}`}
            >
              <div className="p-2 bg-black/40 rounded-lg shrink-0 mt-0.5">
                <Icon className="w-4 h-4 text-brand-highlight" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-bold font-mono tracking-tight uppercase text-brand-highlight">
                    EMS ALERTA • {toast.severity}
                  </span>
                  <button 
                    onClick={() => removeToast(toast.id)}
                    className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white cursor-pointer transition-all"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <h5 className="text-xs font-bold text-white mt-1">{toast.title}</h5>
                <p className="text-[10px] text-slate-300 mt-1 leading-normal">{toast.message}</p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
