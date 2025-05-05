"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
///////////////////////////////////////////////////////////////

interface CustomButtonProps {
  onClick?: (
    e:
      | React.MouseEvent<HTMLButtonElement>
      | React.FormEvent<HTMLFormElement>
      | any
  ) => void;
  disabled?: boolean;
  icon?: React.ReactNode | null;
  text: string;
  className?: string;
  isLoading?: boolean;
  loadingText?: string;
}

///////////////////////////////////////////////////////////////

const CustomButton = ({
  onClick,
  disabled = false,
  icon,
  text,
  className = "",
  isLoading = false,
  loadingText = "Loading...",
}: CustomButtonProps) => {
  const handleClick = (
    e:
      | React.MouseEvent<HTMLButtonElement>
      | React.FormEvent<HTMLFormElement>
      | any
  ) => {
    if (onClick) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`btn gap-2 ${className} ${disabled && "btn-disabled"}`}
      onClick={handleClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          {loadingText}
        </>
      ) : (
        <>
          {icon}
          {text}
        </>
      )}
    </motion.button>
  );
};

export default CustomButton;
