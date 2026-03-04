import PageLayout from "@/components/layout/PageLayout";
import PatientProfileCard from "@/components/ui/PatientProfileCard";
import SectionCard from "@/components/ui/SectionCard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Badge } from "@/components/ui/badge";

const trendData = [
  { year: "2024", diabetes: 40, heart: 35, bp: 38 },
  { year: "Jul", diabetes: 42, heart: 36, bp: 37 },
  { year: "2025", diabetes: 48, heart: 38, bp: 38 },
  { year: "Jul", diabetes: 52, heart: 40, bp: 39 },
  { year: "2026", diabetes: 58, heart: 42, bp: 40 },
  { year: "Jul", diabetes: 62, heart: 44, bp: 41 },
  { year: "2027", diabetes: 65, heart: 40, bp: 42 },
];

const HealthRiskDashboard = () => (
  <PageLayout title="Health Risk Dashboard" subtitle="Real-time overview of patient's health risks and trends." breadcrumb={["Dashboard", "Health Risk Dashboard"]}>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <PatientProfileCard />
      <div className="lg:col-span-2 space-y-6">
        <SectionCard title="Current Risk Overview">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Diabetes Risk", value: "65%", color: "text-risk-critical", bg: "bg-risk-critical/10" },
              { label: "Heart Disease", value: "40%", color: "text-risk-medium", bg: "bg-risk-medium/10" },
              { label: "Blood Pressure", value: "MEDIUM", color: "text-primary", bg: "bg-primary/10" },
            ].map((r) => (
              <div key={r.label} className={`p-4 rounded-lg text-center ${r.bg}`}>
                <p className={`text-2xl font-display font-bold ${r.color}`}>{r.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{r.label}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Health Risk Trends">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
              <XAxis dataKey="year" tick={{ fontSize: 12 }} />
              <YAxis domain={[30, 100]} tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(220 13% 91%)", fontSize: "12px" }} />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Line type="monotone" dataKey="diabetes" stroke="hsl(0 72% 51%)" name="Diabetes" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="heart" stroke="hsl(38 92% 50%)" name="Heart Disease" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="bp" stroke="hsl(196 94% 42%)" name="Blood Pressure" strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </div>

    <SectionCard title="Future Risk Prediction">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="font-semibold text-sm mb-3">Current Health Risks:</p>
          <div className="h-2.5 rounded-full risk-bar-gradient w-full mb-3" />
          <div className="text-sm space-y-2">
            <div className="flex justify-between"><span className="text-muted-foreground">Diabetes Risk</span><span className="font-bold text-risk-critical">65%</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Heart Disease Risk</span><span className="font-bold text-risk-medium">20%</span></div>
          </div>
        </div>
        <div>
          <p className="font-semibold text-sm mb-3">Future Predictions:</p>
          <div className="space-y-2">
            {[
              { year: "2026", label: "Normal", risk: "65%" },
              { year: "2027", label: "40%", risk: "40%" },
              { year: "2028", label: "65%", risk: "20%" },
            ].map((r) => (
              <div key={r.year} className="flex items-center gap-3 text-sm p-2 rounded bg-muted/50">
                <Badge variant="outline" className="font-mono text-xs">{r.year}</Badge>
                <span className="flex-1">{r.label}</span>
                <Badge variant="destructive" className="text-xs">⚠ {r.risk}</Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  </PageLayout>
);

export default HealthRiskDashboard;
