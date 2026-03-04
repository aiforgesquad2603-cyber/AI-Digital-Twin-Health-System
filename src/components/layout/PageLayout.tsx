import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumb?: string[];
}

const PageLayout = ({ children, title, subtitle, breadcrumb }: PageLayoutProps) => (
  <SidebarProvider>
    <div className="min-h-screen flex w-full">
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="h-14 bg-card border-b border-border flex items-center gap-3 px-4 shrink-0">
          <SidebarTrigger className="text-muted-foreground" />
          <div className="flex-1 flex items-center gap-3">
            <div className="relative max-w-md flex-1 hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search patients, reports..." className="pl-9 h-9 bg-muted/50 border-0" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-lg hover:bg-muted transition-colors">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <Badge variant="destructive" className="absolute -top-0.5 -right-0.5 h-4 w-4 p-0 flex items-center justify-center text-[9px]">3</Badge>
            </button>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">JD</AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-sm font-medium leading-none">John Doe</p>
                <p className="text-xs text-muted-foreground">Patient</p>
              </div>
            </div>
          </div>
        </header>

        {/* Breadcrumb */}
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="px-6 pt-4 pb-0">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>🏠</span>
              {breadcrumb.map((item, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span>/</span>
                  <span className={i === breadcrumb.length - 1 ? "text-primary font-medium" : ""}>{item}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Page Header */}
        {title && (
          <div className="px-6 pt-4 pb-2">
            <h1 className="text-2xl font-display font-bold text-foreground">{title}</h1>
            {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
          </div>
        )}

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-border py-3 px-6 text-center text-xs text-muted-foreground shrink-0">
          © 2024 AI Digital Twin Health System | <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span> | <span className="text-primary cursor-pointer hover:underline">Contact Us</span>
        </footer>
      </div>
    </div>
  </SidebarProvider>
);

export default PageLayout;
