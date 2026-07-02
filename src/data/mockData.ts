/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  User, 
  ProductionAsset, 
  RefiningProcess, 
  Delivery, 
  FuelStock, 
  HSEIncident, 
  SafetyChecklist, 
  EnvironmentalMetric, 
  Task, 
  TeamMessage,
  Alert,
  AlertRule,
  EmailNotificationLog
} from '../types';

export const PRESET_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Inocêncio Sampaio',
    email: 'admin@smartenergy.com',
    role: 'Admin',
    avatar: '/src/assets/images/inocencio_sampaio_avatar_1783022368624.jpg',
    department: 'Direção Geral / Operações',
    active: true
  },
  {
    id: 'usr-2',
    name: 'Ana Silva',
    email: 'tecnico@smartenergy.com',
    role: 'Technician',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    department: 'Manutenção & Engenharia',
    active: true
  },
  {
    id: 'usr-3',
    name: 'Pedro Santos',
    email: 'pedro.santos@smartenergy.com',
    role: 'Technician',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    department: 'Refinaria Sines / HSE',
    active: true
  },
  {
    id: 'usr-4',
    name: 'Inês Oliveira',
    email: 'ines.oliveira@smartenergy.com',
    role: 'Technician',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150',
    department: 'Logística & Distribuição',
    active: true
  }
];

export const INITIAL_PRODUCTION_ASSETS: ProductionAsset[] = [
  {
    id: 'prod-1',
    name: 'Plataforma Offshore Alpha-One',
    type: 'Oil',
    location: 'Bacia de Campos - Atlântico Sul',
    dailyProduction: 125000,
    unit: 'bbl/d',
    pressure: 184.5,
    temperature: 68.2,
    status: 'Active',
    lastUpdated: 'Agora mesmo'
  },
  {
    id: 'prod-2',
    name: 'Terminal de Gás Natural LNG Sagres',
    type: 'Gas',
    location: 'Porto de Sines - Setúbal',
    dailyProduction: 45.2,
    unit: 'Mscf/d',
    pressure: 82.1,
    temperature: -161.4, // Gás Liquefeito
    status: 'Active',
    lastUpdated: 'Há 2 min'
  },
  {
    id: 'prod-3',
    name: 'Parque Solar Fotovoltaico Alentejo-Sun',
    type: 'Solar',
    location: 'Ourique - Baixo Alentejo',
    dailyProduction: 185.0,
    unit: 'MW',
    pressure: 0, // Não aplicável para Solar
    temperature: 32.5, // temp dos painéis
    status: 'Active',
    lastUpdated: 'Há 5 min'
  },
  {
    id: 'prod-4',
    name: 'Complexo Eólico Vento-Norte',
    type: 'Wind',
    location: 'Guarda - Serra da Estrela',
    dailyProduction: 92.4,
    unit: 'MW',
    pressure: 0,
    temperature: 14.8,
    status: 'Active',
    lastUpdated: 'Há 12 min'
  },
  {
    id: 'prod-5',
    name: 'Central Hidroelétrica do Zêzere',
    type: 'Electricity',
    location: 'Castelo do Bode - Santarém',
    dailyProduction: 110.0,
    unit: 'MW',
    pressure: 12.4, // pressão da coluna de água
    temperature: 18.1,
    status: 'Maintenance',
    lastUpdated: 'Há 1 hora'
  },
  {
    id: 'prod-6',
    name: 'Sonda de Exploração Offshore Beta-Explorer',
    type: 'Oil',
    location: 'Bacia de Peniche - Margem Oeste',
    dailyProduction: 0,
    unit: 'bbl/d',
    pressure: 245.8,
    temperature: 95.3,
    status: 'Standby',
    lastUpdated: 'Há 4 min'
  }
];

