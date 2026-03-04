import { useState } from "react";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/layout/PageLayout";
import PatientProfileCard from "@/components/ui/PatientProfileCard";
import SectionCard from "@/components/ui/SectionCard";
import digitalTwinImg from "@/assets/digital-twin-body.png";
import { toast } from "sonner";
import { Check, X } from "lucide-react";

const treatments = [
  { icon: "🏃", title: "Increase Exercise", desc: "+30 minutes/day" },
  { icon: "🍎", title: "Change Diet", desc: "Reduce Sugar, More Veg & Fruit" },
  { icon: "💊", title: "Medication A", desc: "Add New Medicine" },
];

const TreatmentSimulation = () => {
  const [applied, setApplied] = useState<boolean[]>([false, false, false]);
  const handleApply = (i: number) => {
    const next = [...applied]; next[i] = !next[i]; setApplied(next);
    toast.success(`${treatments[i].title} ${next[i] ? "applied" : "removed"}`);
  };
  const count = applied.filter(Boolean).length;

  return (
    <PageLayout title="Treatment Simulation" subtitle="Simulate treatment options for the virtual patient." breadcrumb={["Dashboard", "Treatment Simulation"]}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <PatientProfileCard />
        <div className="lg:col-span-2 space-y-4">
          <div className="relative rounded-lg overflow-hidden border border-border card-elevated">
            <img src={digitalTwinImg} alt="Digital Twin" className="w-full h-64 object-cover" />
            <div className="absolute top-4 left-4 bg-risk-critical/90 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
              <p className="text-[10px] uppercase tracking-wider opacity-80">Diabetes Risk</p>
              <p className="text-xl font-display font-bold">{65 - count * 12}%</p>
            </div>
            <div className="absolute top-4 right-4 bg-risk-medium/90 backdrop-blur-sm text-primary-foreground px-3 py-2 rounded-lg">
              <p className="text-[10px] uppercase tracking-wider opacity-80">Heart Disease</p>
              <p className="text-xl font-display font-bold">{40 - count * 7}%</p>
            </div>
          </div>
          <div className="space-y-2">
            {treatments.map((t, i) => (
              <div key={t.title} className={`flex items-center justify-between rounded-lg p-4 border transition-all card-elevated ${applied[i] ? "border-risk-low bg-risk-low/5" : "border-border bg-card"}`}>
                <div className="flex items-center gap-3">
                  <span className="text-xl">{t.icon}</span>
                  <div><p className="font-semibold text-sm">{t.title}</p><p className="text-xs text-muted-foreground">{t.desc}</p></div>
                </div>
                <Button size="sm" variant={applied[i] ? "outline" : "default"} onClick={() => handleApply(i)} className="gap-1.5">
                  {applied[i] ? <><X className="w-3 h-3" /> Remove</> : <><Check className="w-3 h-3" /> Apply</>}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionCard title="Simulation Results">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="font-semibold text-sm mb-2">Current Risks:</p>
            <div className="h-2.5 rounded-full risk-bar-gradient w-full mb-3" />
            <div className="text-sm space-y-1">
              <div className="flex justify-between"><span className="text-muted-foreground">Diabetes</span><span className="font-bold">65%</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Heart Disease</span><span className="font-bold">45%</span></div>
            </div>
          </div>
          <div>
            <p className="font-semibold text-sm mb-2">Simulated Risks:</p>
            <div className="h-2.5 rounded-full bg-gradient-to-r from-risk-safe via-risk-low to-risk-medium w-full mb-3" />
            <div className="text-sm space-y-1">
              <div className="flex justify-between"><span className="text-muted-foreground">Diabetes</span><span className="font-bold text-risk-low">{65 - count * 12}%</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Heart Disease</span><span className="font-bold text-risk-low">{40 - count * 7}%</span></div>
            </div>
          </div>
          <div>
            <p className="font-semibold text-sm mb-2">Predicted Improvement:</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm"><span className="w-2 h-2 rounded-full bg-risk-low" /> Diabetes reduced by <span className="font-bold">{count * 12}%</span></div>
              <div className="flex items-center gap-2 text-sm"><span className="w-2 h-2 rounded-full bg-risk-low" /> Heart Disease reduced by <span className="font-bold">{count * 7}%</span></div>
              <div className="flex items-center gap-2 text-sm"><span className="w-2 h-2 rounded-full bg-primary" /> Overall improvement active</div>
            </div>
          </div>
        </div>
      </SectionCard>
    </PageLayout>
  );
};

export default TreatmentSimulation;
