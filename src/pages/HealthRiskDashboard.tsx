import PageLayout from "@/components/layout/PageLayout";
import PatientProfileCard from "@/components/ui/PatientProfileCard";
import SectionCard from "@/components/ui/SectionCard";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const trendData = [
  { year: "2026", diabetes: 40, heart: 35, bp: 38 },
  { year: "Jul", diabetes: 42, heart: 36, bp: 37 },
  { year: "2027", diabetes: 48, heart: 38, bp: 38 },
  { year: "Jul", diabetes: 52, heart: 40, bp: 39 },
  { year: "2028", diabetes: 58, heart: 42, bp: 40 },
  { year: "Jul", diabetes: 62, heart: 44, bp: 41 },
  { year: "2029", diabetes: 65, heart: 40, bp: 42 },
];

const HealthRiskDashboard = () => (
  <PageLayout subtitle="Health Risk Dashboard" breadcrumb="Health Risk Dashboard">
    <h2 className="text-2xl font-bold text-center mb-2">Health Risk Dashboard</h2>
    <p className="text-center text-muted-foreground mb-6">Real-time overview of patient's health risks and trends.</p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <PatientProfileCard />
      <div className="md:col-span-2 space-y-6">
        <SectionCard title="Current Risk Overview">
          <div className="grid grid-cols-3 gap-4 text-center">
            {[
              { label: "Diabetes Risk", value: "65%", color: "text-risk-high" },
              { label: "Heart Disease Risk", value: "40%", color: "text-risk-medium" },
              { label: "Blood Pressure Risk", value: "MEDIUM", color: "text-primary" },
            ].map((r) => (
              <div key={r.label} className="p-4">
                <div className={`text-3xl font-bold ${r.color}`}>{r.value}</div>
                <p className="text-sm text-muted-foreground mt-1">{r.label}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Health Risk Trends">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis domain={[30, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="diabetes" stroke="hsl(0 84% 60%)" name="Diabetes Risk" strokeWidth={2} dot />
              <Line type="monotone" dataKey="heart" stroke="hsl(38 92% 50%)" name="Heart Disease" strokeWidth={2} dot />
              <Line type="monotone" dataKey="bp" stroke="hsl(199 89% 48%)" name="Blood Pressure" strokeWidth={2} dot />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>
    </div>

    <SectionCard title="Future Risk Prediction">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="font-semibold mb-3">Current Health Risks:</p>
          <div className="h-3 rounded-full risk-bar-gradient w-full mb-3" />
          <div className="text-sm space-y-2">
            <div className="flex justify-between"><span>Diabetes Risk</span><span className="font-bold text-risk-high">65%</span></div>
            <div className="flex justify-between"><span>Heart Disease Risk:</span><span className="font-bold text-risk-medium">20%</span></div>
          </div>
        </div>
        <div>
          <p className="font-semibold mb-3">Future Risk Prediction:</p>
          <div className="space-y-2">
            {[
              { year: "2026", status: "Normal", risk: "65%", color: "bg-risk-low" },
              { year: "2027", status: "40%", risk: "40%", color: "bg-risk-medium" },
              { year: "2028", status: "65%", risk: "20%", color: "bg-risk-high" },
            ].map((r) => (
              <div key={r.year} className="flex items-center gap-3 text-sm">
                <span className="font-semibold w-12">{r.year}</span>
                <span>⚠</span>
                <span className={`${r.color} text-primary-foreground px-2 py-0.5 rounded text-xs`}>{r.status}</span>
                <span className="ml-auto">⚠ {r.risk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  </PageLayout>
);

export default HealthRiskDashboard;
