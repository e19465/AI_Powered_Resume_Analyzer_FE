"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import { AUTH_PAGE_URLS } from "@/constants/pageUrls";
import ErrorOccured from "@/components/animated/ErrorOccured";
import OperationSuccess from "@/components/animated/OperationSuccess";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import AnimatedContainer from "@/components/animated/AnimatedContainer";
import authService from "@/services/AuthService";
///////////////////////////////////////////////////////////////

interface ActivateAccountPageProps {
  params: Promise<{ uid: string; token: string }>;
}

///////////////////////////////////////////////////////////////

const ActivateAccountPage = ({ params }: ActivateAccountPageProps) => {
  const resolvedParams = use(params);
  const { uid, token } = resolvedParams;
  const [loading, setLoading] = useState(false);
  const [activationStatus, setActivationStatus] = useState<
    "success" | "error" | null
  >(null);

  useEffect(() => {
    const activateAccount = async () => {
      try {
        setLoading(true);
        if (!uid || !token) {
          setActivationStatus("error");
          setLoading(false);
          return;
        }
        await authService.activateAccount({ uid, token });
        setActivationStatus("success");
      } catch (error) {
        console.error("Activation error:", error);
        setActivationStatus("error");
      } finally {
        setLoading(false);
      }
    };

    activateAccount();
  }, [resolvedParams, uid, token]);

  const titles = [
    "Initializing account activation",
    "Verifying credentials",
    "Securing your account",
    "Processing activation",
    "Validating user identity",
    "Encrypting sensitive data",
    "Checking compliance",
    "Connecting to server",
    "Setting up your profile",
    "Configuring preferences",
    "Syncing with database",
    "Creating backup entries",
    "Finalizing user token",
    "Almost complete",
    "Wait for a moment",
    "Almost done",
    "Hold on tight",
    "Just one more step",
    "Please wait",
    "Finalizing setup",
    "Processing",
    "Cleaning temporary files",
    "Securing final handshake",
    "Completing activation",
    "Almost Done...",
  ];

  return (
    <div className="h-screen w-full overflow-y-auto overflow-x-hidden">
      <AnimatedContainer>
        {loading ? (
          <LoadingAnimated
            titles={titles}
            heading="Account Activation In Progress"
          />
        ) : (
          <>
            {activationStatus === "success" ? (
              <OperationSuccess
                title="Account Successfully Activated"
                message="Your account has been successfully verified and is now ready for use"
                linkText="Proceed to Sign In"
                linkHref={AUTH_PAGE_URLS.SIGN_IN}
              />
            ) : (
              <ErrorOccured
                title="Activation Failed"
                message="We were unable to activate your account. This may be due to an expired or invalid activation link."
                linkText="Request New Activation Link"
                linkHref={AUTH_PAGE_URLS.SEND_ACTIVATION_EMAIL}
              />
            )}
          </>
        )}
      </AnimatedContainer>
    </div>
  );
};

export default ActivateAccountPage;
