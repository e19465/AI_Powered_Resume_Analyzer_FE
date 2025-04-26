import { ReactNode } from "react";
import AuthFormTitle from "./AuthComponentTitle";
import GoogleLoginButton from "./GoogleLoginButton";
///////////////////////////////////////////////////////////////

interface AuthLayoutProps {
  children: ReactNode;
  imageUrl: string;
}

///////////////////////////////////////////////////////////////

const AuthLayout = ({ children, imageUrl }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-base-300">
      <div className="w-full max-w-5xl mx-auto px-4">
        <div className="h-auto flex flex-col lg:flex-row items-center justify-center gap-0 p-4 rounded-md border border-base-200 shadow-lg shadow-primary bg-base-100/50 backdrop-blur-sm">
          {/* Image Container - Hidden on small and medium screens */}
          <div className="hidden lg:block w-full lg:w-1/2 h-[500px]">
            <div className="relative size-full overflow-hidden flex flex-col items-center justify-center rounded-l-md shadow-md bg-gradient-to-r from-primary to-primary/50">
              <img
                src={imageUrl}
                alt="Auth illustration"
                className="w-[80%] h-[80%] object-cover rounded-lg"
              />
              <AuthFormTitle />
            </div>
          </div>

          {/* Form Container */}
          <div className="w-full h-[500px] lg:w-1/2">
            <div className="h-full rounded-r-md bg-base-100/80 flex flex-col items-center justify-center px-4">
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
