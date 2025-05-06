"use client";

import { motion, AnimatePresence } from "framer-motion";
import CustomButton from "./CustomButton";
///////////////////////////////////////////////////////////////

interface ModalProps {
  dialogText?: string | null;
  dialogQuestion: string;
  handleClose: () => void;
  isModelOpen: boolean;
  isLoading: boolean;
  handleAccept: () => void;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  loadingText: string;
  notLoadingText: string;
}

///////////////////////////////////////////////////////////////

const Modal: React.FC<ModalProps> = ({
  dialogText = null,
  dialogQuestion,
  handleClose,
  isModelOpen,
  isLoading,
  handleAccept,
  Icon,
  loadingText,
  notLoadingText,
}) => {
  return (
    <>
      {isModelOpen ? (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal modal-open"
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20 }}
              className="modal-box bg-gradient-to-l from-base-300/100 to-base-200/20 shadow-md rounded-lg shadow-primary/30 border border-primary/50 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center justify-center">
                <motion.div
                  initial={{ y: -20 }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="avatar placeholder mb-6 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-400 via-pink-500 to-red-500"
                >
                  <Icon className="w-10 h-10 text-white" />
                </motion.div>

                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl font-semibold text-base-content text-center"
                >
                  {dialogQuestion}
                </motion.h2>

                {dialogText && (
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-4 text-center text-base-content/70"
                  >
                    {dialogText}
                  </motion.p>
                )}

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="modal-action w-full justify-center gap-4 mt-6"
                >
                  <CustomButton
                    onClick={handleClose}
                    text="Cancel"
                    className="btn bg-base-200 hover:bg-base-300 text-base-content border border-primary/50"
                  />
                  <CustomButton
                    onClick={handleAccept}
                    text={notLoadingText}
                    className="btn bg-primary hover:bg-primary-focus text-primary-content border-none"
                    isLoading={isLoading}
                    loadingText={loadingText}
                  />
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      ) : null}
    </>
  );
};

export default Modal;
