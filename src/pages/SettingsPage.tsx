import PageLayout from "@/components/layout/PageLayout";
import SectionCard from "@/components/ui/SectionCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

const SettingsPage = () => (
  <PageLayout title="Settings" subtitle="Manage your account and system preferences." breadcrumb={["Dashboard", "Settings"]}>
    <div className="max-w-3xl space-y-6">
      <SectionCard title="Profile Settings">
        <div className="grid grid-cols-2 gap-4">
          <div><Label>Full Name</Label><Input defaultValue="Dr. John Doe" className="mt-1" /></div>
          <div><Label>Email</Label><Input defaultValue="john.doe@hospital.com" className="mt-1" /></div>
          <div><Label>Specialization</Label><Input defaultValue="Cardiologist" className="mt-1" /></div>
          <div><Label>Phone</Label><Input defaultValue="+1 (555) 123-4567" className="mt-1" /></div>
        </div>
        <Button className="mt-4" size="sm" onClick={() => toast.success("Profile updated!")}>Save Changes</Button>
      </SectionCard>

      <SectionCard title="Notification Preferences">
        <div className="space-y-4">
          {[
            { label: "Email Notifications", desc: "Receive alerts via email", defaultChecked: true },
            { label: "Critical Alerts", desc: "Immediate push for critical patient events", defaultChecked: true },
            { label: "Weekly Reports", desc: "Summary of patient health trends", defaultChecked: false },
            { label: "Treatment Updates", desc: "Notify when simulations complete", defaultChecked: true },
          ].map((pref) => (
            <div key={pref.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div><p className="text-sm font-medium">{pref.label}</p><p className="text-xs text-muted-foreground">{pref.desc}</p></div>
              <Switch defaultChecked={pref.defaultChecked} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="System Preferences">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Language</p></div>
            <Select defaultValue="en"><SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="es">Spanish</SelectItem><SelectItem value="fr">French</SelectItem></SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between">
            <div><p className="text-sm font-medium">Data Refresh Rate</p></div>
            <Select defaultValue="30"><SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
              <SelectContent><SelectItem value="10">Every 10 seconds</SelectItem><SelectItem value="30">Every 30 seconds</SelectItem><SelectItem value="60">Every minute</SelectItem></SelectContent>
            </Select>
          </div>
        </div>
      </SectionCard>
    </div>
  </PageLayout>
);

export default SettingsPage;
