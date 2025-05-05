"use client";

import Image from "next/image";
import { SHARED_IMAGE_LINKS } from "@/constants/imageLinks";
import { contiueWithGoogleLogin } from "@/helpers/socialAuthenticationHelper";
///////////////////////////////////////////////////////////////

const GoogleLoginButton = () => {
  return (
    <div className="w-full mt-4">
      <button
        onClick={contiueWithGoogleLogin}
        className="btn btn-outline w-full hover:bg-base-200 border-base-300 shadow-primary shadow-sm transition-all duration-300 flex items-center justify-center gap-3 py-4"
      >
        <span className="w-6 h-6 relative">
          <Image
            src={SHARED_IMAGE_LINKS.GOOGLE}
            alt="Google logo"
            fill
            className="object-contain"
            loading="lazy"
          />
        </span>
        <span className="text-base font-medium">Sign in with Google</span>
      </button>
      <div className="w-full flex items-center justify-center gap-4 my-4">
        <div className="h-[1px] flex-1 bg-primary/40"></div>
        <span className="text-sm text-base-content/70">or</span>
        <div className="h-[1px] flex-1 bg-primary/40"></div>
      </div>
    </div>
  );
};

export default GoogleLoginButton;
