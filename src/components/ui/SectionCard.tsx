import { ReactNode } from "react";

const SectionCard = ({ title, children, className }: { title: string; children: ReactNode; className?: string }) => (
  <div className={`bg-card rounded-lg border border-border p-5 card-elevated ${className || ""}`}>
    <div className="flex items-center gap-2 mb-4">
      <div className="w-1 h-5 rounded-full bg-primary" />
      <h3 className="section-title text-base">{title}</h3>
    </div>
    {children}
  </div>
);

export default SectionCard;
