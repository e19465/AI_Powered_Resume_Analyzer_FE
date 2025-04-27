"use client";

import { useEffect, useState } from "react";
import { use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AUTH_PAGE_URLS } from "@/constants/pageUrls";
import { CheckCircle, XCircle, Loader2, Sparkles } from "lucide-react";
import { ProgressLink } from "@/components/nprogress/NProgressHandler";
///////////////////////////////////////////////////////////////

interface ActivateAccountPageProps {
  params: Promise<{ uid: string; token: string }>;
}

///////////////////////////////////////////////////////////////

const ActivateAccountPage = ({ params }: ActivateAccountPageProps) => {
  const resolvedParams = use(params);
  const { uid, token } = resolvedParams;
  const [loading, setLoading] = useState(true);
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [activationStatus, setActivationStatus] = useState<
    "success" | "error" | null
  >(null);

  const titles = [
    "Initializing account activation",
    "Verifying credentials",
    "Securing your account",
    "Processing activation",
    "Almost complete",
    "Wait for a moment",
    "Almost done",
    "Hold on tight",
    "Just one more step",
    "Please wait",
    "Finalizing setup",
    "Processing",
  ];

  // Fixed positions for background elements to prevent hydration mismatch
  const dotPositions = [
    { top: "10%", left: "15%" },
    { top: "30%", left: "80%" },
    { top: "60%", left: "20%" },
    { top: "80%", left: "70%" },
    { top: "40%", left: "50%" },
  ];

  const trianglePositions = [
    { top: "25%", left: "30%" },
    { top: "65%", left: "60%" },
    { top: "45%", left: "85%" },
  ];

  useEffect(() => {
    const activateAccount = async () => {
      try {
        if (!uid || !token) {
          setActivationStatus("error");
          setLoading(false);
          return;
        }
        // await new Promise((resolve) => setTimeout(resolve, 20000));

        // TODO: Call the API to activate the account

        setActivationStatus("success");
      } catch (error) {
        console.error("Activation error:", error);
        setActivationStatus("error");
      } finally {
        setLoading(false);
      }
    };

    activateAccount();
  }, [resolvedParams]);

  // For the loading animation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 relative overflow-hidden"
      suppressHydrationWarning
    >
      {/* Enhanced animated background shapes */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Large floating circles */}
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-indigo-200 rounded-full opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 45, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-blue-200 rounded-full opacity-20"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -45, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Small floating dots */}
        {dotPositions.map((pos, i) => (
          <motion.div
            key={i}
            className="absolute w-4 h-4 bg-indigo-300 rounded-full opacity-30"
            style={pos}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}

        {/* Floating triangles */}
        {trianglePositions.map((pos, i) => (
          <motion.div
            key={`triangle-${i}`}
            className="absolute w-8 h-8 border-l-[16px] border-r-[16px] border-b-[28px] border-l-transparent border-r-transparent border-b-indigo-200 opacity-20"
            style={pos}
            animate={{
              rotate: [0, 180, 360],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}
      </motion.div>

      <div className="relative z-10 w-full max-w-2xl bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Resume Analyzer
        </motion.h1>

        {loading && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-sm text-gray-500 mb-8 tracking-wider uppercase font-medium"
          >
            Account Activation Process
          </motion.p>
        )}

        {loading ? (
          <div className="space-y-8">
            <div className="relative h-10">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTitleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="text-lg md:text-2xl text-gray-700 font-semibold"
                >
                  {titles[currentTitleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="relative">
              <motion.div
                className="flex justify-center"
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <Loader2 className="w-12 h-12 text-indigo-600" />
              </motion.div>
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="w-24 h-24 border-4 border-indigo-200 rounded-full" />
              </motion.div>
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="w-32 h-32 border-4 border-blue-200 rounded-full" />
              </motion.div>
            </div>
            <motion.div
              className="flex justify-center space-x-2"
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles className="w-5 h-5 text-indigo-400" />
              <Sparkles className="w-5 h-5 text-blue-400" />
              <Sparkles className="w-5 h-5 text-purple-400" />
            </motion.div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {activationStatus === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex flex-col items-center space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  }}
                >
                  <CheckCircle className="w-24 h-24 text-green-500" />
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-green-600 text-2xl font-bold"
                >
                  Account Successfully Activated
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-600 text-sm"
                >
                  Your account has been successfully verified and is now ready
                  for use
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <ProgressLink
                    href={AUTH_PAGE_URLS.SIGN_IN}
                    className="inline-flex items-center px-6 py-3 bg-indigo-800 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium"
                  >
                    Proceed to Sign In
                  </ProgressLink>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex flex-col items-center space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20,
                  }}
                >
                  <XCircle className="w-24 h-24 text-red-500" />
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-red-600 text-2xl font-bold"
                >
                  Activation Failed
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-gray-600 max-w-md"
                >
                  We were unable to activate your account. This may be due to an
                  expired or invalid activation link.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <ProgressLink
                    href={AUTH_PAGE_URLS.SEND_ACTIVATION_EMAIL}
                    className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors duration-200 font-medium"
                  >
                    Request New Activation Link
                  </ProgressLink>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};

export default ActivateAccountPage;
