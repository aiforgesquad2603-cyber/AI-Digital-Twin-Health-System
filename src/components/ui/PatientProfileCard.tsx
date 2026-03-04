import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PatientProfileCard = ({ compact }: { compact?: boolean }) => (
  <div className="bg-card rounded-lg border border-border p-5 card-elevated">
    <div className="flex items-center gap-2 mb-3">
      <div className="w-1 h-5 rounded-full bg-primary" />
      <h3 className="section-title text-base">Patient Profile</h3>
    </div>
    <div className="space-y-2 text-sm">
      <p className="text-xs text-muted-foreground">ID: 1034</p>
      <p className="font-semibold text-base">John Doe <span className="text-muted-foreground font-normal text-sm">(Age: 52)</span></p>
      <div className="grid grid-cols-2 gap-1 text-sm">
        <p><span className="text-muted-foreground">Height:</span> 176 cm</p>
        <p><span className="text-muted-foreground">Weight:</span> 82 kg</p>
        <p><span className="text-muted-foreground">Blood:</span> B+</p>
      </div>
    </div>
    {!compact && (
      <>
        <div className="h-px bg-border my-3" />
        <p className="text-sm font-medium mb-2">Vitals</p>
        <div className="space-y-1.5 text-sm">
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-risk-medium" /> 138/90 mmHg</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary" /> 124 mg/dL</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-risk-critical" /> 78 BPM</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-risk-medium" /> Cholesterol: 210 mg/dL</div>
        </div>
        <Link to="/health-data">
          <Button className="mt-4 w-full" size="sm">Update Health Data</Button>
        </Link>
      </>
    )}
  </div>
);

export default PatientProfileCard;
