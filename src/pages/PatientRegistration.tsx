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
    <PageLayout subtitle="Patient Registration" showNav={false}>
      <h2 className="text-2xl font-bold text-center mb-6">Patient Registration</h2>
      <form onSubmit={handleSubmit}>
        <SectionCard title="Personal Information">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <Label>Full Name</Label>
              <Input placeholder="Enter full name" />
            </div>
            <div>
              <Label>Gender</Label>
              <RadioGroup value={gender} onValueChange={setGender} className="flex gap-4 mt-2">
                <div className="flex items-center gap-1"><RadioGroupItem value="male" id="male" /><Label htmlFor="male">Male</Label></div>
                <div className="flex items-center gap-1"><RadioGroupItem value="female" id="female" /><Label htmlFor="female">Female</Label></div>
                <div className="flex items-center gap-1"><RadioGroupItem value="other" id="other" /><Label htmlFor="other">Other</Label></div>
              </RadioGroup>
            </div>
            <div>
              <Label>Enter male</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent><SelectItem value="mr">Mr</SelectItem><SelectItem value="mrs">Mrs</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div><Label>Age</Label><Input placeholder="Enter age" type="number" /></div>
            <div><Label>Height (cm)*</Label><Input placeholder="Enter height" type="number" /></div>
            <div><Label>Weight (kg)*</Label><Input placeholder="Enter weight" type="number" /></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <Label>Blood Group</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {["A+","A-","B+","B-","AB+","AB-","O+","O-"].map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div><Label>Phone Number</Label><Input placeholder="Enter phone number" /></div>
          </div>
          <div className="mt-4"><Label>Email</Label><Input placeholder="Enter email address" type="email" /></div>
        </SectionCard>

        <SectionCard title="Health Information">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div><Label>Blood Pressure</Label><Input placeholder="e.g, 120/80" /></div>
            <div><Label>Blood Sugar Level</Label><Input placeholder="e.g, 100 mg/dL" /></div>
            <div><Label>Heart Rate</Label><Input placeholder="Enter BPM" /></div>
            <div><Label>Cholesterol</Label><Input placeholder="Enter level" /></div>
          </div>
        </SectionCard>

        <SectionCard title="Medical History">
          <div className="space-y-4">
            {["Do you have Diabetes?", "Do you have Heart Disease?", "Do you Smoke?"].map((q) => (
              <div key={q} className="flex items-center gap-8 py-2 border-b border-border last:border-0">
                <span className="font-medium w-48">{q}</span>
                <RadioGroup defaultValue="yes" className="flex gap-4">
                  <div className="flex items-center gap-1"><RadioGroupItem value="yes" id={`${q}-y`} /><Label htmlFor={`${q}-y`}>Yes</Label></div>
                  <div className="flex items-center gap-1"><RadioGroupItem value="no" id={`${q}-n`} /><Label htmlFor={`${q}-n`}>No</Label></div>
                </RadioGroup>
              </div>
            ))}
            <div className="flex items-center gap-8">
              <span className="font-medium w-48">Exercise Frequency:</span>
              <Select><SelectTrigger className="w-40"><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="rarely">Rarely</SelectItem>
                  <SelectItem value="never">Never</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </SectionCard>

        <div className="text-center">
          <Button type="submit" size="lg" className="px-12">Submit</Button>
        </div>
      </form>
    </PageLayout>
  );
};

export default PatientRegistration;
