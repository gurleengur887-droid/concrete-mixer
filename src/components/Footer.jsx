import React from "react";

import { motion } from "framer-motion";
import { FaYoutube } from "react-icons/fa";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
  aria-label="Website Footer"
      className="relative overflow-hidden pt-20 sm:pt-24 pb-10 px-5 sm:px-8 md:px-12 lg:px-20 border-t border-white/5 bg-[radial-gradient(circle_at_top_left,_rgba(212,163,115,0.12),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.04),transparent_20%),linear-gradient(to_bottom,_#050505,_#0A0A0A)]"
    >

      {/* PREMIUM BLUR LIGHTS */}

      <div className="absolute top-[-100px] left-[20%] w-[500px] h-[500px] bg-[#D4A373]/10 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[10%] w-[400px] h-[400px] bg-white/[0.04] blur-[130px] rounded-full"></div>

      {/* NOISE TEXTURE */}

      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/asfalt-dark.png')",
        }}
      ></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto">

        {/* TOP SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            {/* LOGO */}
            <div className="flex items-center gap-4">

              <motion.img
                whileHover={{ rotate: 5, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                src="/logo.png"
                alt="Concrete Mixer Construction Machinery Logo"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain"
              />

              <div>

                <h1 className="text-xl sm:text-2xl font-bold text-white">
                  Concrete Mixer
                </h1>

                <p className="text-zinc-400 text-xs sm:text-sm">
                  Construction Machinery
                </p>

              </div>

            </div>

            {/* TEXT */}
            <p className="mt-6 text-zinc-400 leading-relaxed text-sm sm:text-base max-w-sm">
             Premium construction machinery manufacturer
specializing in concrete mixers, mini cranes,
lift machines and industrial construction equipment.
            </p>

            {/* SOCIALS */}
            <div className="mt-8 flex items-center gap-4">

              {/* INSTAGRAM */}
              <motion.a
                whileHover={{
                  y: -6,
                  scale: 1.08,
                }}
                whileTap={{ scale: 0.95 }}
                href="/"
                className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-[#D4A373] hover:text-black transition-all duration-500"
              >
                <FaInstagram />
              </motion.a>

              {/* FACEBOOK */}
              <motion.a
                whileHover={{
                  y: -6,
                  scale: 1.08,
                }}
                whileTap={{ scale: 0.95 }}
                href="/"
                className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-[#D4A373] hover:text-black transition-all duration-500"
              >
                <FaFacebookF />
              </motion.a>

              {/* WHATSAPP */}
              <motion.a
                whileHover={{
                  y: -6,
                  scale: 1.08,
                }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-[#25D366] transition-all duration-500"
              >
                <FaWhatsapp />
              </motion.a>

              {/* YOUTUBE */}
              <motion.a
  whileHover={{
    y: -6,
    scale: 1.08,
  }}
  whileTap={{ scale: 0.95 }}
  href="https://www.youtube.com/channel/UCYJ-asuDDCrOtVBlorEEGpQ"
  target="_blank"
  rel="noreferrer"
  className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-[#FF0000] transition-all duration-500"
>
  <FaYoutube />
</motion.a>
            </div>

          </motion.div>

          {/* QUICK LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            viewport={{ once: true }}
          >

            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Quick Links
            </h2>

            <div className="mt-7 flex flex-col gap-4 text-zinc-400 text-sm sm:text-base">

              <Link
                to="/"
                className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300"
              >
                About
              </Link>

              <Link
                to="/"
                className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300"
              >
                Products
              </Link>

              <Link
                to="/contact"
                className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300"
              >
                Contact
              </Link>

            </div>

          </motion.div>

          {/* PRODUCTS */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            viewport={{ once: true }}
          >

            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Products
            </h2>

            <div className="mt-7 flex flex-col gap-4 text-zinc-400 text-sm sm:text-base">

              <p className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300 cursor-pointer">
                Concrete Mixer
              </p>

              <p className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300 cursor-pointer">
                Mini Crane
              </p>

              <p className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300 cursor-pointer">
                Lift Machine
              </p>

              <p className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300 cursor-pointer">
                Bar Cutting Machine
              </p>

              <p className="hover:text-[#D4A373] hover:translate-x-2 transition-all duration-300 cursor-pointer">
                Concrete Hopper
              </p>

            </div>

          </motion.div>

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
            viewport={{ once: true }}
          >

            <h2 className="text-xl sm:text-2xl font-semibold text-white">
              Contact
            </h2>

            <div className="mt-7 flex flex-col gap-5 text-zinc-400 text-sm sm:text-base">

              {/* PHONE */}
              <motion.a
                whileHover={{ x: 6 }}
                href="tel:+916283424183"
                className="flex items-center gap-3 hover:text-[#D4A373] transition-all duration-300"
              >

                <FaPhoneAlt className="text-[#D4A373] shrink-0" />

                <span>+91 62834-24183</span>

              </motion.a>

              {/* EMAIL */}
              <motion.a
                whileHover={{ x: 6 }}
                href="mailto:concretemixer87@gmail.com"
                className="flex items-center gap-3 hover:text-[#D4A373] transition-all duration-300 break-all"
              >

                <FaEnvelope className="text-[#D4A373] shrink-0" />

                <span>concretemixer87@gmail.com</span>

              </motion.a>

              {/* LOCATION */}
              <motion.a
                whileHover={{ x: 6 }}
                href="https://maps.google.com/?q=Punjab,India"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 hover:text-[#D4A373] transition-all duration-300"
              >

                <FaMapMarkerAlt className="text-[#D4A373] shrink-0" />

                <span>Punjab, India</span>

              </motion.a>

            </div>

          </motion.div>

        </div>

        {/* BOTTOM */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: 0.4,
          }}
          viewport={{ once: true }}
          className="mt-16 sm:mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4"
        >

          <p className="text-zinc-500 text-xs sm:text-sm text-center md:text-left">
            © 2026 Concrete Mixer. All Rights Reserved.
          </p>

          <motion.p
            whileHover={{ letterSpacing: "1px" }}
            className="text-zinc-500 text-xs sm:text-sm text-center"
          >
            Designed With Precision
          </motion.p>

        </motion.div>

      </div>

    </footer>
  );
};

export default Footer;