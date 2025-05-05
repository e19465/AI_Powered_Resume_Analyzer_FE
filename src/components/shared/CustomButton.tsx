"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
///////////////////////////////////////////////////////////////

interface CustomButtonProps {
  onClick: () => void;
  disabled?: boolean;
  icon: React.ReactNode;
  text: string;
  className?: string;
  isLoading?: boolean;
}

///////////////////////////////////////////////////////////////

const CustomButton = ({
  onClick,
  disabled = false,
  icon,
  text,
  className = "",
  isLoading = false,
}: CustomButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`btn gap-2 ${className} ${disabled && "btn-disabled"}`}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          {text}...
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