export const INITIAL_REFINING_PROCESSES: RefiningProcess[] = [
  {
    id: 'ref-1',
    name: 'Unidade de Destilação Atmosférica (CDU-1)',
    streamType: 'Refinação de Crude',
    throughput: 4200,
    capacity: 5000,
    qualityMetricName: 'Fração de Nafta %',
    qualityMetricValue: 18.4,
    qualityStatus: 'Within Limits',
    status: 'Operational',
    temperature: 345
  },
  {
    id: 'ref-2',
    name: 'Conversor Catalítico de Leito Fluido (FCC-3)',
    streamType: 'Cracking para Gasolina',
    throughput: 2800,
    capacity: 3000,
    qualityMetricName: 'Índice de Octanas (RON)',
    qualityMetricValue: 95.8,
    qualityStatus: 'Excellent',
    status: 'Operational',
    temperature: 520
  },
  {
    id: 'ref-3',
    name: 'Unidade de Hidrodessulfuração (HDS-2)',
    streamType: 'Purificação de Diesel',
    throughput: 1950,
    capacity: 2500,
    qualityMetricName: 'Teor de Enxofre (ppm)',
    qualityMetricValue: 8.5, // Máximo legal de 10ppm na UE
    qualityStatus: 'Excellent',
    status: 'Operational',
    temperature: 320
  },
  {
    id: 'ref-4',
    name: 'Subestação de Eletrólise Hidrogénio Verde',
    streamType: 'Gás Renovável',
    throughput: 450,
    capacity: 500,
    qualityMetricName: 'Pureza de H2 %',
    qualityMetricValue: 99.98,
    qualityStatus: 'Excellent',
    status: 'Operational',
    temperature: 82
  },
  {
    id: 'ref-5',
    name: 'Desasfaltadora por Solvente (SDA-1)',
    streamType: 'Fração Pesada',
    throughput: 850,
    capacity: 1200,
    qualityMetricName: 'Viscosidade cSt',
    qualityMetricValue: 420,
    qualityStatus: 'Requires Calibration',
    status: 'Reduced Capacity',
    temperature: 110
  }
];

export const INITIAL_DELIVERIES: Delivery[] = [
  {
    id: 'del-1',
    destination: 'Roterdão - Países Baixos',
    carrierType: 'Tanker',
    carrierName: 'Navio-Tanque Total-Ambition',
    cargoType: 'Crudo Brent de Sines',
    volume: 850000,
    unit: 'bbl',
    eta: '2026-07-06',
    status: 'In Transit',
    progress: 45
  },
  {
    id: 'del-2',
    destination: 'Aeroporto Humberto Delgado - Lisboa',
    carrierType: 'Pipeline',
    carrierName: 'Oleoduto Central Português (OCP)',
    cargoType: 'Combustível de Aviação Jet A-1',
    volume: 12000,
    unit: 'm³',
    eta: 'Hoje - Contínuo',
    status: 'In Transit',
    progress: 95
  },
  {
    id: 'del-3',
    destination: 'Central de Ciclo Combinado de Tapada',
    carrierType: 'Pipeline',
    carrierName: 'Gasoduto Ibérico Link Norte',
    cargoType: 'Gás Natural Hidratado',
    volume: 340000,
    unit: 'Nm³',
    eta: 'Hoje - Contínuo',
    status: 'In Transit',
    progress: 100
  },
  {
    id: 'del-4',
    destination: 'Depósito de Distribuição - Porto Coimbra',
    carrierType: 'Truck',
    carrierName: 'Camião Cisterna Volvo FM-460',
    cargoType: 'Diesel Excelente Aditivado',
    volume: 45,
    unit: 'm³',
    eta: '2026-07-02 16:30',
    status: 'Scheduled',
    progress: 10
  },
  {
    id: 'del-5',
    destination: 'Terminal Marítimo de Marselha - França',
    carrierType: 'Tanker',
    carrierName: 'Gaseificador Sines-Navigator',
    cargoType: 'Gás Liquefeito LNG',
    volume: 145000,
    unit: 'm³',
    eta: '2026-07-08',
    status: 'Scheduled',
    progress: 0
  },
  {
    id: 'del-6',
    destination: 'Parque Logístico Madrid - Espanha',
    carrierType: 'Truck',
    carrierName: 'Comboio de Camiões Eco-Diesel',
    cargoType: 'Gasolina Super 98',
    volume: 180,
    unit: 'm³',
    eta: '2026-07-01 (Atrasado)',
    status: 'Delayed',
    progress: 80
  }
];

export const INITIAL_FUEL_STOCKS: FuelStock[] = [
  {
    id: 'stock-1',
    name: 'Depósito Gigante 01-Crude',
    type: 'Petróleo Bruto',
    currentLevel: 420000,
    capacity: 600000,
    unit: 'bbl',
    location: 'Parque de Tanques A - Sines'
  },
  {
    id: 'stock-2',
    name: 'Depósito Criogénico LNG-B',
    type: 'Gás Natural Liquefeito',
    currentLevel: 85000,
    capacity: 100000,
    unit: 'm³',
    location: 'Cais de Gás - Sines'
  },
  {
    id: 'stock-3',
    name: 'Tanque 104-Diesel Premium',
    type: 'Diesel Refinado',
    currentLevel: 142000,
    capacity: 150000,
    unit: 'bbl',
    location: 'Parque de Refinados - Leça da Palmeira'
  },
  {
    id: 'stock-4',
    name: 'Tanque 205-Gasolina 95',
    type: 'Gasolina',
    currentLevel: 68000,
    capacity: 120000,
    unit: 'bbl',
    location: 'Parque de Refinados - Leça da Palmeira'
  },
  {
    id: 'stock-5',
    name: 'Banco de Baterias Tesla Megapack 3',
    type: 'Eletricidade Acumulada',
    currentLevel: 320,
    capacity: 400,
    unit: 'MWh',
    location: 'Subestação Parque Solar Alentejo'
  }
];

