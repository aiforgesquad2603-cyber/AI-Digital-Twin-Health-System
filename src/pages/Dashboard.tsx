import { Link } from "react-router-dom";
import { Activity, Brain, FileHeart, HeartPulse, Stethoscope, TrendingUp, Users, AlertTriangle, CheckCircle2, Clock } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import StatCard from "@/components/ui/StatCard";
import SectionCard from "@/components/ui/SectionCard";
import { Badge } from "@/components/ui/badge";

const quickLinks = [
  { icon: FileHeart, title: "Patient Registration", desc: "Register new patients", path: "/register" },
  { icon: Activity, title: "Health Data Input", desc: "Update health metrics", path: "/health-data" },
  { icon: Brain, title: "Digital Twin", desc: "View AI virtual model", path: "/digital-twin" },
  { icon: HeartPulse, title: "Disease Prediction", desc: "AI risk analysis", path: "/predictions" },
  { icon: Stethoscope, title: "Treatment Sim", desc: "Test treatment options", path: "/treatment" },
  { icon: TrendingUp, title: "Risk Dashboard", desc: "Risk trends & overview", path: "/dashboard-view" },
];

const recentAlerts = [
  { type: "warning", message: "Blood pressure elevated — 138/90 mmHg", time: "2 hours ago" },
  { type: "critical", message: "Diabetes risk increased to 65%", time: "1 day ago" },
  { type: "info", message: "Health data updated successfully", time: "2 days ago" },
];

const Dashboard = () => (
  <PageLayout title="Dashboard" subtitle="Welcome back, John. Here's your health overview." breadcrumb={["Dashboard"]}>
    {/* Stats */}
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <StatCard icon={Users} label="Total Patients" value="1,247" change="+12%" trend="up" />
      <StatCard icon={HeartPulse} label="Health Score" value="78%" change="-3%" trend="down" />
      <StatCard icon={AlertTriangle} label="Active Alerts" value="5" change="+2" trend="down" />
      <StatCard icon={CheckCircle2} label="Simulations Run" value="342" change="+28" trend="up" />
    </div>

    {/* Alerts */}
    <SectionCard title="Recent Alerts" className="mb-6">
      <div className="space-y-3">
        {recentAlerts.map((alert, i) => (
          <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 animate-fade-in" style={{ animationDelay: `${i * 100}ms` }}>
            <div className={`w-2 h-2 rounded-full shrink-0 ${
              alert.type === "critical" ? "bg-risk-critical" : alert.type === "warning" ? "bg-risk-medium" : "bg-primary"
            }`} />
            <p className="text-sm flex-1">{alert.message}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
              <Clock className="w-3 h-3" />
              {alert.time}
            </div>
          </div>
        ))}
      </div>
    </SectionCard>

    {/* Quick Links */}
    <SectionCard title="Quick Actions">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {quickLinks.map((c, i) => (
          <Link key={c.path} to={c.path}>
            <div className="p-4 rounded-lg border border-border hover:border-primary/30 transition-all group cursor-pointer card-elevated animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
              <c.icon className="w-8 h-8 text-primary mb-2 group-hover:scale-110 transition-transform" />
              <p className="font-semibold text-sm">{c.title}</p>
              <p className="text-xs text-muted-foreground">{c.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </SectionCard>
  </PageLayout>
);

export default Dashboard;
