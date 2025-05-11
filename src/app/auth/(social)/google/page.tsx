"use client";

import AnimatedContainer from "@/components/animated/AnimatedContainer";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import { SOCIAL_AUTH_PROVIDERS } from "@/constants/shared";
import { useSocialAuthenticate } from "@/hooks/useSocialAuthenticate";
import { useEffect } from "react";

///////////////////////////////////////////////////////////////

const GoogleAuthPage = () => {
  const { socialAuthenticate } = useSocialAuthenticate(
    SOCIAL_AUTH_PROVIDERS.GOOGLE
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      const googleAuth = async () => {
        try {
          await socialAuthenticate();
        } catch (error: any) {
          console.log("Google authentication failed:", error);
        }
      };
      googleAuth();
    }
  }, [socialAuthenticate]);

  const titles = [
    "Initializing Google Authentication",
    "Authenticating",
    "Verifying",
    "Authorizing",
    "Almost Done...",
  ];

  return (
    <div className="h-auto w-full overflow-x-hidden">
      <AnimatedContainer>
        <LoadingAnimated
          titles={titles}
          heading="Google Authentication In Progress"
        />
      </AnimatedContainer>
    </div>
  );
};

export default GoogleAuthPage;
