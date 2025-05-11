import { ReactNode } from "react";
import AuthFormTitle from "../auth/AuthComponentTitle";
import GoogleLoginButton from "../auth/GoogleLoginButton";
import Image from "next/image";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { Home } from "lucide-react";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";
///////////////////////////////////////////////////////////////

interface AuthLayoutProps {
  children: ReactNode;
  imageUrl: string;
}

///////////////////////////////////////////////////////////////

const AuthLayout = ({ children, imageUrl }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen p-4 w-full flex flex-col items-center justify-center bg-base-300">
      <div className="w-full max-w-5xl flex items-center justify-center sm:justify-start px-4 mb-4">
        <ProgressLink
          href={COMMON_PAGE_URLS.HOME}
          className="w-full sm:w-auto btn btn-info btn-sm gap-1 transition-all duration-300 hover:scale-105"
          title="Home"
        >
          <Home className="w-4 h-4" />
          <span className="font-semibold">Home</span>
        </ProgressLink>
      </div>
      <div className="w-full max-w-5xl mx-auto px-4">
        <div className="h-auto flex flex-col md:flex-row items-stretch justify-center gap-0 p-4 rounded-md border border-primary/20 shadow-lg shadow-primary/20 bg-base-100/50 backdrop-blur-sm">
          {/* Image Container - Hidden on small and medium screens */}
          <div className="hidden md:block w-full md:w-1/2">
            <div className="h-full relative w-full overflow-hidden flex flex-col items-center justify-center rounded-l-md shadow-md bg-gradient-to-r from-primary to-primary/50">
              <Image
                src={imageUrl}
                alt="Auth illustration"
                className="w-[80%] h-[80%] object-cover rounded-lg"
                width={500}
                height={500}
                loading="lazy"
              />
              <AuthFormTitle />
            </div>
          </div>

          {/* Form Container */}
          <div className="w-full min-h-[500px] h-auto md:w-1/2">
            <div className="h-full rounded-r-md bg-base-100/80 flex flex-col items-center justify-center px-4 pb-4">
              <GoogleLoginButton />
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
