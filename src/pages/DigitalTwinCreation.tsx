import PageLayout from "@/components/layout/PageLayout";
import PatientProfileCard from "@/components/ui/PatientProfileCard";
import SectionCard from "@/components/ui/SectionCard";
import digitalTwinImg from "@/assets/digital-twin-body.png";

const DigitalTwinCreation = () => (
  <PageLayout subtitle="Digital Twin Creation" breadcrumb="Digital Twin Creation">
    <h2 className="text-2xl font-bold text-center mb-2">Digital Twin Creation</h2>
    <p className="text-center text-muted-foreground mb-6">AI-generated virtual model of the patient's health.</p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <PatientProfileCard />
      <div className="md:col-span-2 relative rounded-lg overflow-hidden border border-border">
        <img src={digitalTwinImg} alt="Digital Twin Body" className="w-full h-full object-cover min-h-[350px]" />
        <div className="absolute top-4 left-4 bg-foreground/70 text-primary-foreground px-3 py-2 rounded text-sm">
          <p className="text-xs opacity-80">Diabetes Risk:</p>
          <p className="text-xl font-bold">60%</p>
        </div>
        <div className="absolute top-4 right-4 bg-foreground/70 text-primary-foreground px-3 py-2 rounded text-sm">
          <p className="text-xs opacity-80">Current Health Score:</p>
          <p className="text-2xl font-bold text-center">78%</p>
        </div>
        <div className="absolute bottom-20 left-4 bg-foreground/70 text-primary-foreground px-3 py-2 rounded text-sm">
          <p className="text-xs opacity-80">Heart Risk:</p>
          <p className="font-bold">💚 Moderate</p>
        </div>
        <div className="absolute bottom-4 right-4 bg-foreground/70 text-primary-foreground px-3 py-2 rounded text-sm">
          <p className="text-xs opacity-80">Heart Rate:</p>
          <p className="text-xl font-bold">78 BPM</p>
        </div>
      </div>
    </div>

    <SectionCard title="Simulation Results">
      <div className="mb-3">
        <div className="flex items-center gap-4 mb-2">
          <span className="font-semibold">Health Status:</span>
          <span className="text-risk-medium text-sm">Moderate Risk</span>
          <span className="text-risk-high text-sm">High Risk</span>
        </div>
        <div className="h-3 rounded-full risk-bar-gradient w-full" />
      </div>
      <div className="grid grid-cols-3 gap-4 text-sm mt-4">
        <div><p className="text-muted-foreground">Diabetes Risk:</p><p className="font-bold">60%</p></div>
        <div><p className="text-muted-foreground">Heart Disease Risk:</p><p className="font-bold">Moderate</p></div>
        <div><p className="text-muted-foreground">Blood Pressure:</p><p className="font-bold text-risk-high">High</p></div>
      </div>
    </SectionCard>

    <SectionCard title="AI Simulation based on your health data">
      <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
        <li>Simulate disease risks using AI model</li>
        <li>Predict health outcomes</li>
        <li>Evaluate treatment options</li>
      </ul>
    </SectionCard>
  </PageLayout>
);

export default DigitalTwinCreation;
