import React from "react";
import AuthUsefullLink from "./AuthUsefullLink";
import { AUTH_PAGE_URLS } from "@/constants/pageUrls";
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
          href={AUTH_PAGE_URLS.SIGN_IN}
          text="Sign in"
          question="Already have an account?"
        />
      )}

      {/* Sign up link */}
      {showSignUpLink && (
        <AuthUsefullLink
          href={AUTH_PAGE_URLS.SIGN_UP}
          text="Sign up"
          question="Don't have an account?"
        />
      )}

      {/* Forgot password link */}
      {showForgotPasswordLink && (
        <AuthUsefullLink
          href={AUTH_PAGE_URLS.FORGOT_PASSWORD}
          text="Reset"
          question="Forgot your password?"
        />
      )}

      {/* Send activation email link */}
      {showSendActivationEmailLink && (
        <AuthUsefullLink
          href={AUTH_PAGE_URLS.SEND_ACTIVATION_EMAIL}
          text="Resend"
          question="Didn't receive the activation email?"
        />
      )}

      {/* Reset password link */}
      {showResetPasswordLink && (
        <AuthUsefullLink
          href={AUTH_PAGE_URLS.RESET_PASSWORD}
          text="Reset"
          question="Forgot your password?"
        />
      )}

      {/* Verify email link */}
      {showVerifyEmailLink && (
        <AuthUsefullLink
          href={AUTH_PAGE_URLS.ACTIVATE_ACCOUNT}
          text="Confirm"
          question="Already received the activation email?"
        />
      )}
    </div>
  );
};

export default AuthUsefullLinkContainer;
