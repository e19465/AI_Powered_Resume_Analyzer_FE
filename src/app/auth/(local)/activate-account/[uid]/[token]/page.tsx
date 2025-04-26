"use client";
import { useState } from "react";

const ActivateAccountPage = ({
  params,
}: {
  params: { uid: string; token: string };
}) => {
  const uid = params.uid;
  const token = params.token;

  if (!uid || !token) {
    return <div>Invalid activation link</div>;
  }

  const [loading, setLoading] = useState(false);

  // If both variables are present, then we can activate the account
  // Then call the api to activate the account
  // Use example API for now
  return (
    <div>
      {/* Create Beautifu animated loading screen */}
      {/* for every two seconds, change the title */}
      {/* Example titles list : [
        "Activating account",
        "Almost done",
        "Hold on tight",
        "Just one more step",
        "Please wait",
        "Processing",
      ] */}
      {/* Include Site name as animated in big font: Resume Analyzer */}
      {/* Create Animated effects by creating s */}
    </div>
  );
};

export default ActivateAccountPage;
