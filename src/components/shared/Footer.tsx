"use client";

import { motion } from "framer-motion";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { SHARED_IMAGE_LINKS } from "@/constants/imageLinks";
import Image from "next/image";
import { SLOGAN, SOCIAL_MEDIA_LINKS } from "@/constants/shared";
import { COMMON_PAGE_URLS } from "@/constants/pageUrls";
///////////////////////////////////////////////////////////////

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-base-300/100 text-base-content border-t border-primary/20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 place-items-center">
          {/* Logo and Brand */}
          <div className="flex flex-col items-center md:items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: false }}
              className="flex flex-col items-center gap-2 justify-center"
            >
              <Image
                src={SHARED_IMAGE_LINKS.LOGO}
                alt="Resume Analyzer Logo"
                className="h-12 w-auto rounded-md"
                width={500}
                height={500}
              />
              <h2 className="text-xl font-bold">Resume Analyzer</h2>
              <h6 className="text-sm text-gray-500 uppercase">{SLOGAN}</h6>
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
                viewport={{ once: false }}
              >
                <ProgressLink
                  href={COMMON_PAGE_URLS.ABOUT}
                  className="hover:text-primary transition-colors"
                >
                  About
                </ProgressLink>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: false }}
              >
                <ProgressLink
                  href={COMMON_PAGE_URLS.PRIVACY_POLICY}
                  className="hover:text-primary transition-colors"
                >
                  Privacy Policy
                </ProgressLink>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: false }}
              >
                <ProgressLink
                  href={COMMON_PAGE_URLS.CONTACT}
                  className="hover:text-primary transition-colors"
                >
                  Contact
                </ProgressLink>
              </motion.li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Social Media</h3>
            <div className="flex space-x-4">
              <motion.a
                href={SOCIAL_MEDIA_LINKS.GITHUB}
                target="_blank"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hover:text-primary transition-colors"
              >
                <Image
                  src={SHARED_IMAGE_LINKS.GITHUB}
                  alt="Github"
                  width={24}
                  height={24}
                />
              </motion.a>
              <motion.a
                href={SOCIAL_MEDIA_LINKS.LINKEDIN}
                target="_blank"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="hover:text-primary transition-colors"
              >
                <Image
                  src={SHARED_IMAGE_LINKS.LINKEDIN}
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
            <p className="mb-2 text-sm">
              Email: sasinduresumeanalyser@gmail.com
            </p>
            <p className="text-sm">Phone: +94 78 699 2786</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-base-300 mt-8 pt-8 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: false }}
          >
            © {currentYear} Resume Analyzer. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
