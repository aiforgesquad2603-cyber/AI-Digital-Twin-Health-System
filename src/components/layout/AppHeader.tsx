import { Plus } from "lucide-react";

const AppHeader = ({ subtitle }: { subtitle: string }) => (
  <header className="gradient-header py-6 text-center relative overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <svg className="w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path d="M0 60 Q150 20 300 60 T600 60 T900 60 T1200 60" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary-foreground" />
        <path d="M0 80 Q150 40 300 80 T600 80 T900 80 T1200 80" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary-foreground" />
      </svg>
    </div>
    <div className="relative flex items-center justify-center gap-3">
      <div className="w-10 h-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
        <Plus className="w-6 h-6 text-primary-foreground" />
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground">AI Digital Twin Health System</h1>
    </div>
    <p className="text-primary-foreground/80 mt-1 text-sm">{subtitle}</p>
  </header>
);

export default AppHeader;
