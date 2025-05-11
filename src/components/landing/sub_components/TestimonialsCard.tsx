"use client";

import { truncateWords } from "@/utils/shared";
import { motion } from "framer-motion";
///////////////////////////////////////////////////////////////

interface TestimonialsCardProps {
  testimonial: {
    name: string;
    role: string;
    content: string;
    avatar: React.ReactNode;
  };
  index: number;
}

///////////////////////////////////////////////////////////////

const TestimonialsCard = ({ testimonial, index }: TestimonialsCardProps) => {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        transition: { duration: 0.2 },
      }}
      className="card bg-base-100 shadow-md hover:shadow-lg transition-shadow duration-200 w-[300px] h-[200px]"
    >
      <div className="card-body">
        <div className="flex items-center gap-4 mb-4">
          <div className="avatar placeholder">
            <div className="bg-primary/10 text-primary rounded-full w-12 h-12 flex items-center justify-center">
              {testimonial.avatar}
            </div>
          </div>
          <div>
            <h3 className="font-bold">{testimonial.name}</h3>
            <p className="text-sm text-base-content/70">{testimonial.role}</p>
          </div>
        </div>
        <p className="text-base-content/70">
          {truncateWords(testimonial.content, 20)}
        </p>
      </div>
    </motion.div>
  );
};

export default TestimonialsCard;
