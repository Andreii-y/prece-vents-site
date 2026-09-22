import { useEffect, type ReactNode } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { applyRouteMetadata, type RouteMetadata } from "@/lib/seo";

interface StandalonePageLayoutProps {
  metadata: RouteMetadata;
  children: ReactNode;
}

export function StandalonePageLayout({
  metadata,
  children,
}: StandalonePageLayoutProps) {
  useEffect(() => {
    applyRouteMetadata(metadata);
  }, [metadata]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  );
}