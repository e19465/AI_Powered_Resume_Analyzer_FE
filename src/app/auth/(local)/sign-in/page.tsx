"use client";

import { useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthPasswordField from "@/components/auth/AuthPasswordField";
import AuthEmailField from "@/components/auth/AuthEmailField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import { toast } from "react-toastify";
import AuthFormContainer from "@/components/auth/AuthFormContainer";
///////////////////////////////////////////////////////////////

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const bodyData = {
        email,
        password,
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
    <AuthFormContainer title="Sign In">
      <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col">
        <div className="mb-6">
          {/* Email Field */}
          <AuthEmailField
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="login-email"
            placeholder="Enter your email"
            label="Email"
          />
        </div>

        {/* Password Field */}
        <div className="">
          <AuthPasswordField
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="login-password"
            placeholder="Enter your password"
            label="Password"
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
        showSignUpLink={true}
        showForgotPasswordLink={true}
        showSendActivationEmailLink={true}
      />
    </AuthFormContainer>
  );
};

export default LoginPage;
