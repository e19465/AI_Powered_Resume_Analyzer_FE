import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import MainTitle from "@/components/shared/MainTitle";
///////////////////////////////////////////////////////////////

interface LayoutProps {
  children: React.ReactNode;
}

export default function LandingLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <MainTitle />
      <div className="flex-1 relative">
        <Navbar />
        <section className="pts-[3.5rem] h-auto flex-grow">{children}</section>
        <Footer />
      </div>
    </div>
  );
}
