export enum LeadStatus {
  Lead = "Lead",
  Qualified = "Qualified",
  Proposal = "Proposal",
  Won = "Won",
  Lost = "Lost",
}

export enum InteractionType {
  Note = "Note",
  Call = "Call",
  Meeting = "Meeting",
  Message = "Message",
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
  isArchived: boolean;
  contractValue?: number;
}

export interface Customer {
  id: string;
  leadId: string;
  contractValue: number;
  createdAt: string;
  lead?: Lead;
}

export interface Interaction {
  id: string;
  leadId: string;
  type: InteractionType;
  content: string;
  scheduledAt?: string;
  createdAt: string;
}

export interface FunnelStage {
  id: string;
  name: string;
  order: number;
  status: LeadStatus;
}

export interface FileEntity {
  id: string;
  leadId: string;
  fileUrl: string;
  fileType: string;
  createdAt: string;
}

export interface DashboardStats {
  totalLeads: number;
  conversionRate: number;
  mrr: number;
  leadsBySource: { source: string; count: number }[];
  leadsByStatus: { status: string; count: number }[];
  monthlyRevenue: { month: string; revenue: number }[];
  recentLeads: Lead[];
}

export interface Alert {
  id: string;
  type: "no_interaction" | "no_response";
  lead: Lead;
  daysSince: number;
  message: string;
}
