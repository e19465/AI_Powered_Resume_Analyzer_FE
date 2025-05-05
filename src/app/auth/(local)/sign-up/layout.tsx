import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | Resume Analyzer",
};

export default function SignUpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
