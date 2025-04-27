import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export default function LandingLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="pt-16 h-auto flex-grow">{children}</section>
      <Footer />
    </div>
  );
}
