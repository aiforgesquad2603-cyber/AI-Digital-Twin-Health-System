import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PatientProfileCard = () => (
  <div className="bg-card rounded-lg border border-border p-5">
    <h3 className="section-title font-bold mb-3">Patient Profile</h3>
    <div className="h-px bg-border mb-3" />
    <div className="space-y-1 text-sm">
      <p className="text-muted-foreground">ID: 1034</p>
      <p className="font-semibold">⚙ John Doe <span className="text-muted-foreground font-normal">(Age: 52)</span></p>
      <p>Height: 176 cm</p>
      <p>Weight: 82 kg</p>
      <p>Blood Group: B+</p>
    </div>
    <div className="mt-3 space-y-1 text-sm">
      <p className="font-semibold">Blood Pressure</p>
      <p>🟢 138 / 90 mmHg</p>
      <p>🕐 124 mg/dL</p>
      <p>🔴 78 BPM</p>
      <p>🟡 Cholesterol: 210 mg/dL</p>
    </div>
    <Link to="/health-data">
      <Button className="mt-4 w-full" size="sm">Update Health Data</Button>
    </Link>
  </div>
);

export default PatientProfileCard;
