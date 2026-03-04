import { Link, useLocation } from "react-router-dom";
import { Home } from "lucide-react";

const navItems = [
  { label: "Dashboard", path: "/dashboard" },
  { label: "Health Data", path: "/health-data" },
  { label: "Digital Twin", path: "/digital-twin" },
  { label: "Predictions", path: "/predictions" },
  { label: "Treatment Sim", path: "/treatment" },
];

const AppNav = () => {
  const { pathname } = useLocation();
  return (
    <nav className="bg-card border-b border-border px-6 py-3 flex items-center gap-1 text-sm overflow-x-auto">
      <Link to="/dashboard" className="text-foreground hover:text-primary flex items-center gap-1 shrink-0">
        <Home className="w-4 h-4" />
      </Link>
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`shrink-0 px-3 py-1 rounded ${pathname === item.path ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}
        >
          | {item.label}
        </Link>
      ))}
      <div className="ml-auto text-muted-foreground shrink-0">Welcome, John Doe | 🟢</div>
    </nav>
  );
};

export default AppNav;
