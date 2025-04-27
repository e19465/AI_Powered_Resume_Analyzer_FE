"use client";

import { motion } from "framer-motion";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { SharedImageLinks } from "@/constants/imageLinks";
import Image from "next/image";
import { SocialMediaLinks } from "@/constants/shared";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-200 text-base-content">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 place-items-center">
          {/* Logo and Brand */}
          <div className="flex flex-col items-center md:items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-2 justify-center"
            >
              <img
                src={SharedImageLinks.Logo}
                alt="Resume Analyzer Logo"
                className="h-12 w-auto rounded-md"
              />
              <h2 className="text-xl font-bold">Resume Analyzer</h2>
              <h6 className="text-sm text-gray-500 uppercase">
                hire smarter | apply better
              </h6>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <ProgressLink
                  href="/about-us"
                  className="hover:text-primary transition-colors"
                >
                  About Us
                </ProgressLink>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <ProgressLink
                  href="/privacy-policy"
                  className="hover:text-primary transition-colors"
                >
                  Privacy Policy
                </ProgressLink>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <ProgressLink
                  href="/contact-us"
                  className="hover:text-primary transition-colors"
                >
                  Contact Us
                </ProgressLink>
              </motion.li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <motion.a
                href={SocialMediaLinks.Github}
                target="_blank"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hover:text-primary transition-colors"
              >
                <Image
                  src={SharedImageLinks.Github}
                  alt="Github"
                  width={24}
                  height={24}
                />
              </motion.a>
              <motion.a
                href={SocialMediaLinks.Linkedin}
                target="_blank"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hover:text-primary transition-colors"
              >
                <Image
                  src={SharedImageLinks.Linkedin}
                  alt="Linkedin"
                  width={24}
                  height={24}
                />
              </motion.a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <p className="mb-2">Email: support@resumeanalyzer.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-base-300 mt-8 pt-8 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            © {currentYear} Resume Analyzer. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
