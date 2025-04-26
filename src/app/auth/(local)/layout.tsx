"use client";

import { Inter } from "next/font/google";
import AuthLayout from "@/components/auth/AuthLayout";
import { usePathname } from "next/navigation";
const inter = Inter({ subsets: ["latin"] });

// Dummy image URLs for different auth pages
const AUTH_IMAGES = {
  signIn: "/images/login.png",
  signUp: "/images/register.png",
  forgotPassword: "/images/forgot_password.webp",
  resetPassword: "/images/reset_password.webp",
  activateAccount: "/images/account_activation.webp",
  sendActivationEmail: "/images/send_activation_email.webp",
};

export default function LocalAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Get the current path to determine which image to use
  const imageUrl = pathname.includes("sign-in")
    ? AUTH_IMAGES.signIn
    : pathname.includes("sign-up")
    ? AUTH_IMAGES.signUp
    : pathname.includes("forgot-password")
    ? AUTH_IMAGES.forgotPassword
    : pathname.includes("reset-password")
    ? AUTH_IMAGES.resetPassword
    : pathname.includes("activate-account")
    ? AUTH_IMAGES.activateAccount
    : pathname.includes("send-activation-email")
    ? AUTH_IMAGES.sendActivationEmail
    : AUTH_IMAGES.signIn; // Default to sign-in image if no match

  return (
    <div className={inter.className}>
      <AuthLayout imageUrl={imageUrl}>{children}</AuthLayout>
    </div>
  );
}
