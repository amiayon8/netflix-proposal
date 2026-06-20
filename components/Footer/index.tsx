"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "../../utils/icons";

export default function Footer() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Background gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      <div className="-top-20 left-1/2 absolute bg-red-600/10 blur-3xl rounded-full w-[600px] h-[200px] -translate-x-1/2" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative flex flex-col justify-center items-center pt-12 pb-10 w-full text-center"
      >
        {/* Title */}
        <p className="text-gray-300 text-sm">
          Built and maintained by{" "}
          <a
            href="https://www.thenicedev.xyz/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-white hover:text-red-500 transition-colors duration-300"
          >
            The Nice Developer
          </a>
        </p>

        {/* Subtitle */}
        <p className="mt-2 text-gray-500 text-xs tracking-wide">
          Full Stack Web Developer • UI/UX Enthusiast • Problem Solver
        </p>

        {/* Social Links */}
        <div className="flex gap-6 mt-5">
          {[
            {
              label: "Website",
              href: "https://www.thenicedev.xyz/",
            },
            {
              label: "GitHub",
              href: "https://github.com/amiayon8",
            },
            {
              label: "LinkedIn",
              href: "https://www.linkedin.com/in/sarker-ayon/",
            },
            {
              label: "Instagram",
              href: "https://instagram.com/amiayon8",
            },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        {/* Divider glow line */}
        <div className="bg-gradient-to-r from-transparent via-red-600/40 to-transparent mt-6 w-[120px] h-[1px]" />

      </motion.div>
    </div>
  );
}