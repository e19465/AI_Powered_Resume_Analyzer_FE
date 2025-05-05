import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | Resume Analyzer",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
