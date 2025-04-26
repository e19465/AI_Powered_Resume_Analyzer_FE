import React from "react";
import { Loader2 } from "lucide-react";
///////////////////////////////////////////////////////////////

interface AuthFormSubmitButtonProps {
  text: string;
  loading?: boolean;
  loadingText?: string;
}

///////////////////////////////////////////////////////////////

const AuthFormSubmitButton = ({
  text,
  loading = false,
  loadingText = "Loading...",
}: AuthFormSubmitButtonProps) => {
  return (
    <button type="submit" className="btn btn-primary w-full text-base-300">
      {loading ? (
        <div className="flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin" />
          {loadingText}
        </div>
      ) : (
        text
      )}
    </button>
  );
};

export default AuthFormSubmitButton;
