"use client";

import React, { useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthPasswordField from "@/components/auth/AuthPasswordField";
import AuthEmailField from "@/components/auth/AuthEmailField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import { toast } from "react-toastify";
///////////////////////////////////////////////////////////////

const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = {
        email,
        password,
      };
      console.log("Form submitted:", formData);
      toast.success("Login successful");
    } catch (error) {
      toast.error("Login failed");
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-auto">
      <div className="card w-full h-full bg-base-100">
        <div className="card-body flex flex-col items-center justify-start p-0">
          <h2 className="card-title text-2xl font-bold text-center mb-1">
            Sign In
          </h2>
          <form
            onSubmit={handleSubmit}
            className="space-y-4 w-full flex flex-col"
          >
            <div className="mb-6">
              <AuthEmailField
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                name="login-email"
                placeholder="Enter your email"
                label="Email"
              />
            </div>

            <div className="">
              <AuthPasswordField
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                name="login-password"
                placeholder="Enter your password"
                label="Password"
              />
            </div>

            <div className="mt-1 w-full">
              <AuthFormSubmitButton
                text="Login"
                loading={loading}
                loadingText="Logging in..."
              />
            </div>
          </form>

          <AuthUsefullLinkContainer
            showSignUpLink={true}
            showForgotPasswordLink={true}
            showSendVerificationEmailLink={true}
          />
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
