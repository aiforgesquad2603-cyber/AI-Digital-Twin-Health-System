import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SectionCard from "@/components/ui/SectionCard";
import PageLayout from "@/components/layout/PageLayout";
import { toast } from "sonner";

const HealthDataInput = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Health data saved!");
  };

  return (
    <PageLayout subtitle="Health Data Input" breadcrumb="Health Data Input">
      <h2 className="text-2xl font-bold text-center mb-2">Health Data Input</h2>
      <p className="text-center text-muted-foreground mb-6">Regularly update your health information below.</p>
      <form onSubmit={handleSubmit}>
        <SectionCard title="Health Metrics">
          <div className="grid grid-cols-2 gap-4">
            <div><Label>Blood Pressure</Label><Input placeholder="e.g. 120 / 80" /></div>
            <div><Label>Blood Sugar Level</Label><Input placeholder="Enter mg/dL" /></div>
            <div><Label>Heart Rate</Label><Input placeholder="Enter BPM" /></div>
            <div><Label>Cholesterol</Label><Input placeholder="Enter level" /></div>
          </div>
        </SectionCard>
        <SectionCard title="Lifestyle Details">
          <div className="space-y-4">
            <div className="flex items-center gap-8 border-b border-border pb-3">
              <span className="font-medium w-48">Do you Smoke?</span>
              <RadioGroup defaultValue="yes" className="flex gap-4">
                <div className="flex items-center gap-1"><RadioGroupItem value="yes" id="smoke-y" /><Label htmlFor="smoke-y">Yes</Label></div>
                <div className="flex items-center gap-1"><RadioGroupItem value="no" id="smoke-n" /><Label htmlFor="smoke-n">No</Label></div>
              </RadioGroup>
            </div>
            <div className="flex items-center gap-8 border-b border-border pb-3">
              <span className="font-medium w-48">Exercise Frequency:</span>
              <Select><SelectTrigger className="w-40"><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent><SelectItem value="daily">Daily</SelectItem><SelectItem value="weekly">Weekly</SelectItem><SelectItem value="rarely">Rarely</SelectItem><SelectItem value="never">Never</SelectItem></SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-8 border-b border-border pb-3">
              <span className="font-medium w-48">Diet Type:</span>
              <Select><SelectTrigger className="w-40"><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent><SelectItem value="veg">Vegetarian</SelectItem><SelectItem value="nonveg">Non-Vegetarian</SelectItem><SelectItem value="vegan">Vegan</SelectItem></SelectContent>
              </Select>
            </div>
            <div>
              <Label>Additional Notes:</Label>
              <Textarea placeholder="Enter any additional health notes..." className="mt-1" />
            </div>
          </div>
        </SectionCard>
        <div className="text-center"><Button type="submit" size="lg" className="px-12">Submit</Button></div>
      </form>
    </PageLayout>
  );
};

export default HealthDataInput;
