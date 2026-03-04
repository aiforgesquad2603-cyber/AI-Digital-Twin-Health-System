import PageLayout from "@/components/layout/PageLayout";
import PatientProfileCard from "@/components/ui/PatientProfileCard";
import SectionCard from "@/components/ui/SectionCard";
import digitalTwinImg from "@/assets/digital-twin-body.png";

const DigitalTwinCreation = () => (
  <PageLayout title="Digital Twin Creation" subtitle="AI-generated virtual model of the patient's health." breadcrumb={["Dashboard", "Digital Twin"]}>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <PatientProfileCard />
      <div className="lg:col-span-2 relative rounded-lg overflow-hidden border border-border card-elevated animate-fade-in">
        <img src={digitalTwinImg} alt="Digital Twin Body" className="w-full h-full object-cover min-h-[380px]" />
        <div className="absolute top-4 left-4 bg-foreground/80 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
          <p className="text-[10px] uppercase tracking-wider opacity-70">Diabetes Risk</p>
          <p className="text-xl font-display font-bold">60%</p>
          <div className="w-16 h-1.5 rounded-full bg-primary-foreground/20 mt-1"><div className="w-[60%] h-full rounded-full bg-risk-high" /></div>
        </div>
        <div className="absolute top-4 right-4 bg-foreground/80 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg text-center">
          <p className="text-[10px] uppercase tracking-wider opacity-70">Health Score</p>
          <div className="w-14 h-14 mx-auto mt-1 rounded-full border-4 border-risk-low flex items-center justify-center">
            <span className="text-lg font-display font-bold">78%</span>
          </div>
        </div>
        <div className="absolute bottom-20 left-4 bg-foreground/80 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
          <p className="text-[10px] uppercase tracking-wider opacity-70">Heart Risk</p>
          <p className="font-semibold">💚 Moderate</p>
        </div>
        <div className="absolute bottom-4 right-4 bg-foreground/80 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
          <p className="text-[10px] uppercase tracking-wider opacity-70">Heart Rate</p>
          <p className="text-xl font-display font-bold">78 <span className="text-xs font-normal">BPM</span></p>
        </div>
      </div>
    </div>

    <SectionCard title="Simulation Results" className="mb-6">
      <div className="mb-4">
        <div className="flex items-center gap-4 mb-2 text-sm">
          <span className="font-medium">Health Status:</span>
          <span className="text-risk-medium">Moderate Risk</span>
          <span className="mx-2">→</span>
          <span className="text-risk-critical">High Risk</span>
        </div>
        <div className="h-3 rounded-full risk-bar-gradient w-full" />
      </div>
      <div className="grid grid-cols-3 gap-4 text-sm">
        <div className="p-3 rounded-lg bg-muted/50"><p className="text-muted-foreground text-xs">Diabetes Risk</p><p className="font-display font-bold text-lg">60%</p></div>
        <div className="p-3 rounded-lg bg-muted/50"><p className="text-muted-foreground text-xs">Heart Disease Risk</p><p className="font-display font-bold text-lg">Moderate</p></div>
        <div className="p-3 rounded-lg bg-muted/50"><p className="text-muted-foreground text-xs">Blood Pressure</p><p className="font-display font-bold text-lg text-risk-critical">High</p></div>
      </div>
    </SectionCard>

    <SectionCard title="AI Simulation Capabilities">
      <div className="grid grid-cols-3 gap-4">
        {[
          { emoji: "🧬", title: "Disease Risk Simulation", desc: "Simulate disease risks using AI model" },
          { emoji: "🔮", title: "Health Predictions", desc: "Predict future health outcomes" },
          { emoji: "💊", title: "Treatment Evaluation", desc: "Evaluate different treatment options" },
        ].map((item) => (
          <div key={item.title} className="p-4 rounded-lg border border-border text-center">
            <span className="text-2xl">{item.emoji}</span>
            <p className="font-semibold text-sm mt-2">{item.title}</p>
            <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  </PageLayout>
);

export default DigitalTwinCreation;
