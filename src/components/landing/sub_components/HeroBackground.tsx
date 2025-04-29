"use client";

import { motion } from "framer-motion";
import { Circle, Square, Triangle, Star, Hexagon } from "lucide-react";
///////////////////////////////////////////////////////////////

const HeroBackground = () => {
  const shapes = [
    {
      Icon: Circle,
      size: 40,
      color: "text-primary/60",
      delay: 0,
      x: 10,
      y: 20,
    },
    {
      Icon: Square,
      size: 30,
      color: "text-secondary/60",
      delay: 0.2,
      x: 80,
      y: 40,
    },
    {
      Icon: Triangle,
      size: 50,
      color: "text-accent/60",
      delay: 0.4,
      x: 5,
      y: 70,
    },
    {
      Icon: Star,
      size: 35,
      color: "text-primary/60",
      delay: 0.6,
      x: 70,
      y: 10,
    },
    {
      Icon: Hexagon,
      size: 45,
      color: "text-secondary/60",
      delay: 0.8,
      x: 95,
      y: 50,
    },
    {
      Icon: Circle,
      size: 25,
      color: "text-accent/60",
      delay: 1.0,
      x: 20,
      y: 80,
    },
    {
      Icon: Square,
      size: 28,
      color: "text-primary/60",
      delay: 1.2,
      x: 90,
      y: 70,
    },
    {
      Icon: Triangle,
      size: 40,
      color: "text-secondary/60",
      delay: 1.4,
      x: 3,
      y: 15,
    },
    {
      Icon: Star,
      size: 30,
      color: "text-accent/60",
      delay: 1.6,
      x: 40,
      y: 90,
    },
    {
      Icon: Hexagon,
      size: 35,
      color: "text-primary/60",
      delay: 1.8,
      x: 98,
      y: 85,
    },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map(({ Icon, size, color, delay, x, y }, index) => (
        <motion.div
          key={index}
          initial={{
            opacity: 0.6,
            scale: 0.8,
            x: "-50%",
            y: "-50%",
          }}
          animate={{
            opacity: [0.6, 1, 0.6],
            scale: [0.8, 1, 0.8],
            x: ["-50%", "-40%", "-50%"],
            y: ["-50%", "-60%", "-50%"],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 10,
            delay: delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute ${color}`}
          style={{
            left: `${x}%`,
            top: `${y}%`,
          }}
        >
          <Icon size={size} />
        </motion.div>
      ))}
    </div>
  );
};

export default HeroBackground;
