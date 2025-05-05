import React from "react";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";
import PromoBanner from "@/components/shared/PromoBanner";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | Resume Analyzer",
};

///////////////////////////////////////////////////////////////

interface LayoutProps {
  children: React.ReactNode;
}

export default function LandingLayout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <PromoBanner />
      <div className="flex-1 relative">
        <Navbar />
        <section className="pts-[3.5rem] h-auto flex-grow">{children}</section>
        <Footer />
      </div>
    </div>
  );
}
