"use client";

import { use, useState } from "react";
import AuthUsefullLinkContainer from "@/components/auth/AuthUsefullLinkContainer";
import AuthPasswordField from "@/components/auth/AuthPasswordField";
import AuthFormSubmitButton from "@/components/auth/AuthFormSubmitButton";
import { toast } from "react-toastify";
import AuthFormContainer from "@/components/auth/AuthFormContainer";
import { useRouter } from "next/navigation";
import { AUTH_PAGE_URLS } from "@/constants/pageUrls";
import authService from "@/services/AuthService";
import { useResponseHandler } from "@/hooks/useResponseHandler";
///////////////////////////////////////////////////////////////

interface ResetPasswordPageProps {
  params: Promise<{ uid: string; token: string }>;
}

///////////////////////////////////////////////////////////////

const ResetPasswordPage = ({ params }: ResetPasswordPageProps) => {
  const resolvedParams = use(params);
  const router = useRouter();
  const { uid, token } = resolvedParams;
  const { handleError, handleSuccess } = useResponseHandler();
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  if (!uid || !token) {
    toast.error("Invalid reset password link");
    router.push(AUTH_PAGE_URLS.FORGOT_PASSWORD);
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const bodyData = {
        uid,
        token,
        new_password: password,
        re_new_password: confirmPassword,
      };
      await authService.resetPassword(bodyData);
      handleSuccess(null, "Password reset successful, You may sign in now");
      router.push(AUTH_PAGE_URLS.SIGN_IN);
    } catch (error: any) {
      handleError(error?.response?.data, "Password reset failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFormContainer title="Reset Password">
      <form onSubmit={handleSubmit} className="space-y-4 w-full flex flex-col">
        {/* Password Field */}
        <div className="">
          <AuthPasswordField
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="reset-password"
            placeholder="Enter your new password"
            label="New Password"
            required={true}
          />
        </div>

        {/* Confirm Password Field */}
        <div className="">
          <AuthPasswordField
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            name="reset-confirm-password"
            placeholder="Confirm your new password"
            label="Confirm New Password"
            required={true}
          />
        </div>

        {/* Submit Button */}
        <div className="mt-1 w-full">
          <AuthFormSubmitButton
            text="Reset Password"
            loading={loading}
            loadingText="Resetting password..."
          />
        </div>
      </form>

      {/* Usefull Links */}
      <AuthUsefullLinkContainer
        showSignInLink={true}
        showSignUpLink={true}
        showSendActivationEmailLink={true}
      />
    </AuthFormContainer>
  );
};

export default ResetPasswordPage;
