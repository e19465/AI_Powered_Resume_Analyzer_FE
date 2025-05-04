"use client";

import React, { useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthPasswordField from "@/components/auth/AuthPasswordField";
import AuthEmailField from "@/components/auth/AuthEmailField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import { toast } from "react-toastify";
import AuthFormContainer from "@/components/auth/AuthFormContainer";
///////////////////////////////////////////////////////////////

const SignUpPage = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const bodyData = {
        email,
        password,
        re_password: confirmPassword,
      };
      console.log("Form submitted:", bodyData);
      toast.success("Sign up successful");
    } catch (error) {
      toast.error("Sign up failed");
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFormContainer title="Sign Up">
      <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col">
        <div className="mb-6">
          {/* Email Field */}
          <AuthEmailField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="signup-email"
            placeholder="Enter your email"
            label="Email"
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
          />
        </div>

        {/* Submit Button */}
        <div className="mt-1 w-full">
          <AuthFormSubmitButton
            text="Login"
            loading={loading}
            loadingText="Logging in..."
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
