"use client";

import { motion } from "framer-motion";
///////////////////////////////////////////////////////////////////////

interface TestimonialsCardProps {
  testimonial: {
    name: string;
    role: string;
    content: string;
    avatar: React.ReactNode;
  };
  index: number;
}

///////////////////////////////////////////////////////////////////////

const TestimonialsCard = ({ testimonial, index }: TestimonialsCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.02,
        y: -5,
        transition: { duration: 0.2 },
      }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: false }}
      className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300"
    >
      <motion.div
        className="card-body"
        whileHover={{
          backgroundColor: "rgba(var(--primary), 0.02)",
          transition: { duration: 0.2 },
        }}
      >
        <div className="flex items-center gap-4 mb-4">
          <motion.div
            className="avatar placeholder"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-primary/10 text-primary rounded-full w-12 h-12">
              {testimonial.avatar}
            </div>
          </motion.div>
          <div>
            <h3 className="font-bold">{testimonial.name}</h3>
            <p className="text-sm text-base-content/70">{testimonial.role}</p>
          </div>
        </div>
        <p className="text-base-content/70">{testimonial.content}</p>
      </motion.div>
    </motion.div>
  );
};

export default TestimonialsCard;
