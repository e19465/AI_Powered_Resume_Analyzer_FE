import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Resume Analyzer",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
