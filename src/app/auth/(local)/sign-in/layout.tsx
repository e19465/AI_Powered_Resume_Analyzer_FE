import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | Resume Analyzer",
};

export default function SignInLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
