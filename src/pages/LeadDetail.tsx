import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Phone, Mail, Globe, Calendar, MessageSquare, PhoneCall, Users, FileText, Plus, CheckCircle } from "lucide-react";
import { mockLeads, mockInteractions, mockCustomers } from "@/data/mockData";
import { InteractionType, LeadStatus } from "@/types/crm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const statusConfig: Record<LeadStatus, { label: string; className: string }> = {
  [LeadStatus.Lead]: { label: "Lead", className: "bg-primary/10 text-primary border-primary/20" },
  [LeadStatus.Qualified]: { label: "Qualificado", className: "bg-info/10 text-info border-info/20" },
  [LeadStatus.Proposal]: { label: "Proposta", className: "bg-warning/10 text-warning border-warning/20" },
  [LeadStatus.Won]: { label: "Ganho", className: "bg-success/10 text-success border-success/20" },
  [LeadStatus.Lost]: { label: "Perdido", className: "bg-destructive/10 text-destructive border-destructive/20" },
};

const interactionIcons: Record<InteractionType, typeof MessageSquare> = {
  [InteractionType.Note]: FileText,
  [InteractionType.Call]: PhoneCall,
  [InteractionType.Meeting]: Users,
  [InteractionType.Message]: MessageSquare,
};

export default function LeadDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lead = mockLeads.find(l => l.id === id);
  const interactions = mockInteractions.filter(i => i.leadId === id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const isCustomer = mockCustomers.some(c => c.leadId === id);

  const [newInteraction, setNewInteraction] = useState("");
  const [interactionType, setInteractionType] = useState<InteractionType>(InteractionType.Note);
  const [localInteractions, setLocalInteractions] = useState(interactions);

  if (!lead) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">Lead não encontrado</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/leads")}>Voltar</Button>
      </div>
    );
  }

  const handleAddInteraction = () => {
    if (!newInteraction.trim()) return;
    const interaction = {
      id: `i${Date.now()}`,
      leadId: lead.id,
      type: interactionType,
      content: newInteraction,
      createdAt: new Date().toISOString(),
    };
    setLocalInteractions([interaction, ...localInteractions]);
    setNewInteraction("");
    toast.success("Interação registrada!");
  };

  const handleConvert = () => {
    toast.success("Lead convertido em cliente com sucesso!");
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}><ArrowLeft size={18} /></Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-foreground">{lead.name}</h1>
            <Badge variant="outline" className={cn("text-xs font-medium", statusConfig[lead.status].className)}>
              {statusConfig[lead.status].label}
            </Badge>
            {isCustomer && <Badge className="bg-success/10 text-success border-success/20 text-xs">Cliente</Badge>}
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">Criado em {new Date(lead.createdAt).toLocaleDateString("pt-BR")}</p>
        </div>
        {!isCustomer && lead.status !== LeadStatus.Lost && (
          <Button onClick={handleConvert} className="gradient-success text-success-foreground border-none gap-1.5">
            <CheckCircle size={16} /> Converter em Cliente
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Info */}
        <div className="bg-card rounded-xl p-5 shadow-card border border-border space-y-4">
          <h3 className="font-semibold text-sm text-foreground">Informações</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Mail size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{lead.email}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{lead.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Globe size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{lead.source}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{new Date(lead.updatedAt).toLocaleDateString("pt-BR")}</span>
            </div>
          </div>
          {lead.contractValue && (
            <div className="pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground">Valor do contrato</p>
              <p className="text-lg font-bold text-foreground">R$ {lead.contractValue.toLocaleString("pt-BR")}</p>
            </div>
          )}
        </div>

        {/* Interactions */}
        <div className="lg:col-span-2 space-y-4">
          {/* Add Interaction */}
          <div className="bg-card rounded-xl p-5 shadow-card border border-border">
            <h3 className="font-semibold text-sm text-foreground mb-3">Nova Interação</h3>
            <div className="space-y-3">
              <Select value={interactionType} onValueChange={v => setInteractionType(v as InteractionType)}>
                <SelectTrigger className="w-[180px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value={InteractionType.Note}>📝 Nota</SelectItem>
                  <SelectItem value={InteractionType.Call}>📞 Ligação</SelectItem>
                  <SelectItem value={InteractionType.Meeting}>👥 Reunião</SelectItem>
                  <SelectItem value={InteractionType.Message}>💬 Mensagem</SelectItem>
                </SelectContent>
              </Select>
              <Textarea
                placeholder="Descreva a interação..."
                value={newInteraction}
                onChange={e => setNewInteraction(e.target.value)}
                rows={3}
              />
              <Button onClick={handleAddInteraction} size="sm" className="gradient-primary text-primary-foreground border-none gap-1.5">
                <Plus size={14} /> Registrar
              </Button>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-card rounded-xl p-5 shadow-card border border-border">
            <h3 className="font-semibold text-sm text-foreground mb-4">Histórico ({localInteractions.length})</h3>
            <div className="space-y-4">
              {localInteractions.map(interaction => {
                const Icon = interactionIcons[interaction.type];
                return (
                  <div key={interaction.id} className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <Icon size={14} className="text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <Badge variant="secondary" className="text-xs">{interaction.type}</Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(interaction.createdAt).toLocaleDateString("pt-BR")} às{" "}
                          {new Date(interaction.createdAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                      <p className="text-sm text-foreground">{interaction.content}</p>
                      {interaction.scheduledAt && (
                        <p className="text-xs text-primary mt-1">
                          📅 Agendado: {new Date(interaction.scheduledAt).toLocaleDateString("pt-BR")}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
              {localInteractions.length === 0 && (
                <p className="text-sm text-muted-foreground text-center py-8">Nenhuma interação registrada</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
