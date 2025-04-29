"use client";

import { motion } from "framer-motion";
import { Trash } from "lucide-react";

const DeleteIconButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="absolute top-2 right-2 p-2 bg-error/20 text-error rounded-full hover:bg-error/30 cursor-pointer z-10 transition"
      data-tip="Delete"
    >
      <Trash size={20} />
    </motion.button>
  );
};

export default DeleteIconButton;
