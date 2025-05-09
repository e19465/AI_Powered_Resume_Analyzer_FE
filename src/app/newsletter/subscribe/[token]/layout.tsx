import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Subscribe | Resume Analyzer",
};

export default function SubscribeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
