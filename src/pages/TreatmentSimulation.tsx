import { useState } from "react";
import { Button } from "@/components/ui/button";
import PageLayout from "@/components/layout/PageLayout";
import PatientProfileCard from "@/components/ui/PatientProfileCard";
import SectionCard from "@/components/ui/SectionCard";
import digitalTwinImg from "@/assets/digital-twin-body.png";
import { toast } from "sonner";

const treatments = [
  { icon: "🏃", title: "Increase Exercise", desc: "+30 minutes/day", applied: false },
  { icon: "🍎", title: "Change Diet", desc: "Reduce Sugar, More Veg & Fruit", applied: false },
  { icon: "💊", title: "Medication A", desc: "Add New Medicine", applied: false },
];

const TreatmentSimulation = () => {
  const [applied, setApplied] = useState<boolean[]>([false, false, false]);

  const handleApply = (i: number) => {
    const next = [...applied];
    next[i] = !next[i];
    setApplied(next);
    toast.success(`${treatments[i].title} ${next[i] ? "applied" : "removed"}`);
  };

  const appliedCount = applied.filter(Boolean).length;

  return (
    <PageLayout subtitle="Treatment Simulation" breadcrumb="Treatment Simulation">
      <h2 className="text-2xl font-bold text-center mb-2">Treatment Simulation</h2>
      <p className="text-center text-muted-foreground mb-6">Simulate treatment options for the virtual patient.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <PatientProfileCard />
        <div className="md:col-span-2">
          <div className="relative rounded-lg overflow-hidden border border-border mb-4">
            <img src={digitalTwinImg} alt="Digital Twin" className="w-full h-64 object-cover" />
            <div className="absolute top-4 left-4 bg-risk-high/90 text-primary-foreground px-3 py-2 rounded">
              <p className="text-xs">Diabetes Risk</p><p className="text-xl font-bold">{65 - appliedCount * 12}%</p>
            </div>
            <div className="absolute top-4 right-4 bg-risk-medium/90 text-primary-foreground px-3 py-2 rounded">
              <p className="text-xs">Heart Disease Risk</p><p className="text-xl font-bold">{40 - appliedCount * 7}%</p>
            </div>
          </div>
          <div className="space-y-2">
            {treatments.map((t, i) => (
              <div key={t.title} className="flex items-center justify-between bg-card border border-border rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{t.icon}</span>
                  <div><p className="font-semibold text-sm">{t.title}</p><p className="text-xs text-muted-foreground">({t.desc})</p></div>
                </div>
                <Button size="sm" variant={applied[i] ? "destructive" : "default"} onClick={() => handleApply(i)}>
                  {applied[i] ? "Remove" : "Apply"}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SectionCard title="Treatment Simulation">
        <p className="text-sm text-muted-foreground mb-4">Test treatment and lifestyle changes results instantly...</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="font-semibold mb-2">Current Health Risks:</p>
            <div className="h-3 rounded-full risk-bar-gradient w-full mb-3" />
            <div className="text-sm space-y-1">
              <div className="flex justify-between"><span>Diabetes Risk:</span><span className="font-bold">65%</span></div>
              <div className="flex justify-between"><span>Heart Disease Risk:</span><span className="font-bold">45%</span></div>
            </div>
          </div>
          <div>
            <p className="font-semibold mb-2">Simulated Future Risks:</p>
            <div className="h-3 rounded-full bg-gradient-to-r from-risk-low via-risk-medium to-risk-low w-full mb-3" />
            <div className="text-sm space-y-1">
              <div className="flex justify-between"><span>Diabetes Risk:</span><span className="font-bold">{65 - appliedCount * 12}%</span></div>
              <div className="flex justify-between"><span>Heart Disease Risk:</span><span className="font-bold">{40 - appliedCount * 7}%</span></div>
            </div>
          </div>
          <div>
            <p className="font-semibold mb-2">Predicted Improvement:</p>
            <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
              <li>Diabetes Risk reduced by <span className="font-bold text-foreground">{appliedCount * 12}%</span></li>
              <li>Heart Disease Risk reduced by <span className="font-bold text-foreground">{appliedCount * 7}%</span></li>
              <li>Overall Health Improvement</li>
            </ul>
          </div>
        </div>
      </SectionCard>
    </PageLayout>
  );
};

export default TreatmentSimulation;
