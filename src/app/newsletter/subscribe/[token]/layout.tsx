import SuspenseContainer from "@/components/shared/SuspenseContainer";
import { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Subscribe | Resume Analyzer",
};

export default function SubscribeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Suspense fallback={<SuspenseContainer />}>{children}</Suspense>;
}
