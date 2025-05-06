"use client";

import { useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthPasswordField from "@/components/auth/AuthPasswordField";
import AuthEmailField from "@/components/auth/AuthEmailField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import { toast } from "react-toastify";
import AuthFormContainer from "@/components/auth/AuthFormContainer";
import authService from "@/services/AuthService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle } from "lucide-react";
import SuccessAlert from "@/components/shared/SuccessAlert";
///////////////////////////////////////////////////////////////

const SignUpPage = () => {
  const [loading, setLoading] = useState(false);
  const { handleError, handleSuccess } = useResponseHandler();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      toast.error("Please fill all the fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      const bodyData = {
        email,
        password,
        re_password: confirmPassword,
      };
      await authService.register(bodyData);
      handleSuccess(null, "Verification email sent! Please check your email.");
      setShowSuccess(true);
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error: any) {
      handleError(error?.response?.data, "Registration failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFormContainer title="Sign Up">
      <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col">
        <div className="mb-6">
          {/* Success Message */}
          <SuccessAlert
            showSuccess={showSuccess}
            message="Verification email sent! Please check your email."
          />

          {/* Email Field */}
          <AuthEmailField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="signup-email"
            placeholder="Enter your email"
            label="Email"
            required={true}
          />
        </div>

        {/* Password Field */}
        <div className="">
          <AuthPasswordField
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="signup-password"
            placeholder="Enter your password"
            label="Password"
            required={true}
          />
        </div>

        {/* Confirm Password Field */}
        <div className="">
          <AuthPasswordField
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            name="signup-confirm-password"
            placeholder="Confirm your password"
            label="Confirm Password"
            required={true}
          />
        </div>

        {/* Submit Button */}
        <div className="mt-1 w-full">
          <AuthFormSubmitButton
            text="Sign Up"
            loading={loading}
            loadingText="Signing up..."
          />
        </div>
      </form>

      {/* Usefull Links */}
      <AuthUsefullLinkContainer
        showSignInLink={true}
        showForgotPasswordLink={true}
        showSendActivationEmailLink={true}
      />
    </AuthFormContainer>
  );
};

export default SignUpPage;
