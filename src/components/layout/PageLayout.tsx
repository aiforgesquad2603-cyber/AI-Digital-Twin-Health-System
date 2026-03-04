import { ReactNode } from "react";
import AppHeader from "./AppHeader";
import AppNav from "./AppNav";
import AppFooter from "./AppFooter";

interface PageLayoutProps {
  subtitle: string;
  children: ReactNode;
  showNav?: boolean;
  breadcrumb?: string;
}

const PageLayout = ({ subtitle, children, showNav = true, breadcrumb }: PageLayoutProps) => (
  <div className="min-h-screen flex flex-col bg-background">
    <AppHeader subtitle={subtitle} />
    {showNav && <AppNav />}
    {breadcrumb && (
      <div className="px-6 py-2 text-sm text-muted-foreground">
        🏠 Dashboard / {breadcrumb}
      </div>
    )}
    <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">{children}</main>
    <AppFooter />
  </div>
);

export default PageLayout;