export const INITIAL_HSE_INCIDENTS: HSEIncident[] = [
  {
    id: 'inc-1',
    title: 'Fuga hidráulica menor no guindaste sul da plataforma Alpha-One',
    category: 'Environment',
    severity: 'Low',
    date: '2026-06-28',
    location: 'Plataforma Alpha-One, Deck C',
    description: 'Foi detetada uma ligeira perda de fluido hidráulico (aprox. 1.5 litros) na mangueira de alta pressão do guindaste principal. A área foi contida imediatamente com materiais absorventes.',
    reporter: 'Ana Silva',
    status: 'Resolved',
    actionTaken: 'Substituição da mangueira danificada e limpeza completa da bacia de retenção secundária. Sem impacto marinho.'
  },
  {
    id: 'inc-2',
    title: 'Discrepância de temperatura no permutador de calor CDU-1',
    category: 'Safety',
    severity: 'Medium',
    date: '2026-07-01',
    location: 'Unidade de Destilação Atmosférica, Sines',
    description: 'Os sensores registaram uma oscilação na temperatura de saída da fração intermédia, superando o limite nominal em 8°C. Sistema de alarme preventivo disparou.',
    reporter: 'Pedro Santos',
    status: 'Investigating',
    actionTaken: 'Válvula de controlo de bypass reencaminhada temporariamente. Equipa de instrumentação técnica está a calibrar os sensores.'
  },
  {
    id: 'inc-3',
    title: 'Utilização incorreta de arnês por subempreiteiro em trabalho de altura',
    category: 'Safety',
    severity: 'High',
    date: '2026-06-15',
    location: 'Sonda Beta-Explorer, Torre Principal',
    description: 'Técnico de empresa externa iniciou subida na estrutura sem fixar o segundo mosquetão de segurança à linha de vida de segurança dupla regulamentar. Detetado por inspetor HSE.',
    reporter: 'Inês Oliveira',
    status: 'Resolved',
    actionTaken: 'Trabalho interrompido de imediato. Aplicação de aviso disciplinar ao trabalhador e palestra de reciclagem de segurança obrigatória para toda a subempreiteira.'
  }
];

export const INITIAL_SAFETY_CHECKLISTS: SafetyChecklist[] = [
  {
    id: 'chk-1',
    date: '2026-07-02',
    checkedBy: 'Ana Silva',
    ppeCompliance: true,
    gasDetectorCheck: true,
    fireSuppressionOk: true,
    emergencyExitsClear: true,
    valvesInspectOk: true,
    notes: 'Inspeção matinal de rotina realizada com sucesso em todas as áreas operacionais do turno. Sem desvios.'
  },
  {
    id: 'chk-2',
    date: '2026-07-01',
    checkedBy: 'Pedro Santos',
    ppeCompliance: true,
    gasDetectorCheck: true,
    fireSuppressionOk: true,
    emergencyExitsClear: true,
    valvesInspectOk: false,
    notes: 'A válvula manual de drenagem rápida do reservatório T-302 apresentava ligeira rigidez na rotação. Solicitada lubrificação.'
  }
];

