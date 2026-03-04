import PageLayout from "@/components/layout/PageLayout";
import PatientProfileCard from "@/components/ui/PatientProfileCard";
import SectionCard from "@/components/ui/SectionCard";
import digitalTwinImg from "@/assets/digital-twin-body.png";

const DiseasePrediction = () => (
  <PageLayout subtitle="Disease Prediction" breadcrumb="Disease Prediction">
    <h2 className="text-2xl font-bold text-center mb-2">Disease Prediction</h2>
    <p className="text-center text-muted-foreground mb-6">AI health risk analysis based on patient's data.</p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <PatientProfileCard />
      <div className="md:col-span-2">
        <div className="relative rounded-lg overflow-hidden border border-border mb-4">
          <img src={digitalTwinImg} alt="Digital Twin" className="w-full h-64 object-cover" />
          <div className="absolute top-4 left-4 bg-risk-high/90 text-primary-foreground px-3 py-2 rounded">
            <p className="text-xs">Diabetes Risk</p><p className="text-xl font-bold">65%</p>
          </div>
          <div className="absolute top-4 right-4 bg-risk-medium/90 text-primary-foreground px-3 py-2 rounded">
            <p className="text-xs">Heart Disease Risk</p><p className="text-xl font-bold">40%</p>
          </div>
          <div className="absolute bottom-4 left-4 bg-primary/90 text-primary-foreground px-3 py-2 rounded">
            <p className="text-xs">Blood Pressure Risk</p><p className="text-xl font-bold">40%</p>
          </div>
          <div className="absolute bottom-4 right-4 bg-risk-medium/90 text-primary-foreground px-3 py-2 rounded">
            <p className="text-xs">Blood Pressure Risk</p><p className="text-xl font-bold">MEDIUM</p>
          </div>
        </div>
        <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
          <li>Monitor blood sugar regularly</li>
          <li>Consider lifestyle changes and medication</li>
          <li>Maintain a healthy diet and exercise regularly.</li>
        </ul>
      </div>
    </div>

    <SectionCard title="Treatment Simulation">
      <p className="text-sm text-muted-foreground mb-4">Test treatment and lifestyle change impact on health risks.</p>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { icon: "🏃", title: "Increase Exercise", desc: "+30 minutes/day" },
          { icon: "🍎", title: "Change Diet", desc: "Reduce Sugar, More Fruit" },
          { icon: "💊", title: "Medication A", desc: "Add New Medicine" },
        ].map((item) => (
          <div key={item.title} className="bg-muted rounded-lg p-3 text-center text-sm">
            <span className="text-2xl">{item.icon}</span>
            <p className="font-semibold mt-1">{item.title}</p>
            <p className="text-muted-foreground text-xs">{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="font-semibold mb-2">Current Health Risks:</p>
          <div className="h-3 rounded-full risk-bar-gradient w-full mb-3" />
          <div className="text-sm space-y-1">
            <div className="flex justify-between"><span>Diabetes Risk</span><span className="font-bold text-risk-high">High: 65%</span></div>
            <div className="flex justify-between"><span>Heart Disease Risk</span><span className="font-bold text-risk-medium">40%</span></div>
          </div>
        </div>
        <div>
          <p className="font-semibold mb-2">Simulated Future Risks:</p>
          <div className="h-3 rounded-full bg-gradient-to-r from-risk-low via-risk-medium to-risk-low w-full mb-3" />
          <div className="text-sm space-y-1">
            <div className="flex justify-between"><span>Diabetes Risk</span><span className="font-bold text-risk-medium">30%</span></div>
            <div className="flex justify-between"><span>Heart Disease Risk</span><span className="font-bold text-risk-low">20%</span></div>
          </div>
        </div>
      </div>
    </SectionCard>
  </PageLayout>
);

export default DiseasePrediction;
