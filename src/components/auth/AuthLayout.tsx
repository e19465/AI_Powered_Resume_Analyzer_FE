import { ReactNode } from "react";
///////////////////////////////////////////////////////////////

interface AuthLayoutProps {
  children: ReactNode;
  imageUrl: string;
}

const AuthLayout = ({ children, imageUrl }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-base-100">
      <div className="w-full max-w-6xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 p-4 rounded-md shadow-lg border border-primary">
          {/* Image Container - Hidden on small and medium screens */}
          <div className="hidden lg:block w-full lg:w-1/2">
            <div className="relative aspect-square overflow-hidden flex items-center justify-center rounded-md shadow-md bg-gray-200">
              <img
                src={imageUrl}
                alt="Auth illustration"
                className="w-[80%] h-[80%] object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Form Container */}
          <div className="w-full lg:w-1/2">
            <div className="bg-base-100 p-8 rounded-lg shadow-lg">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
