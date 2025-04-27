"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
///////////////////////////////////////////////////////////////

interface FileListItemProps {
  file: File;
  onRemove: () => void;
}
///////////////////////////////////////////////////////////////

const FileListItem: React.FC<FileListItemProps> = ({ file, onRemove }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex items-center justify-between p-3 bg-base-200 rounded-lg hover:bg-base-300 transition-colors"
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium truncate max-w-[200px]">
          {file.name}
        </span>
        <span className="text-xs text-base-content/60">
          {(file.size / 1024 / 1024).toFixed(2)} MB
        </span>
      </div>
      <button
        onClick={onRemove}
        className="btn btn-ghost btn-sm btn-circle hover:bg-error/20"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

export default FileListItem;
