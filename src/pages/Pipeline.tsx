import { useState } from "react";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { mockLeads, funnelStages } from "@/data/mockData";
import { Lead, LeadStatus } from "@/types/crm";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const statusColors: Record<LeadStatus, string> = {
  [LeadStatus.Lead]: "hsl(217, 91%, 60%)",
  [LeadStatus.Qualified]: "hsl(199, 89%, 48%)",
  [LeadStatus.Proposal]: "hsl(38, 92%, 50%)",
  [LeadStatus.Won]: "hsl(142, 71%, 45%)",
  [LeadStatus.Lost]: "hsl(0, 84%, 60%)",
};

export default function Pipeline() {
  const [leads, setLeads] = useState<Lead[]>(mockLeads.filter(l => !l.isArchived));

  const getLeadsByStatus = (status: LeadStatus) => leads.filter(l => l.status === status);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const leadId = result.draggableId;
    const newStatus = result.destination.droppableId as LeadStatus;
    setLeads(leads.map(l => l.id === leadId ? { ...l, status: newStatus, updatedAt: new Date().toISOString() } : l));
    toast.success(`Lead movido para ${funnelStages.find(s => s.status === newStatus)?.name}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Pipeline</h1>
        <p className="text-sm text-muted-foreground mt-1">Arraste os cards para mover leads entre etapas</p>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {funnelStages.map(stage => {
            const stageLeads = getLeadsByStatus(stage.status);
            const totalValue = stageLeads.reduce((acc, l) => acc + (l.contractValue || 0), 0);
            return (
              <div key={stage.id} className="min-w-[280px] w-[280px] flex-shrink-0">
                <div className="flex items-center justify-between mb-3 px-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: statusColors[stage.status] }} />
                    <span className="text-sm font-semibold text-foreground">{stage.name}</span>
                    <Badge variant="secondary" className="text-xs">{stageLeads.length}</Badge>
                  </div>
                  <span className="text-xs text-muted-foreground font-medium">
                    R$ {totalValue.toLocaleString("pt-BR")}
                  </span>
                </div>

                <Droppable droppableId={stage.status}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={cn(
                        "bg-kanban rounded-xl p-2 min-h-[400px] space-y-2 transition-colors",
                        snapshot.isDraggingOver && "bg-primary/5 ring-2 ring-primary/20"
                      )}
                    >
                      {stageLeads.map((lead, index) => (
                        <Draggable key={lead.id} draggableId={lead.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={cn(
                                "bg-kanban-column rounded-lg p-3 shadow-card border border-border cursor-grab active:cursor-grabbing transition-shadow",
                                snapshot.isDragging && "shadow-card-hover ring-2 ring-primary/30"
                              )}
                            >
                              <Link to={`/leads/${lead.id}`} className="block">
                                <p className="font-medium text-sm text-foreground">{lead.name}</p>
                                <p className="text-xs text-muted-foreground mt-1">{lead.email}</p>
                                <div className="flex items-center justify-between mt-3">
                                  <span className="text-xs text-muted-foreground">{lead.source}</span>
                                  {lead.contractValue && (
                                    <span className="text-xs font-semibold text-foreground">
                                      R$ {lead.contractValue.toLocaleString("pt-BR")}
                                    </span>
                                  )}
                                </div>
                              </Link>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
}
