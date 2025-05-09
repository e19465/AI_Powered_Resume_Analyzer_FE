"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";
import ErrorOccured from "@/components/animated/ErrorOccured";
import OperationSuccess from "@/components/animated/OperationSuccess";
import LoadingAnimated from "@/components/animated/LoadingAnimated";
import AnimatedContainer from "@/components/animated/AnimatedContainer";
///////////////////////////////////////////////////////////////

interface UnsubscribePageProps {
  params: Promise<{ token: string }>;
}

///////////////////////////////////////////////////////////////

const UnsubscribePage = ({ params }: UnsubscribePageProps) => {
  const resolvedParams = use(params);
  const { token } = resolvedParams;
  const [loading, setLoading] = useState(false);
  const [unsubscribeStatus, setUnsubscribeStatus] = useState<
    "success" | "error" | null
  >(null);

  const titles = [
    "Initializing newsletter unsubscription",
    "Processing unsubscription",
    "Almost complete",
    "Wait for a moment",
    "Almost done",
    "Hold on tight",
    "Just one more step",
    "Please wait",
    "Finalizing setup",
    "Processing",
  ];

  useEffect(() => {
    const unsubscribe = async () => {
      setLoading(true);
      try {
        if (!token) {
          setUnsubscribeStatus("error");
          setLoading(false);
          return;
        }
        await new Promise((resolve) => setTimeout(resolve, 5000));

        // TODO: Call the API to unsubscribe the user from the newsletter
        console.log("token", token);

        setUnsubscribeStatus("success");
      } catch (error) {
        console.error("Unsubscribe error:", error);
        setUnsubscribeStatus("error");
      } finally {
        setLoading(false);
      }
    };

    unsubscribe();
  }, [resolvedParams, token]);

  return (
    <div className="h-screen w-full overflow-y-auto overflow-x-hidden">
      <AnimatedContainer>
        {loading ? (
          <LoadingAnimated
            titles={titles}
            heading="Unsubscribing from Newsletter"
          />
        ) : (
          <>
            {unsubscribeStatus === "success" ? (
              <OperationSuccess
                title="Unsubscribed from Newsletter"
                message="You have been successfully unsubscribed from the newsletter"
                linkText="Back to Home"
                linkHref={COMMON_PAGE_URLS.HOME}
              />
            ) : (
              <ErrorOccured
                title="Unsubscribe Failed"
                message="We were unable to unsubscribe you from the newsletter. This may be due to an expired or invalid unsubscribe link."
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

export default UnsubscribePage;
