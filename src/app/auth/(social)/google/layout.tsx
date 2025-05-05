import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Google Authentication - Resume Analyzer",
};

export default function GoogleAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
