import SuspenseContainer from "@/components/shared/SuspenseContainer";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Google Authentication - Resume Analyzer",
};

export default function GoogleAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={<SuspenseContainer />}>{children}</Suspense>;
}
