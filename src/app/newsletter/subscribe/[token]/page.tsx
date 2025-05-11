"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";
import ErrorOccured from "@/components/animated/ErrorOccured";
import OperationSuccess from "@/components/animated/OperationSuccess";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import AnimatedContainer from "@/components/animated/AnimatedContainer";
import { useSearchParams } from "next/navigation";
import newsLetterService from "@/services/NewsLetterService";
///////////////////////////////////////////////////////////////

interface SubscribePageProps {
  params: Promise<{ token: string }>;
}

///////////////////////////////////////////////////////////////

const SubscribePage = ({ params }: SubscribePageProps) => {
  const resolvedParams = use(params);
  const { token } = resolvedParams;
  const searchParams = useSearchParams();
  const email = searchParams.get("email");
  const [loading, setLoading] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<
    "success" | "error" | null
  >(null);

  const titles = [
    "Initializing newsletter subscription",
    "Processing subscription",
    "Almost complete",
    "Wait for a moment",
    "Almost done",
    "Hold on tight",
    "Just one more step",
    "Please wait",
    "Finalizing setup",
    "Processing",
    "Almost Done...",
  ];

  useEffect(() => {
    const subscribe = async () => {
      setLoading(true);
      try {
        if (!token || !email) {
          setSubscribeStatus("error");
          setLoading(false);
          return;
        }
        await newsLetterService.subscribeToNewsLetter(token, email);
        setSubscribeStatus("success");
      } catch (error) {
        console.error("Subscribe error:", error);
        setSubscribeStatus("error");
      } finally {
        setLoading(false);
      }
    };

    subscribe();
  }, [resolvedParams, token, email]);

  return (
    <div className="h-screen w-full overflow-y-auto overflow-x-hidden">
      <AnimatedContainer>
        {loading ? (
          <LoadingAnimated
            titles={titles}
            heading="Subscribing to Newsletter"
          />
        ) : (
          <>
            {subscribeStatus === "success" ? (
              <OperationSuccess
                title="Subscribed to Newsletter"
                message="You have been successfully subscribed to the newsletter"
                linkText="Back to Home"
                linkHref={COMMON_PAGE_URLS.HOME}
              />
            ) : (
              <ErrorOccured
                title="Subscribe Failed"
                message="We were unable to subscribe you to the newsletter. This may be due to an expired or invalid subscribe link."
                linkText="Back to Home"
                linkHref={COMMON_PAGE_URLS.HOME}
              />
            )}
          </>
        )}
      </AnimatedContainer>
    </div>
  );
};

export default SubscribePage;
