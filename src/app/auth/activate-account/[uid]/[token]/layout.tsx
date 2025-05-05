import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Activate Account | Resume Analyzer",
};

export default function ActivateAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
