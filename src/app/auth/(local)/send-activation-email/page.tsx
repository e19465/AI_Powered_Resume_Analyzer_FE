"use client";

import { useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthEmailField from "@/components/auth/AuthEmailField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import AuthFormContainer from "@/components/auth/AuthFormContainer";
import authService from "@/services/AuthService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import SuccessAlert from "@/components/shared/SuccessAlert";
///////////////////////////////////////////////////////////////

const SendActivationEmailPage = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      await authService.sendActivationEmail({ email });
      handleSuccess(null, "Activation email sent");
      setShowSuccess(true);
      setEmail("");
    } catch (error: any) {
      handleError(error?.response?.data, "Sending activation email failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFormContainer title="Send Activation Email">
      <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col">
        <div className="mb-6">
          {/* Success Message */}
          <SuccessAlert
            showSuccess={showSuccess}
            message="Activation email sent! Please check your email."
          />

          {/* Email Field */}
          <AuthEmailField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="send-activation-email"
            placeholder="Enter your email"
            label="Email"
            required={true}
          />
        </div>

        {/* Submit Button */}
        <div className="mt-1 w-full">
          <AuthFormSubmitButton
            text="Send Activation Email"
            loading={loading}
            loadingText="Sending activation email..."
          />
        </div>
      </form>

      {/* Usefull Links */}
      <AuthUsefullLinkContainer
        showSignUpLink={true}
        showSignInLink={true}
        showForgotPasswordLink={true}
      />
    </AuthFormContainer>
  );
};

export default SendActivationEmailPage;
