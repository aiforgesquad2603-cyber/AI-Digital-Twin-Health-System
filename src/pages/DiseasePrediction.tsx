import PageLayout from "@/components/layout/PageLayout";
import PatientProfileCard from "@/components/ui/PatientProfileCard";
import SectionCard from "@/components/ui/SectionCard";
import digitalTwinImg from "@/assets/digital-twin-body.png";

const DiseasePrediction = () => (
  <PageLayout title="Disease Prediction" subtitle="AI health risk analysis based on patient's data." breadcrumb={["Dashboard", "Disease Prediction"]}>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <PatientProfileCard />
      <div className="lg:col-span-2 space-y-4">
        <div className="relative rounded-lg overflow-hidden border border-border card-elevated">
          <img src={digitalTwinImg} alt="Digital Twin" className="w-full h-64 object-cover" />
          <div className="absolute top-4 left-4 bg-risk-critical/90 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
            <p className="text-[10px] uppercase tracking-wider opacity-80">Diabetes Risk</p><p className="text-xl font-display font-bold">65%</p>
          </div>
          <div className="absolute top-4 right-4 bg-risk-medium/90 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
            <p className="text-[10px] uppercase tracking-wider opacity-80">Heart Disease</p><p className="text-xl font-display font-bold">40%</p>
          </div>
          <div className="absolute bottom-4 left-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
            <p className="text-[10px] uppercase tracking-wider opacity-80">Stroke Risk</p><p className="text-xl font-display font-bold">40%</p>
          </div>
          <div className="absolute bottom-4 right-4 bg-risk-medium/90 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
            <p className="text-[10px] uppercase tracking-wider opacity-80">Blood Pressure</p><p className="text-xl font-display font-bold">MEDIUM</p>
          </div>
        </div>
        <SectionCard title="AI Recommendations">
          <ul className="space-y-2">
            {["Monitor blood sugar regularly", "Consider lifestyle changes and medication", "Maintain a healthy diet and exercise regularly"].map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm"><span className="w-1.5 h-1.5 rounded-full bg-risk-critical mt-1.5 shrink-0" />{r}</li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </div>

    <SectionCard title="Treatment Impact Simulation" className="mb-6">
      <p className="text-sm text-muted-foreground mb-4">Test treatment and lifestyle change impact on health risks.</p>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { icon: "🏃", title: "Increase Exercise", desc: "+30 minutes/day" },
          { icon: "🍎", title: "Change Diet", desc: "Reduce Sugar, More Fruit" },
          { icon: "💊", title: "Medication A", desc: "Add New Medicine" },
        ].map((item) => (
          <div key={item.title} className="bg-muted/50 rounded-lg p-4 text-center border border-border">
            <span className="text-2xl">{item.icon}</span>
            <p className="font-semibold text-sm mt-2">{item.title}</p>
            <p className="text-xs text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="font-semibold text-sm mb-2">Current Health Risks:</p>
          <div className="h-2.5 rounded-full risk-bar-gradient w-full mb-3" />
          <div className="text-sm space-y-1">
            <div className="flex justify-between"><span className="text-muted-foreground">Diabetes Risk</span><span className="font-bold text-risk-critical">High: 65%</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Heart Disease</span><span className="font-bold text-risk-medium">40%</span></div>
          </div>
        </div>
        <div>
          <p className="font-semibold text-sm mb-2">Simulated Future Risks:</p>
          <div className="h-2.5 rounded-full bg-gradient-to-r from-risk-safe via-risk-low to-risk-medium w-full mb-3" />
          <div className="text-sm space-y-1">
            <div className="flex justify-between"><span className="text-muted-foreground">Diabetes Risk</span><span className="font-bold text-risk-medium">30%</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Heart Disease</span><span className="font-bold text-risk-low">20%</span></div>
          </div>
        </div>
      </div>
    </SectionCard>
  </PageLayout>
);

export default DiseasePrediction;
