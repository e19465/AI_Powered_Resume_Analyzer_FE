import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Send Activation Email | Resume Analyzer",
};

export default function SendActivationEmailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
