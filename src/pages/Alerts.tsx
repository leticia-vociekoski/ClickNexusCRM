import { mockAlerts } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { AlertTriangle, Clock, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Alerts() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Alertas</h1>
        <p className="text-sm text-muted-foreground mt-1">{mockAlerts.length} alertas pendentes</p>
      </div>

      <div className="space-y-3">
        {mockAlerts.map(alert => (
          <div key={alert.id} className="bg-card rounded-xl p-4 shadow-card border border-border flex items-center gap-4">
            <div className={cn(
              "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
              alert.type === "no_interaction" ? "bg-warning/10" : "bg-destructive/10"
            )}>
              {alert.type === "no_interaction" ? (
                <Clock size={18} className="text-warning" />
              ) : (
                <AlertTriangle size={18} className="text-destructive" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{alert.lead.name}</p>
              <p className="text-xs text-muted-foreground">{alert.message}</p>
            </div>
            <Badge variant="outline" className={cn(
              "text-xs shrink-0",
              alert.type === "no_interaction" ? "border-warning/20 text-warning" : "border-destructive/20 text-destructive"
            )}>
              {alert.daysSince} dias
            </Badge>
            <Link to={`/leads/${alert.lead.id}`}>
              <Button variant="outline" size="sm" className="gap-1.5 shrink-0">
                <Eye size={14} /> Ver Lead
              </Button>
            </Link>
          </div>
        ))}

        {mockAlerts.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-sm">Nenhum alerta pendente 🎉</p>
          </div>
        )}
      </div>
    </div>
  );
}
