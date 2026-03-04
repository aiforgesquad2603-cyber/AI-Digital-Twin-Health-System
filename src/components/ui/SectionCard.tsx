import { ReactNode } from "react";

const SectionCard = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="bg-card rounded-lg border border-border p-6 mb-6">
    <h3 className="section-title font-bold text-lg mb-1">{title}</h3>
    <div className="h-px bg-border mb-4" />
    {children}
  </div>
);

export default SectionCard;
