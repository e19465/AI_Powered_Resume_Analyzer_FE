"use client";

import { useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthPasswordField from "@/components/auth/AuthPasswordField";
import AuthEmailField from "@/components/auth/AuthEmailField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import AuthFormContainer from "@/components/auth/AuthFormContainer";
import authService from "@/services/AuthService";
import { useRouter, useSearchParams } from "next/navigation";
import {
  clearLocalStorage,
  clearValueFromLocalStorage,
  getValueFromLocalStorage,
  setValueToLocalStorage,
} from "@/utils/localStorage";
import { useResponseHandler } from "@/hooks/useResponseHandler";
import {
  CUSTOM_SEARCH_PARAMS,
  DASHBOARD_PAGE_URLS,
  REDIRECT_PAGE_URLS,
} from "@/constants/pageUrls";
import { setAuthCookie } from "@/utils/cookieStorage";
import { LOCAL_STORAGE_KEYS } from "@/constants/shared";
///////////////////////////////////////////////////////////////

const LoginPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { handleError, handleSuccess } = useResponseHandler();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await authService.login({ email, password });
      setValueToLocalStorage(LOCAL_STORAGE_KEYS.IS_LOGGED_IN, "true");
      setAuthCookie(response.access);
      handleSuccess(response, "Login successful");

      // if redirect available, redirect to the page, otherwise redirect to the dashboard
      const redirectValue = getValueFromLocalStorage(
        LOCAL_STORAGE_KEYS.REDIRECT_KEY
      );
      if (redirectValue) {
        router.push(REDIRECT_PAGE_URLS[redirectValue]);
      } else {
        router.push(DASHBOARD_PAGE_URLS.DASHBOARD);
      }

      // clear the redirect key from local storage
      clearValueFromLocalStorage(LOCAL_STORAGE_KEYS.REDIRECT_KEY);
    } catch (error: any) {
      handleError(error.response.data, "Login failed");
      clearLocalStorage();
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
