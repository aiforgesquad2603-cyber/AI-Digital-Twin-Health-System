import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/layout/PageLayout";
import { Activity, Brain, FileHeart, HeartPulse, Stethoscope, TrendingUp } from "lucide-react";

const cards = [
  { icon: FileHeart, title: "Patient Registration", desc: "Register new patients", path: "/register", color: "text-primary" },
  { icon: Activity, title: "Health Data Input", desc: "Update health metrics", path: "/health-data", color: "text-risk-low" },
  { icon: Brain, title: "Digital Twin", desc: "View AI virtual model", path: "/digital-twin", color: "text-accent" },
  { icon: HeartPulse, title: "Disease Prediction", desc: "AI risk analysis", path: "/predictions", color: "text-risk-high" },
  { icon: Stethoscope, title: "Treatment Simulation", desc: "Test treatment options", path: "/treatment", color: "text-risk-medium" },
  { icon: TrendingUp, title: "Health Dashboard", desc: "Risk trends & overview", path: "/dashboard-view", color: "text-primary" },
];

const Dashboard = () => (
  <PageLayout subtitle="Dashboard" breadcrumb="Dashboard">
    <h2 className="text-2xl font-bold text-center mb-6">Welcome to AI Digital Twin Health System</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map((c) => (
        <Link key={c.path} to={c.path}>
          <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow cursor-pointer group">
            <c.icon className={`w-10 h-10 ${c.color} mb-3 group-hover:scale-110 transition-transform`} />
            <h3 className="font-semibold text-lg">{c.title}</h3>
            <p className="text-sm text-muted-foreground">{c.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  </PageLayout>
);

export default Dashboard;
