import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Analyzer | Analyze your resume",
};

export default function ResumeAnalyzerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
