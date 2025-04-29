"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import TestimonialsCard from "./sub_components/TestimonialsCard";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer",
    content:
      "The AI resume analyzer helped me identify gaps in my experience and provided actionable suggestions. My interview callback rate increased by 40%!",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Michael Chen",
    role: "Product Manager",
    content:
      "As someone who reviews resumes regularly, I was impressed by the depth of analysis. The suggestions were spot-on and helped me present my experience more effectively.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director",
    content:
      "The detailed feedback on my resume's structure and content was invaluable. I landed my dream job within two weeks of implementing the suggestions!",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-base-200" id="testimonials-section">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: false }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">What Our Users Say</h2>
          <p className="text-lg text-base-content/70">
            Success stories from professionals who improved their resumes
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialsCard
              key={index}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
