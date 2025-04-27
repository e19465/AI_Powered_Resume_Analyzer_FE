"use client";

import { Inter } from "next/font/google";
import AuthLayout from "@/components/auth/AuthLayout";
import { usePathname } from "next/navigation";
import { AuthImageLinks } from "@/constants/imageLinks";
const inter = Inter({ subsets: ["latin"] });

export default function LocalAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Get the current path to determine which image to use
  const imageUrl = pathname.includes("sign-in")
    ? AuthImageLinks.SignIn
    : pathname.includes("sign-up")
    ? AuthImageLinks.SignUp
    : pathname.includes("forgot-password")
    ? AuthImageLinks.ForgotPassword
    : pathname.includes("reset-password")
    ? AuthImageLinks.ResetPassword
    : pathname.includes("activate-account")
    ? AuthImageLinks.ActivateAccount
    : pathname.includes("send-activation-email")
    ? AuthImageLinks.SendActivationEmail
    : AuthImageLinks.SignIn; // Default to sign-in image if no match

  return (
    <div className={inter.className}>
      <AuthLayout imageUrl={imageUrl}>{children}</AuthLayout>
    </div>
  );
}
