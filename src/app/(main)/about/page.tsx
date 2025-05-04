"use client";

import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { COMPANY_LOGO_LINKS } from "@/constants/imageLinks";
import { SOCIAL_MEDIA_LINKS } from "@/constants/shared";
import { SHARED_IMAGE_LINKS } from "@/constants/imageLinks";
import { ProgressLink } from "@/components/nprogress/NProgressHandler";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";

const education = [
  {
    institution: "University of Peradeniya",
    degree: "Bachelor of Science (Hons) in Computer Engineering",
    image: COMPANY_LOGO_LINKS.PERADENIYA_UNIVERSITY,
    icon: <GraduationCap className="w-8 h-8" />,
    logo: COMPANY_LOGO_LINKS.PERADENIYA_UNIVERSITY,
  },
];

const workExperience = [
  {
    company: "Xoftify",
    position: "Full Stack Software Developer",
    description: "Full Stack Software Developer",
    link: "https://xoftify.com",
    image: COMPANY_LOGO_LINKS.XOFTIFY,
  },
  {
    company: "Geveo Australasia",
    position: "Full Stack Software | Blockchain Developer",
    description: "Full Stack Software and Blockchain Developer",
    link: "https://geveo.com",
    image: COMPANY_LOGO_LINKS.GEEVEO,
  },
];

const socialMedia = [
  {
    name: "LinkedIn",
    link: SOCIAL_MEDIA_LINKS.LINKEDIN,
    icon: SHARED_IMAGE_LINKS.LINKEDIN,
  },
  {
    name: "GitHub",
    link: SOCIAL_MEDIA_LINKS.GITHUB,
    icon: SHARED_IMAGE_LINKS.GITHUB,
  },
];

const AboutUsPage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  return (
    <div className="min-h-screen bg-base-100">
      {/* Hero Section */}
      <section className="hero min-h-[60vh] bg-base-200">
        <div className="hero-content text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl font-bold">About Me</h1>
            <p className="py-6 text-xl">
              A passionate Computer Engineer with full-stack development
              experience, dedicated to creating innovative and efficient
              software solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Education */}
        <motion.section {...fadeInUp} className="mb-12">
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <div className="flex items-center gap-4 mb-4">
                <h2 className="text-3xl font-bold">Education</h2>
              </div>
              <div className="pl-12">
                {education.map((edu, index) => (
                  <div key={index} className="mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center">
                        <Image
                          src={edu.logo}
                          alt={`${edu.institution} Logo`}
                          width={128}
                          height={128}
                          className="max-w-full max-h-full object-contain rounded-lg"
                        />
                      </div>
                      <div className="flex items-center gap-4">
                        {edu.icon}
                        <div>
                          <h3 className="text-xl font-semibold">
                            {edu.institution}
                          </h3>
                          <p className="text-lg">{edu.degree}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Work Experience */}
        <motion.section {...fadeInUp} className="mb-12">
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <div className="flex items-center gap-4 mb-4">
                <Briefcase className="w-8 h-8" />
                <h2 className="text-3xl font-bold">Work Experience</h2>
              </div>

              <div className="pl-12 space-y-8">
                {workExperience.map((exp, index) => (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row gap-4 items-center"
                  >
                    <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center">
                      <Image
                        src={exp.image}
                        alt={`${exp.company} Logo`}
                        width={128}
                        height={128}
                        className="max-w-full max-h-full object-contain rounded-lg"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold">{exp.company}</h3>
                      <p className="text-lg">{exp.position}</p>
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link link-primary"
                      >
                        {exp.link.replace("https://", "")}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section {...fadeInUp} className="mb-12">
          <div className="card bg-base-200 shadow-xl">
            <div className="card-body">
              <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
              <div className="flex flex-wrap gap-4 justify-center">
                <ProgressLink
                  href={COMMON_PAGE_URLS.CONTACT}
                  className="btn btn-primary gap-2"
                >
                  <Mail className="w-5 h-5" />
                  Email
                </ProgressLink>
                {socialMedia.map((social, index) => (
                  <div key={index} className="btn btn-primary gap-2">
                    <motion.a
                      href={social.link}
                      target="_blank"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="hover:text-primary transition-colors"
                    >
                      <Image
                        src={social.icon}
                        alt={social.name}
                        width={24}
                        height={24}
                      />
                    </motion.a>
                    {social.name}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutUsPage;
