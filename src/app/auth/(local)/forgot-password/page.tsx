"use client";

import { useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthEmailField from "@/components/auth/AuthEmailField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import { toast } from "react-toastify";
import AuthFormContainer from "@/components/auth/AuthFormContainer";
///////////////////////////////////////////////////////////////

const ForgotPasswordPage = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const bodyData = {
        email,
      };
      console.log("Form submitted:", bodyData);
      toast.success("Login successful");
    } catch (error) {
      toast.error("Login failed");
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFormContainer title="Forgot Password">
      <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col">
        <div className="mb-6">
          {/* Email Field */}
          <AuthEmailField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="forgot-password"
            placeholder="Enter your email"
            label="Email"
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
