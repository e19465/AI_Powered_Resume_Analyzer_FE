"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import TestimonialsCard from "./sub_components/TestimonialsCard";
import SlidingSection from "../shared/SlidingSection";
///////////////////////////////////////////////////////////////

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
  {
    name: "David Kim",
    role: "Data Scientist",
    content:
      "The AI-powered analysis helped me highlight my technical skills in a way that resonated with hiring managers. I received multiple offers within a month!",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Olivia Brown",
    role: "UX Designer",
    content:
      "I loved how the tool identified areas for improvement in my portfolio section. It helped me get hired at a top design firm.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "James Wilson",
    role: "Backend Developer",
    content:
      "Great suggestions on how to structure my technical experience. It definitely made my resume stand out!",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Amelia Davis",
    role: "HR Specialist",
    content:
      "This is a game-changer! It even helped me coach candidates better on their resumes. Very insightful tool.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "William Garcia",
    role: "DevOps Engineer",
    content:
      "The AI caught things even I hadn’t noticed. Tweaked my resume and got more recruiter responses within days.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Sophia Martinez",
    role: "Project Coordinator",
    content:
      "Super intuitive and accurate. It gave me confidence my resume was hitting the mark before applying.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Benjamin Lee",
    role: "Security Analyst",
    content:
      "Loved the technical breakdown of how to showcase certifications and incident reports. Top-notch feedback!",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Isabella Thompson",
    role: "Social Media Manager",
    content:
      "Pointed out inconsistencies in tone I completely missed. Refined my resume and got immediate results.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Ethan Walker",
    role: "Mobile App Developer",
    content:
      "It helped me tailor my resume to job descriptions better. I finally got callbacks from top-tier companies.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Mia Clark",
    role: "Digital Strategist",
    content:
      "Insightful and constructive feedback. It reshaped how I framed my achievements.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Alexander Lewis",
    role: "Game Developer",
    content:
      "Even flagged filler words and vague descriptions. Made my resume a lot more concise and powerful.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Charlotte Hall",
    role: "Content Writer",
    content:
      "It picked up on weak verbs and recommended stronger alternatives. Super helpful!",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Daniel Young",
    role: "AI Research Intern",
    content:
      "I used it before applying for an internship and got accepted at my top choice. Highly recommend it!",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Harper Hernandez",
    role: "Operations Manager",
    content:
      "Clear, concise recommendations that made a real difference in how my resume flowed.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Logan Robinson",
    role: "Blockchain Developer",
    content:
      "Loved how it highlighted my most relevant experience. Cleaned up my cluttered resume big time.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Grace Allen",
    role: "Customer Success Lead",
    content:
      "The tone and phrasing suggestions were golden. Helped me land a leadership role!",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
  {
    name: "Jackson Scott",
    role: "Business Analyst",
    content:
      "Perfect tool for tightening up your resume before submitting. Wouldn’t go back to manual edits again.",
    avatar: <User className="w-12 h-12 text-primary" />,
  },
];

///////////////////////////////////////////////////////////////

const TestimonialsSection = () => {
  const returnTestimonials = () => {
    return testimonials.map((testimonial, index) => (
      <TestimonialsCard key={index} testimonial={testimonial} index={index} />
    ));
  };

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

        <SlidingSection elementsList={returnTestimonials()} />
      </div>
    </section>
  );
};

export default TestimonialsSection;
