import PageLayout from "@/components/layout/PageLayout";
import SectionCard from "@/components/ui/SectionCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Eye, FileText, MoreHorizontal } from "lucide-react";
import { Link } from "react-router-dom";

const patients = [
  { id: 1034, name: "John Doe", age: 52, risk: "High", score: 78, lastVisit: "2024-12-01", status: "Active" },
  { id: 1035, name: "Jane Smith", age: 34, risk: "Low", score: 92, lastVisit: "2024-11-28", status: "Active" },
  { id: 1036, name: "Robert Wilson", age: 67, risk: "Critical", score: 45, lastVisit: "2024-12-03", status: "Urgent" },
  { id: 1037, name: "Emily Davis", age: 41, risk: "Medium", score: 71, lastVisit: "2024-11-30", status: "Active" },
  { id: 1038, name: "Michael Brown", age: 58, risk: "High", score: 62, lastVisit: "2024-12-02", status: "Follow-up" },
  { id: 1039, name: "Sarah Johnson", age: 29, risk: "Low", score: 95, lastVisit: "2024-11-25", status: "Active" },
];

const riskColor = (risk: string) => {
  switch (risk) {
    case "Critical": return "bg-risk-critical/10 text-risk-critical border-risk-critical/20";
    case "High": return "bg-risk-high/10 text-risk-high border-risk-high/20";
    case "Medium": return "bg-risk-medium/10 text-risk-medium border-risk-medium/20";
    default: return "bg-risk-low/10 text-risk-low border-risk-low/20";
  }
};

const DoctorPanel = () => (
  <PageLayout title="Doctor Panel" subtitle="Manage patients and view health summaries." breadcrumb={["Dashboard", "Doctor Panel"]}>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {[
        { label: "Total Patients", value: "1,247", sub: "12 new this week" },
        { label: "Critical Cases", value: "8", sub: "Requires attention" },
        { label: "Appointments Today", value: "14", sub: "3 pending" },
        { label: "Avg Health Score", value: "74%", sub: "↑ 2% from last month" },
      ].map((s) => (
        <div key={s.label} className="bg-card border border-border rounded-lg p-4 card-elevated">
          <p className="text-2xl font-display font-bold">{s.value}</p>
          <p className="text-sm font-medium">{s.label}</p>
          <p className="text-xs text-muted-foreground">{s.sub}</p>
        </div>
      ))}
    </div>

    <SectionCard title="Patient List">
      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search patients..." className="pl-9" />
        </div>
        <Link to="/register"><Button size="sm">+ Add Patient</Button></Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="pb-3 font-medium">Patient</th>
              <th className="pb-3 font-medium">Age</th>
              <th className="pb-3 font-medium">Risk Level</th>
              <th className="pb-3 font-medium">Health Score</th>
              <th className="pb-3 font-medium">Last Visit</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8"><AvatarFallback className="text-xs bg-primary/10 text-primary">{p.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                    <div><p className="font-medium">{p.name}</p><p className="text-xs text-muted-foreground">#{p.id}</p></div>
                  </div>
                </td>
                <td className="py-3">{p.age}</td>
                <td className="py-3"><Badge variant="outline" className={riskColor(p.risk)}>{p.risk}</Badge></td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-muted"><div className={`h-full rounded-full ${p.score > 80 ? "bg-risk-low" : p.score > 60 ? "bg-risk-medium" : "bg-risk-critical"}`} style={{ width: `${p.score}%` }} /></div>
                    <span className="text-xs font-mono">{p.score}%</span>
                  </div>
                </td>
                <td className="py-3 text-muted-foreground">{p.lastVisit}</td>
                <td className="py-3"><Badge variant={p.status === "Urgent" ? "destructive" : "secondary"} className="text-xs">{p.status}</Badge></td>
                <td className="py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><FileText className="h-3.5 w-3.5" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-3.5 w-3.5" /></Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  </PageLayout>
);

export default DoctorPanel;
