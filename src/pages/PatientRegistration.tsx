import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import SectionCard from "@/components/ui/SectionCard";
import PageLayout from "@/components/layout/PageLayout";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const PatientRegistration = () => {
  const navigate = useNavigate();
  const [gender, setGender] = useState("male");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Patient registered successfully!");
    navigate("/dashboard");
  };

  return (
    <PageLayout title="Patient Registration" subtitle="Register a new patient into the system." breadcrumb={["Patient Registration"]}>
      <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">
        <SectionCard title="Personal Information">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div><Label>Full Name</Label><Input placeholder="Enter full name" className="mt-1" /></div>
            <div>
              <Label>Gender</Label>
              <RadioGroup value={gender} onValueChange={setGender} className="flex gap-4 mt-2">
                {["male", "female", "other"].map(g => (
                  <div key={g} className="flex items-center gap-1.5"><RadioGroupItem value={g} id={g} /><Label htmlFor={g} className="capitalize">{g}</Label></div>
                ))}
              </RadioGroup>
            </div>
            <div>
              <Label>Title</Label>
              <Select><SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent><SelectItem value="mr">Mr</SelectItem><SelectItem value="mrs">Mrs</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div><Label>Age</Label><Input placeholder="Enter age" type="number" className="mt-1" /></div>
            <div><Label>Height (cm)*</Label><Input placeholder="Enter height" type="number" className="mt-1" /></div>
            <div><Label>Weight (kg)*</Label><Input placeholder="Enter weight" type="number" className="mt-1" /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <Label>Blood Group</Label>
              <Select><SelectTrigger className="mt-1"><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>{["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div><Label>Phone Number</Label><Input placeholder="Enter phone number" className="mt-1" /></div>
          </div>
          <div className="mt-4"><Label>Email</Label><Input placeholder="Enter email address" type="email" className="mt-1" /></div>
        </SectionCard>

        <SectionCard title="Health Information">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div><Label>Blood Pressure</Label><Input placeholder="e.g, 120/80" className="mt-1" /></div>
            <div><Label>Blood Sugar Level</Label><Input placeholder="e.g, 100 mg/dL" className="mt-1" /></div>
            <div><Label>Heart Rate</Label><Input placeholder="Enter BPM" className="mt-1" /></div>
            <div><Label>Cholesterol</Label><Input placeholder="Enter level" className="mt-1" /></div>
          </div>
        </SectionCard>

        <SectionCard title="Medical History">
          <div className="space-y-4">
            {["Do you have Diabetes?", "Do you have Heart Disease?", "Do you Smoke?"].map((q) => (
              <div key={q} className="flex items-center gap-8 py-2 border-b border-border last:border-0">
                <span className="font-medium w-52 text-sm">{q}</span>
                <RadioGroup defaultValue="no" className="flex gap-4">
                  <div className="flex items-center gap-1.5"><RadioGroupItem value="yes" id={`${q}-y`} /><Label htmlFor={`${q}-y`}>Yes</Label></div>
                  <div className="flex items-center gap-1.5"><RadioGroupItem value="no" id={`${q}-n`} /><Label htmlFor={`${q}-n`}>No</Label></div>
                </RadioGroup>
              </div>
            ))}
            <div className="flex items-center gap-8">
              <span className="font-medium w-52 text-sm">Exercise Frequency:</span>
              <Select><SelectTrigger className="w-40"><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent><SelectItem value="daily">Daily</SelectItem><SelectItem value="weekly">Weekly</SelectItem><SelectItem value="rarely">Rarely</SelectItem><SelectItem value="never">Never</SelectItem></SelectContent>
              </Select>
            </div>
          </div>
        </SectionCard>

        <div className="flex justify-end">
          <Button type="submit" size="lg" className="px-12">Submit Registration</Button>
        </div>
      </form>
    </PageLayout>
  );
};

export default PatientRegistration;
