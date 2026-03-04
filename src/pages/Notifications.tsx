import PageLayout from "@/components/layout/PageLayout";
import SectionCard from "@/components/ui/SectionCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, AlertTriangle, CheckCircle, Info, Clock } from "lucide-react";

const notifications = [
  { id: 1, type: "critical", title: "Critical: Patient #1036 Blood Pressure Spike", desc: "Robert Wilson's BP reading: 180/110 mmHg. Immediate attention required.", time: "5 min ago", read: false },
  { id: 2, type: "warning", title: "Diabetes Risk Alert", desc: "Patient John Doe's diabetes risk increased to 65% based on latest health data.", time: "2 hours ago", read: false },
  { id: 3, type: "warning", title: "Missed Medication Alert", desc: "Patient Emily Davis has not logged medication for 3 consecutive days.", time: "4 hours ago", read: false },
  { id: 4, type: "info", title: "Health Data Updated", desc: "Patient Jane Smith updated health metrics successfully.", time: "1 day ago", read: true },
  { id: 5, type: "success", title: "Treatment Simulation Completed", desc: "Digital twin simulation for Patient #1034 completed with positive results.", time: "1 day ago", read: true },
  { id: 6, type: "info", title: "New Patient Registered", desc: "Patient Sarah Johnson (ID: #1039) has been registered.", time: "2 days ago", read: true },
];

const iconMap = { critical: AlertTriangle, warning: Bell, info: Info, success: CheckCircle };
const colorMap = { critical: "text-risk-critical", warning: "text-risk-medium", info: "text-primary", success: "text-risk-low" };

const Notifications = () => (
  <PageLayout title="Notifications" subtitle="Stay updated on patient alerts and system events." breadcrumb={["Dashboard", "Notifications"]}>
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <Badge variant="destructive" className="text-xs">{notifications.filter(n => !n.read).length} Unread</Badge>
        <Badge variant="secondary" className="text-xs">{notifications.length} Total</Badge>
      </div>
      <Button variant="outline" size="sm">Mark All as Read</Button>
    </div>

    <div className="space-y-3">
      {notifications.map((n) => {
        const Icon = iconMap[n.type as keyof typeof iconMap];
        const color = colorMap[n.type as keyof typeof colorMap];
        return (
          <div key={n.id} className={`bg-card border rounded-lg p-4 card-elevated transition-all ${!n.read ? "border-primary/30 bg-primary/[0.02]" : "border-border"}`}>
            <div className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${n.type === "critical" ? "bg-risk-critical/10" : n.type === "warning" ? "bg-risk-medium/10" : n.type === "success" ? "bg-risk-low/10" : "bg-primary/10"}`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`font-medium text-sm ${!n.read ? "" : "text-muted-foreground"}`}>{n.title}</p>
                  {!n.read && <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{n.desc}</p>
                <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />{n.time}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </PageLayout>
);

export default Notifications;