export const INITIAL_ENVIRONMENTAL_METRICS: EnvironmentalMetric[] = [
  {
    name: 'Emissões Diárias de CO2',
    value: 142.5,
    unit: 'Toneladas',
    threshold: 180.0,
    status: 'Normal'
  },
  {
    name: 'Qualidade do Efluente Hidrológico (pH)',
    value: 7.2,
    unit: 'pH',
    threshold: 8.5, // Deve estar entre 6.5 e 8.5
    status: 'Normal'
  },
  {
    name: 'Índice de Qualidade do Ar (AQI) Local',
    value: 42,
    unit: 'Índice',
    threshold: 100, // Acima de 100 é insalubre para indústrias
    status: 'Normal'
  },
  {
    name: 'Taxa de Reaproveitamento de Resíduos',
    value: 94.2,
    unit: '%',
    threshold: 85.0, // Meta corporativa mínima
    status: 'Normal'
  }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'tsk-1',
    title: 'Inspecionar Válvula de Alívio de Pressão (PSV-405)',
    description: 'Realizar ensaio hidrostático e calibrar limites de pressão na válvula principal da unidade Alpha-One.',
    assignedTo: 'Ana Silva',
    priority: 'High',
    status: 'In Progress',
    dueDate: '2026-07-03',
    createdBy: 'Inocêncio Sampaio'
  },
  {
    id: 'tsk-2',
    title: 'Atualizar Relatório Mensal de Pegada de Carbono',
    description: 'Compilar os dados de queima de flare (gas flaring) e as emissões combinadas das termoelétricas para submissão à APA (Agência Portuguesa do Ambiente).',
    assignedTo: 'Pedro Santos',
    priority: 'Medium',
    status: 'To Do',
    dueDate: '2026-07-10',
    createdBy: 'Inocêncio Sampaio'
  },
  {
    id: 'tsk-3',
    title: 'Instalação de Sensores IoT no Parque Solar Alentejo',
    description: 'Instalar e ligar 14 novos pirómetros no inversor 4 para medição precisa de radiação incidente e detetar anomalias de sombreamento de poeira.',
    assignedTo: 'Ana Silva',
    priority: 'Medium',
    status: 'Completed',
    dueDate: '2026-06-30',
    createdBy: 'Ana Silva'
  },
  {
    id: 'tsk-4',
    title: 'Planear rota alternativa para Navio Total-Ambition',
    description: 'Alteração climática no Mar do Norte obriga a reprogramação de rota marítima e reagendamento de slots portuários em Roterdão.',
    assignedTo: 'Inês Oliveira',
    priority: 'High',
    status: 'To Do',
    dueDate: '2026-07-04',
    createdBy: 'Inocêncio Sampaio'
  }
];

export const INITIAL_MESSAGES: TeamMessage[] = [
  {
    id: 'msg-1',
    senderId: 'usr-1',
    senderName: 'Inocêncio Sampaio',
    senderRole: 'Admin',
    senderAvatar: '/src/assets/images/inocencio_sampaio_avatar_1783022368624.jpg',
    message: 'Boas-vindas a todos ao Portal EMS da SmartEnergy Platform. Este sistema integrado gere as nossas atividades globais.',
    timestamp: '2026-07-02 08:30',
    isNotice: true
  },
  {
    id: 'msg-2',
    senderId: 'usr-2',
    senderName: 'Ana Silva',
    senderRole: 'Technician',
    senderAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    message: 'Bom dia! O checklist de segurança matinal foi carregado com sucesso. Tudo em conformidade, exceto uma ligeira rigidez na purga T-302.',
    timestamp: '2026-07-02 09:12',
    isNotice: false
  },
  {
    id: 'msg-3',
    senderId: 'usr-3',
    senderName: 'Pedro Santos',
    senderRole: 'Technician',
    senderAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    message: 'Aviso à equipa de refinação: a calibração do CDU-1 está planeada para começar às 14:00. Prevemos uma descida de throughput temporária para 3,800 bbl/hr.',
    timestamp: '2026-07-02 10:05',
    isNotice: false
  }
];

