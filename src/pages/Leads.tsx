import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Download, Upload, MoreHorizontal, Eye, Trash2, Filter } from "lucide-react";
import { mockLeads, sources } from "@/data/mockData";
import { Lead, LeadStatus } from "@/types/crm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const statusConfig: Record<LeadStatus, { label: string; className: string }> = {
  [LeadStatus.Lead]: { label: "Lead", className: "bg-primary/10 text-primary border-primary/20" },
  [LeadStatus.Qualified]: { label: "Qualificado", className: "bg-info/10 text-info border-info/20" },
  [LeadStatus.Proposal]: { label: "Proposta", className: "bg-warning/10 text-warning border-warning/20" },
  [LeadStatus.Won]: { label: "Ganho", className: "bg-success/10 text-success border-success/20" },
  [LeadStatus.Lost]: { label: "Perdido", className: "bg-destructive/10 text-destructive border-destructive/20" },
};

export default function Leads() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sourceFilter, setSourceFilter] = useState<string>("all");
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [newLeadOpen, setNewLeadOpen] = useState(false);
  const [newLead, setNewLead] = useState({ name: "", email: "", phone: "", source: "Google Ads" });
  const [page, setPage] = useState(1);
  const perPage = 8;

  const filtered = useMemo(() => {
    return leads.filter(l => {
      if (l.isArchived) return false;
      if (search && !l.name.toLowerCase().includes(search.toLowerCase()) && !l.email.toLowerCase().includes(search.toLowerCase())) return false;
      if (statusFilter !== "all" && l.status !== statusFilter) return false;
      if (sourceFilter !== "all" && l.source !== sourceFilter) return false;
      return true;
    });
  }, [leads, search, statusFilter, sourceFilter]);

  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  const handleAddLead = () => {
    if (!newLead.name || !newLead.email) {
      toast.error("Preencha nome e email");
      return;
    }
    if (leads.some(l => l.email === newLead.email)) {
      toast.error("Email já cadastrado");
      return;
    }
    const lead: Lead = {
      id: `l${Date.now()}`,
      ...newLead,
      status: LeadStatus.Lead,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isArchived: false,
    };
    setLeads([lead, ...leads]);
    setNewLeadOpen(false);
    setNewLead({ name: "", email: "", phone: "", source: "Google Ads" });
    toast.success("Lead adicionado com sucesso!");
  };

  const handleArchive = (id: string) => {
    setLeads(leads.map(l => l.id === id ? { ...l, isArchived: true } : l));
    toast.success("Lead arquivado");
  };

  const handleExportCSV = () => {
    const headers = "Nome,Email,Telefone,Origem,Status,Criado em\n";
    const rows = filtered.map(l => `${l.name},${l.email},${l.phone},${l.source},${l.status},${l.createdAt}`).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "leads.csv";
    a.click();
    toast.success("CSV exportado!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Leads</h1>
          <p className="text-sm text-muted-foreground mt-1">{filtered.length} leads encontrados</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleExportCSV} className="gap-1.5">
            <Download size={14} /> Exportar
          </Button>
          <Dialog open={newLeadOpen} onOpenChange={setNewLeadOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gradient-primary text-primary-foreground border-none gap-1.5">
                <Plus size={14} /> Novo Lead
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Adicionar Lead</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div><Label>Nome *</Label><Input value={newLead.name} onChange={e => setNewLead({ ...newLead, name: e.target.value })} placeholder="Nome completo" /></div>
                <div><Label>Email *</Label><Input value={newLead.email} onChange={e => setNewLead({ ...newLead, email: e.target.value })} placeholder="email@exemplo.com" type="email" /></div>
                <div><Label>Telefone</Label><Input value={newLead.phone} onChange={e => setNewLead({ ...newLead, phone: e.target.value })} placeholder="(11) 99999-9999" /></div>
                <div>
                  <Label>Origem</Label>
                  <Select value={newLead.source} onValueChange={v => setNewLead({ ...newLead, source: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {sources.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleAddLead} className="w-full gradient-primary text-primary-foreground border-none">Adicionar Lead</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 max-w-xs">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Buscar por nome ou email..." className="pl-9" value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <Select value={statusFilter} onValueChange={v => { setStatusFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos Status</SelectItem>
            {Object.values(LeadStatus).map(s => <SelectItem key={s} value={s}>{statusConfig[s].label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={sourceFilter} onValueChange={v => { setSourceFilter(v); setPage(1); }}>
          <SelectTrigger className="w-[150px]"><SelectValue placeholder="Origem" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas Origens</SelectItem>
            {sources.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl shadow-card border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Nome</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Email</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Telefone</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Origem</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-muted-foreground px-4 py-3">Valor</th>
                <th className="text-right text-xs font-semibold text-muted-foreground px-4 py-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(lead => (
                <tr key={lead.id} className="border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <Link to={`/leads/${lead.id}`} className="font-medium text-sm text-foreground hover:text-primary transition-colors">
                      {lead.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{lead.email}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{lead.phone}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{lead.source}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className={cn("text-xs font-medium", statusConfig[lead.status].className)}>
                      {statusConfig[lead.status].label}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground font-medium">
                    {lead.contractValue ? `R$ ${lead.contractValue.toLocaleString("pt-BR")}` : "—"}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link to={`/leads/${lead.id}`}>
                        <Button variant="ghost" size="icon" className="h-8 w-8"><Eye size={14} /></Button>
                      </Link>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleArchive(lead.id)}>
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-border">
            <span className="text-xs text-muted-foreground">Página {page} de {totalPages}</span>
            <div className="flex gap-1">
              <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Anterior</Button>
              <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Próxima</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
