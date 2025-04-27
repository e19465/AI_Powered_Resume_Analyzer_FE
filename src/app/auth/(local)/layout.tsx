"use client";

import { Inter } from "next/font/google";
import AuthLayout from "@/components/Layouts/AuthLayout";
import { usePathname } from "next/navigation";
import { AUTH_IMAGE_LINKS } from "@/constants/imageLinks";
const inter = Inter({ subsets: ["latin"] });

export default function LocalAuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Get the current path to determine which image to use
  const imageUrl = pathname.includes("sign-in")
    ? AUTH_IMAGE_LINKS.SIGN_IN
    : pathname.includes("sign-up")
    ? AUTH_IMAGE_LINKS.SIGN_UP
    : pathname.includes("forgot-password")
    ? AUTH_IMAGE_LINKS.FORGOT_PASSWORD
    : pathname.includes("reset-password")
    ? AUTH_IMAGE_LINKS.RESET_PASSWORD
    : pathname.includes("activate-account")
    ? AUTH_IMAGE_LINKS.ACTIVATE_ACCOUNT
    : pathname.includes("send-activation-email")
    ? AUTH_IMAGE_LINKS.SEND_ACTIVATION_EMAIL
    : AUTH_IMAGE_LINKS.SIGN_IN; // Default to sign-in image if no match

  return (
    <div className={inter.className}>
      <AuthLayout imageUrl={imageUrl}>{children}</AuthLayout>
    </div>
  );
}
