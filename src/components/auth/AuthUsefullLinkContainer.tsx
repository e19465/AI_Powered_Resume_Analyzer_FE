import React from "react";
import AuthUsefullLink from "./AuthUsefullLink";
///////////////////////////////////////////////////////////////

type AuthUsefullLinkContainerProps = {
  showSignInLink?: boolean;
  showSignUpLink?: boolean;
  showForgotPasswordLink?: boolean;
  showSendActivationEmailLink?: boolean;
  showResetPasswordLink?: boolean;
  showVerifyEmailLink?: boolean;
};

///////////////////////////////////////////////////////////////

const AuthUsefullLinkContainer = ({
  showSignInLink = false,
  showSignUpLink = false,
  showForgotPasswordLink = false,
  showSendActivationEmailLink = false,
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

      {/* Send activation email link */}
      {showSendActivationEmailLink && (
        <AuthUsefullLink
          href="/auth/send-activation-email"
          text="Resend"
          question="Didn't receive the activation email?"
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
          href="/auth/activate-account"
          text="Confirm"
          question="Already received the activation email?"
        />
      )}
    </div>
  );
};

export default AuthUsefullLinkContainer;
