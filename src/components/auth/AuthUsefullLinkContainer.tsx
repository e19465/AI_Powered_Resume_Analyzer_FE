import React from "react";
import AuthUsefullLink from "./AuthUsefullLink";
///////////////////////////////////////////////////////////////

type AuthUsefullLinkContainerProps = {
  showSignInLink?: boolean;
  showSignUpLink?: boolean;
  showForgotPasswordLink?: boolean;
  showSendVerificationEmailLink?: boolean;
  showResetPasswordLink?: boolean;
  showVerifyEmailLink?: boolean;
};

///////////////////////////////////////////////////////////////

const AuthUsefullLinkContainer = ({
  showSignInLink = false,
  showSignUpLink = false,
  showForgotPasswordLink = false,
  showSendVerificationEmailLink = false,
  showResetPasswordLink = false,
  showVerifyEmailLink = false,
}: AuthUsefullLinkContainerProps) => {
  return (
    <div className="mt-4 w-full flex flex-col items-center justify-center gap-1">
      {/* Sign in link */}
      {showSignInLink && (
        <AuthUsefullLink
          href="/auth/sign-in"
          text="Sign in"
          question="Already have an account?"
        />
      )}

      {/* Sign up link */}
      {showSignUpLink && (
        <AuthUsefullLink
          href="/auth/sign-up"
          text="Sign up"
          question="Don't have an account?"
        />
      )}

      {/* Forgot password link */}
      {showForgotPasswordLink && (
        <AuthUsefullLink
          href="/auth/forgot-password"
          text="Reset"
          question="Forgot your password?"
        />
      )}

      {/* Send verification email link */}
      {showSendVerificationEmailLink && (
        <AuthUsefullLink
          href="/auth/send-verification-email"
          text="Resend"
          question="Didn't receive the verification email?"
        />
      )}

      {/* Reset password link */}
      {showResetPasswordLink && (
        <AuthUsefullLink
          href="/auth/reset-password"
          text="Reset"
          question="Forgot your password?"
        />
      )}

      {/* Verify email link */}
      {showVerifyEmailLink && (
        <AuthUsefullLink
          href="/auth/verify-email"
          text="Verify"
          question="Didn't verify your email yet?"
        />
      )}
    </div>
  );
};

export default AuthUsefullLinkContainer;
