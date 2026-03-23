import { Users, TrendingUp, DollarSign, Target } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import StatCard from "@/components/dashboard/StatCard";
import { mockLeads, mockCustomers, mockAlerts } from "@/data/mockData";
import { LeadStatus } from "@/types/crm";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const COLORS = ["hsl(217, 91%, 60%)", "hsl(142, 71%, 45%)", "hsl(38, 92%, 50%)", "hsl(0, 84%, 60%)", "hsl(280, 67%, 51%)"];

export default function Dashboard() {
  const activeLeads = mockLeads.filter(l => !l.isArchived);
  const totalLeads = activeLeads.length;
  const wonLeads = activeLeads.filter(l => l.status === LeadStatus.Won).length;
  const conversionRate = totalLeads > 0 ? ((wonLeads / totalLeads) * 100).toFixed(1) : "0";
  const mrr = mockCustomers.reduce((acc, c) => acc + c.contractValue, 0);

  const leadsBySource = activeLeads.reduce((acc, l) => {
    const existing = acc.find(a => a.source === l.source);
    if (existing) existing.count++;
    else acc.push({ source: l.source, count: 1 });
    return acc;
  }, [] as { source: string; count: number }[]);

  const leadsByStatus = Object.values(LeadStatus).map(status => ({
    status,
    count: activeLeads.filter(l => l.status === status).length,
  }));

  const monthlyData = [
    { month: "Jan", revenue: 18000, leads: 8 },
    { month: "Fev", revenue: 22500, leads: 12 },
    { month: "Mar", revenue: 26500, leads: 15 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Visão geral do seu funil de vendas</p>
      </div>

      {/* Alerts */}
      {mockAlerts.length > 0 && (
        <div className="bg-warning/10 border border-warning/20 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-warning font-semibold text-sm">⚠️ {mockAlerts.length} alertas pendentes</span>
            </div>
            <Link to="/alerts" className="text-xs text-primary font-medium hover:underline">Ver todos</Link>
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total de Leads" value={totalLeads} change="+15% vs mês anterior" changeType="positive" icon={<Users size={20} />} />
        <StatCard title="Taxa de Conversão" value={`${conversionRate}%`} change="+2.3% vs mês anterior" changeType="positive" icon={<Target size={20} />} gradient="gradient-success" />
        <StatCard title="MRR" value={`R$ ${mrr.toLocaleString("pt-BR")}`} change="+18% vs mês anterior" changeType="positive" icon={<DollarSign size={20} />} gradient="gradient-warm" />
        <StatCard title="Leads Qualificados" value={activeLeads.filter(l => l.status === LeadStatus.Qualified).length} change="3 novos esta semana" changeType="neutral" icon={<TrendingUp size={20} />} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-card rounded-xl p-5 shadow-card border border-border">
          <h3 className="text-sm font-semibold text-foreground mb-4">Receita Mensal</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="month" fontSize={12} stroke="hsl(220, 10%, 46%)" />
              <YAxis fontSize={12} stroke="hsl(220, 10%, 46%)" tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(value: number) => [`R$ ${value.toLocaleString("pt-BR")}`, "Receita"]} />
              <Area type="monotone" dataKey="revenue" stroke="hsl(217, 91%, 60%)" fill="url(#colorRevenue)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Leads by Source */}
        <div className="bg-card rounded-xl p-5 shadow-card border border-border">
          <h3 className="text-sm font-semibold text-foreground mb-4">Leads por Origem</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={leadsBySource} dataKey="count" nameKey="source" cx="50%" cy="50%" outerRadius={75} innerRadius={45}>
                {leadsBySource.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {leadsBySource.map((s, i) => (
              <div key={s.source} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                {s.source} ({s.count})
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pipeline Distribution */}
      <div className="bg-card rounded-xl p-5 shadow-card border border-border">
        <h3 className="text-sm font-semibold text-foreground mb-4">Distribuição do Funil</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={leadsByStatus}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
            <XAxis dataKey="status" fontSize={12} stroke="hsl(220, 10%, 46%)" />
            <YAxis fontSize={12} stroke="hsl(220, 10%, 46%)" />
            <Tooltip />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {leadsByStatus.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
