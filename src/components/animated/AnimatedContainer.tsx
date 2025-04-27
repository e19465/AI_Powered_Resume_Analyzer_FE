"use client";

import { motion } from "framer-motion";
///////////////////////////////////////////////////////////////

const AnimatedContainer = ({ children }: { children: React.ReactNode }) => {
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

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center text-center p-12 bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 relative overflow-hidden"
      suppressHydrationWarning
    >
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
        {children}
      </div>
    </div>
  );
};

export default AnimatedContainer;
