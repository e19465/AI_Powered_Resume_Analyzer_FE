"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { forwardRef } from "react";
///////////////////////////////////////////////////////////////

interface CustomButtonProps {
  onClick?: (e: any) => void;
  disabled?: boolean;
  icon?: React.ReactNode | null;
  text?: string;
  className?: string;
  isLoading?: boolean;
  loadingText?: string;
  title?: string;
  defaultBtn?: boolean;
  type?: "button" | "submit" | "reset";
}

///////////////////////////////////////////////////////////////

const CustomButton = forwardRef<HTMLButtonElement, CustomButtonProps>(
  (
    {
      onClick = () => {},
      disabled = false,
      icon = null,
      text = null,
      className = "",
      isLoading = false,
      loadingText = "Loading...",
      title,
      defaultBtn = true,
      type = "button",
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`${defaultBtn ? "btn" : ""} gap-2 ${className} ${
          disabled && "btn-disabled"
        }`}
        onClick={onClick}
        disabled={disabled || isLoading}
        title={title}
        type={type}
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
  }
);

CustomButton.displayName = "CustomButton";

export default CustomButton;
