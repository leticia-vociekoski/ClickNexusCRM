import { Lead, LeadStatus, Interaction, InteractionType, Customer, FunnelStage, Alert } from "@/types/crm";

export const funnelStages: FunnelStage[] = [
  { id: "1", name: "Novo Lead", order: 1, status: LeadStatus.Lead },
  { id: "2", name: "Qualificado", order: 2, status: LeadStatus.Qualified },
  { id: "3", name: "Proposta", order: 3, status: LeadStatus.Proposal },
  { id: "4", name: "Ganho", order: 4, status: LeadStatus.Won },
  { id: "5", name: "Perdido", order: 5, status: LeadStatus.Lost },
];

export const mockLeads: Lead[] = [
  { id: "l1", name: "Ana Silva", email: "ana@empresa.com", phone: "(11) 99999-0001", source: "Google Ads", status: LeadStatus.Lead, createdAt: "2024-03-01T10:00:00Z", updatedAt: "2024-03-15T14:00:00Z", isArchived: false, contractValue: 5000 },
  { id: "l2", name: "Carlos Oliveira", email: "carlos@startup.io", phone: "(21) 98888-0002", source: "LinkedIn", status: LeadStatus.Qualified, createdAt: "2024-02-20T09:00:00Z", updatedAt: "2024-03-14T11:00:00Z", isArchived: false, contractValue: 12000 },
  { id: "l3", name: "Maria Santos", email: "maria@corp.com.br", phone: "(31) 97777-0003", source: "Indicação", status: LeadStatus.Proposal, createdAt: "2024-02-15T08:00:00Z", updatedAt: "2024-03-10T16:00:00Z", isArchived: false, contractValue: 25000 },
  { id: "l4", name: "Pedro Costa", email: "pedro@tech.com", phone: "(41) 96666-0004", source: "Site", status: LeadStatus.Won, createdAt: "2024-01-10T14:00:00Z", updatedAt: "2024-03-01T10:00:00Z", isArchived: false, contractValue: 8500 },
  { id: "l5", name: "Julia Ferreira", email: "julia@agency.com", phone: "(51) 95555-0005", source: "Instagram", status: LeadStatus.Lead, createdAt: "2024-03-10T11:00:00Z", updatedAt: "2024-03-18T09:00:00Z", isArchived: false, contractValue: 3200 },
  { id: "l6", name: "Rafael Lima", email: "rafael@digital.com", phone: "(61) 94444-0006", source: "Google Ads", status: LeadStatus.Qualified, createdAt: "2024-02-28T13:00:00Z", updatedAt: "2024-03-12T15:00:00Z", isArchived: false, contractValue: 15000 },
  { id: "l7", name: "Fernanda Alves", email: "fernanda@mkt.com", phone: "(71) 93333-0007", source: "Facebook Ads", status: LeadStatus.Proposal, createdAt: "2024-02-10T10:00:00Z", updatedAt: "2024-03-08T12:00:00Z", isArchived: false, contractValue: 9800 },
  { id: "l8", name: "Lucas Mendes", email: "lucas@brand.com", phone: "(81) 92222-0008", source: "LinkedIn", status: LeadStatus.Lost, createdAt: "2024-01-20T09:00:00Z", updatedAt: "2024-02-28T14:00:00Z", isArchived: false, contractValue: 7500 },
  { id: "l9", name: "Camila Rocha", email: "camila@ecom.com", phone: "(91) 91111-0009", source: "Indicação", status: LeadStatus.Lead, createdAt: "2024-03-12T15:00:00Z", updatedAt: "2024-03-19T10:00:00Z", isArchived: false, contractValue: 4200 },
  { id: "l10", name: "Bruno Martins", email: "bruno@solutions.com", phone: "(11) 90000-0010", source: "Site", status: LeadStatus.Won, createdAt: "2024-01-05T08:00:00Z", updatedAt: "2024-02-20T16:00:00Z", isArchived: false, contractValue: 18000 },
  { id: "l11", name: "Isabela Souza", email: "isabela@media.com", phone: "(21) 98765-0011", source: "Google Ads", status: LeadStatus.Qualified, createdAt: "2024-03-05T12:00:00Z", updatedAt: "2024-03-17T14:00:00Z", isArchived: false, contractValue: 6700 },
  { id: "l12", name: "Thiago Pereira", email: "thiago@consulting.com", phone: "(31) 91234-0012", source: "Instagram", status: LeadStatus.Lead, createdAt: "2024-03-15T09:00:00Z", updatedAt: "2024-03-20T11:00:00Z", isArchived: false, contractValue: 11000 },
];

export const mockCustomers: Customer[] = [
  { id: "c1", leadId: "l4", contractValue: 8500, createdAt: "2024-03-01T10:00:00Z" },
  { id: "c2", leadId: "l10", contractValue: 18000, createdAt: "2024-02-20T16:00:00Z" },
];

export const mockInteractions: Interaction[] = [
  { id: "i1", leadId: "l1", type: InteractionType.Note, content: "Primeiro contato via formulário do site", createdAt: "2024-03-01T10:00:00Z" },
  { id: "i2", leadId: "l1", type: InteractionType.Call, content: "Ligação de qualificação - interessado em plano premium", createdAt: "2024-03-05T14:00:00Z" },
  { id: "i3", leadId: "l2", type: InteractionType.Meeting, content: "Reunião de apresentação do produto", createdAt: "2024-02-25T10:00:00Z" },
  { id: "i4", leadId: "l2", type: InteractionType.Message, content: "Enviado material complementar por email", createdAt: "2024-03-01T09:00:00Z" },
  { id: "i5", leadId: "l3", type: InteractionType.Meeting, content: "Apresentação da proposta comercial", createdAt: "2024-03-05T15:00:00Z" },
  { id: "i6", leadId: "l3", type: InteractionType.Note, content: "Aguardando aprovação do orçamento pelo diretor", createdAt: "2024-03-10T16:00:00Z" },
  { id: "i7", leadId: "l4", type: InteractionType.Call, content: "Fechamento do contrato - plano anual", createdAt: "2024-03-01T10:00:00Z" },
  { id: "i8", leadId: "l5", type: InteractionType.Note, content: "Lead captado via campanha de Instagram", createdAt: "2024-03-10T11:00:00Z" },
  { id: "i9", leadId: "l6", type: InteractionType.Meeting, content: "Demo do produto agendada", scheduledAt: "2024-03-25T14:00:00Z", createdAt: "2024-03-12T15:00:00Z" },
  { id: "i10", leadId: "l7", type: InteractionType.Message, content: "Proposta enviada - R$ 9.800/mês", createdAt: "2024-03-08T12:00:00Z" },
];

export const mockAlerts: Alert[] = [
  { id: "a1", type: "no_interaction", lead: mockLeads[4], daysSince: 4, message: "Lead sem interação há 4 dias" },
  { id: "a2", type: "no_response", lead: mockLeads[6], daysSince: 6, message: "Proposta sem resposta há 6 dias" },
  { id: "a3", type: "no_interaction", lead: mockLeads[8], daysSince: 3, message: "Lead sem interação há 3 dias" },
];

export const sources = ["Google Ads", "Facebook Ads", "Instagram", "LinkedIn", "Site", "Indicação"];
