/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Admin' | 'Technician';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
  active: boolean;
}

export type EnergyType = 'Oil' | 'Gas' | 'Electricity' | 'Solar' | 'Wind';

export interface ProductionAsset {
  id: string;
  name: string;
  type: EnergyType;
  location: string;
  dailyProduction: number; // in boe/d, mscf/d, or MW
  unit: string;
  pressure: number; // bar
  temperature: number; // °C
  status: 'Active' | 'Maintenance' | 'Standby' | 'Danger';
  lastUpdated: string;
}

export interface RefiningProcess {
  id: string;
  name: string;
  streamType: string;
  throughput: number; // Tonnes/hr or bbl/hr
  capacity: number;
  qualityMetricName: string;
  qualityMetricValue: number; // percentage or grade
  qualityStatus: 'Excellent' | 'Within Limits' | 'Requires Calibration' | 'Critical';
  status: 'Operational' | 'Shutdown' | 'Maintenance' | 'Reduced Capacity';
  temperature: number;
}

export type TransitType = 'Tanker' | 'Truck' | 'Pipeline';
export type DeliveryStatus = 'In Transit' | 'Scheduled' | 'Delivered' | 'Delayed';

export interface Delivery {
  id: string;
  destination: string;
  carrierType: TransitType;
  carrierName: string;
  cargoType: string;
  volume: number;
  unit: string;
  eta: string;
  status: DeliveryStatus;
  progress: number; // 0 to 100
}

export interface FuelStock {
  id: string;
  name: string;
  type: string;
  currentLevel: number;
  capacity: number;
  unit: string;
  location: string;
}

export type IncidentSeverity = 'Low' | 'Medium' | 'High' | 'Critical';
export type IncidentStatus = 'Open' | 'Investigating' | 'Resolved';

export interface HSEIncident {
  id: string;
  title: string;
  category: 'Safety' | 'Environment' | 'Health' | 'Near Miss';
  severity: IncidentSeverity;
  date: string;
  location: string;
  description: string;
  reporter: string;
  status: IncidentStatus;
  actionTaken?: string;
}

export interface SafetyChecklist {
  id: string;
  date: string;
  checkedBy: string;
  ppeCompliance: boolean;
  gasDetectorCheck: boolean;
  fireSuppressionOk: boolean;
  emergencyExitsClear: boolean;
  valvesInspectOk: boolean;
  notes: string;
}

export interface EnvironmentalMetric {
  name: string;
  value: number;
  unit: string;
  threshold: number;
  status: 'Normal' | 'Warning' | 'Exceeded';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string; // User ID or Name
  priority: 'High' | 'Medium' | 'Low';
  status: 'To Do' | 'In Progress' | 'Completed';
  dueDate: string;
  createdBy: string;
}

export interface TeamMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  senderAvatar: string;
  message: string;
  timestamp: string;
  isNotice: boolean;
}

export type AlertSeverity = 'Info' | 'Warning' | 'High' | 'Critical';
export type AlertCategory = 'HSE' | 'Equipment' | 'Production' | 'Logistics' | 'Stock';

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  category: AlertCategory;
  timestamp: string;
  read: boolean;
  isEmailSent: boolean;
  emailRecipients?: string[];
}

export interface AlertRule {
  id: string;
  name: string;
  category: AlertCategory;
  parameter: 'pressure' | 'temperature' | 'stock' | 'incident' | 'equipment_status' | 'logistic_delay';
  condition: 'greater_than' | 'less_than' | 'equals' | 'any';
  thresholdValue: number;
  thresholdString?: string;
  enabled: boolean;
  severity: AlertSeverity;
  notifyEmail: boolean;
  emailRecipients: string[]; // Role 'Admin' or 'Technician' or specific email addresses
}

export interface EmailNotificationLog {
  id: string;
  alertId: string;
  subject: string;
  body: string;
  recipients: string[];
  timestamp: string;
  status: 'Sent' | 'Failed';
}

