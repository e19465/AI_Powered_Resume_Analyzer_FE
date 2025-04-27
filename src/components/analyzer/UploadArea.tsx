"use client";

import React, { useCallback } from "react";
import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import FileListItem from "./FileListItem";
///////////////////////////////////////////////////////////////

const ACCEPTED_FILE_TYPES = {
  "application/pdf": [".pdf"],
  "application/msword": [".doc"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    ".docx",
  ],
};

interface UploadAreaProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
}

///////////////////////////////////////////////////////////////
const UploadArea: React.FC<UploadAreaProps> = ({ files, onFilesChange }) => {
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newFiles = Array.from(e.target.files || []);
      const validFiles = newFiles.filter((file) =>
        Object.keys(ACCEPTED_FILE_TYPES).includes(file.type)
      );
      onFilesChange([...files, ...validFiles]);
    },
    [onFilesChange, files]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      const droppedFiles = Array.from(e.dataTransfer.files);
      const validFiles = droppedFiles.filter((file) =>
        Object.keys(ACCEPTED_FILE_TYPES).includes(file.type)
      );
      onFilesChange([...files, ...validFiles]);
    },
    [onFilesChange, files]
  );

  const removeFile = useCallback(
    (index: number, currentFiles: File[]) => {
      const newFiles = currentFiles.filter((_, i) => i !== index);
      onFilesChange(newFiles);
    },
    [onFilesChange]
  );

  return (
    <div className="card bg-base-100 shadow-xl border border-primary/20">
      <div className="card-body">
        <h2 className="card-title">Upload Resumes</h2>

        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-center w-full">
            <label
              htmlFor="dropzone-file"
              className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-base-200 transition-colors"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-8 h-8 mb-2" />
                <p className="mb-2 text-sm">
                  <span className="font-semibold">Click to upload</span> or drag
                  and drop
                </p>
                <p className="text-xs text-base-content/60">
                  PDF, DOC, DOCX files only
                </p>
              </div>
              <input
                id="dropzone-file"
                type="file"
                className="hidden"
                multiple
                accept={Object.values(ACCEPTED_FILE_TYPES).flat().join(",")}
                onChange={handleFileChange}
              />
            </label>
          </div>

          {files.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              {files.map((file, index) => (
                <FileListItem
                  key={index}
                  file={file}
                  onRemove={() => removeFile(index, files)}
                />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadArea;