export const INITIAL_ALERT_RULES: AlertRule[] = [
  {
    id: 'rule-1',
    name: 'Incidentes HSE de Severidade Elevada/Crítica',
    category: 'HSE',
    parameter: 'incident',
    condition: 'any',
    thresholdValue: 0,
    enabled: true,
    severity: 'Critical',
    notifyEmail: true,
    emailRecipients: ['Admin', 'Technician']
  },
  {
    id: 'rule-2',
    name: 'Pressão Excessiva em Ativos de Produção',
    category: 'Production',
    parameter: 'pressure',
    condition: 'greater_than',
    thresholdValue: 200, // bar
    enabled: true,
    severity: 'High',
    notifyEmail: true,
    emailRecipients: ['Admin', 'Technician']
  },
  {
    id: 'rule-3',
    name: 'Temperatura Anómala em Processamento',
    category: 'Production',
    parameter: 'temperature',
    condition: 'greater_than',
    thresholdValue: 120, // °C
    enabled: true,
    severity: 'Warning',
    notifyEmail: false,
    emailRecipients: ['Technician']
  },
  {
    id: 'rule-4',
    name: 'Limite Criogénico LNG Ultrapassado',
    category: 'Production',
    parameter: 'temperature',
    condition: 'greater_than',
    thresholdValue: -155, // °C (Gás liquefeito deve estar abaixo de -160, subir acima de -155 é perigoso)
    enabled: true,
    severity: 'Critical',
    notifyEmail: true,
    emailRecipients: ['Admin', 'Technician']
  },
  {
    id: 'rule-5',
    name: 'Rutura de Stock de Combustíveis (Nível < 25%)',
    category: 'Stock',
    parameter: 'stock',
    condition: 'less_than',
    thresholdValue: 25, // %
    enabled: true,
    severity: 'High',
    notifyEmail: true,
    emailRecipients: ['Admin']
  },
  {
    id: 'rule-6',
    name: 'Falha ou Perigo em Equipamento Crítico',
    category: 'Equipment',
    parameter: 'equipment_status',
    condition: 'equals',
    thresholdValue: 0,
    thresholdString: 'Danger',
    enabled: true,
    severity: 'Critical',
    notifyEmail: true,
    emailRecipients: ['Admin', 'Technician']
  },
  {
    id: 'rule-7',
    name: 'Atrasos de Expedição Logística',
    category: 'Logistics',
    parameter: 'logistic_delay',
    condition: 'any',
    thresholdValue: 0,
    enabled: true,
    severity: 'Warning',
    notifyEmail: true,
    emailRecipients: ['Technician']
  }
];

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'alt-1',
    title: 'Atraso Logístico Detetado',
    message: 'O comboio de camiões Eco-Diesel com destino ao Parque Logístico Madrid está atrasado. ETA ultrapassada há mais de 12 horas.',
    severity: 'Warning',
    category: 'Logistics',
    timestamp: '2026-07-02 11:45',
    read: false,
    isEmailSent: true,
    emailRecipients: ['tecnico@smartenergy.com', 'ines.oliveira@smartenergy.com']
  },
  {
    id: 'alt-2',
    title: 'Nível Crítico de Stock - Tesla Megapack 3',
    message: 'Nível de stock de energia acumulada na subestação do Parque Solar Alentejo caiu para 320 MWh (80% da capacidade nominal - Alerta de acompanhamento de carga).',
    severity: 'Info',
    category: 'Stock',
    timestamp: '2026-07-02 10:15',
    read: true,
    isEmailSent: false
  },
  {
    id: 'alt-3',
    title: 'Ativação de Protocolo de Investigação HSE',
    message: 'Incidente HSE detetado: Temperatura excessiva na Unidade de Destilação Atmosférica CDU-1 sob investigação.',
    severity: 'High',
    category: 'HSE',
    timestamp: '2026-07-01 15:30',
    read: true,
    isEmailSent: true,
    emailRecipients: ['admin@smartenergy.com', 'pedro.santos@smartenergy.com']
  }
];

export const INITIAL_EMAIL_LOGS: EmailNotificationLog[] = [
  {
    id: 'elog-1',
    alertId: 'alt-1',
    subject: '[SmartEnergy Platform - ALERTA WARNING] Atraso Logístico Detetado',
    body: 'Caro Técnico,\n\nIdentificámos um atraso no despacho para o Parque Logístico Madrid (Comboio de Camiões Eco-Diesel). Detalhes: ETA ultrapassada.\n\nPor favor, contacte o transportador.\n\nSmartEnergy Platform Integrated Operations Unit',
    recipients: ['tecnico@smartenergy.com', 'ines.oliveira@smartenergy.com'],
    timestamp: '2026-07-02 11:45',
    status: 'Sent'
  },
  {
    id: 'elog-2',
    alertId: 'alt-3',
    subject: '[SmartEnergy Platform - ALERTA HIGH] Ativação de Protocolo de Investigação HSE',
    body: 'Caro Administrador,\n\nFoi reportado um incidente HSE preventivo na Unidade de Destilação Atmosférica CDU-1 devido a desvio térmico.\n\nPor favor, verifique o painel de HSE para coordenar a equipa técnica.\n\nSmartEnergy Platform Integrated Operations Unit',
    recipients: ['admin@smartenergy.com', 'pedro.santos@smartenergy.com'],
    timestamp: '2026-07-01 15:30',
    status: 'Sent'
  }
];

// LocalStorage helpers
export const loadFromStorage = <T>(key: string, initialData: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialData;
  } catch (error) {
    console.error(`Error loading ${key} from storage:`, error);
    return initialData;
  }
};

export const saveToStorage = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to storage:`, error);
  }
};
