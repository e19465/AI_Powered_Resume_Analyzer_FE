import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <section className="pt-16 h-auto flex-grow">{children}</section>
    </div>
  );
}
