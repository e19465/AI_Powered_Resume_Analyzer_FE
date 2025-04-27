import React from "react";
import Navbar from "@/components/shared/Navbar";

interface LayoutProps {
  children: React.ReactNode;
}

export default function LandingLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="pt-16 h-auto">{children}</section>
    </div>
  );
}
