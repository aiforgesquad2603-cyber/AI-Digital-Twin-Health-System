import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

const StatCard = ({ icon: Icon, label, value, change, trend, className }: StatCardProps) => (
  <div className={`bg-card rounded-lg border border-border p-4 card-elevated animate-fade-in ${className || ""}`}>
    <div className="flex items-start justify-between">
      <div className="w-10 h-10 rounded-lg stat-card-gradient flex items-center justify-center">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      {change && (
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
          trend === "up" ? "bg-risk-low/10 text-risk-low" : 
          trend === "down" ? "bg-risk-critical/10 text-risk-critical" : 
          "bg-muted text-muted-foreground"
        }`}>
          {change}
        </span>
      )}
    </div>
    <p className="text-2xl font-display font-bold mt-3">{value}</p>
    <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
  </div>
);

export default StatCard;
