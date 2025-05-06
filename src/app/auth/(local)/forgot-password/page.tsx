"use client";

import { useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthEmailField from "@/components/auth/AuthEmailField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import { toast } from "react-toastify";
import AuthFormContainer from "@/components/auth/AuthFormContainer";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import authService from "@/services/AuthService";
import SuccessAlert from "@/components/shared/SuccessAlert";
///////////////////////////////////////////////////////////////

const ForgotPasswordPage = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    try {
      setLoading(true);
      await authService.forgotPassword({ email });
      handleSuccess(
        null,
        "Password reset email sent! Please check your email."
      );
      setShowSuccess(true);
      setEmail("");
    } catch (error: any) {
      handleError(error?.response?.data, "Sending password reset email failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFormContainer title="Forgot Password">
      <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col">
        <div className="mb-6">
          {/* Success Message */}
          <SuccessAlert
            showSuccess={showSuccess}
            message="Password reset email sent! Please check your email."
          />

          {/* Email Field */}
          <AuthEmailField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="forgot-password"
            placeholder="Enter your email"
            label="Email"
            required={true}
          />
        </div>

        {/* Submit Button */}
        <div className="mt-1 w-full">
          <AuthFormSubmitButton
            text="Send Password Reset Email"
            loading={loading}
            loadingText="Sending password reset email..."
          />
        </div>
      </form>

      {/* Usefull Links */}
      <AuthUsefullLinkContainer
        showSignUpLink={true}
        showSignInLink={true}
        showSendActivationEmailLink={true}
      />
    </AuthFormContainer>
  );
};

export default ForgotPasswordPage;
