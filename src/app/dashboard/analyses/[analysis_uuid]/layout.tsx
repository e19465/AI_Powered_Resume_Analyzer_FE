import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Analysis | Resume Analyzer",
};

export default function AnalysisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
