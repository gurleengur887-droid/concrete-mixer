import React from "react";

import { Helmet } from "react-helmet-async";

import { motion } from "framer-motion";

import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>
          Contact Us | Concrete Mixer Machine Manufacturer
        </title>

        <meta
          name="description"
          content="Contact us for concrete mixer machines, mini cranes, lift machines and construction machinery quotations across India."
        />

        <meta
          name="robots"
          content="index,follow"
        />
        <link
  rel="canonical"
  href="https://concretemixer.shop/contact"
/>
      </Helmet>

      <section className="relative min-h-screen overflow-hidden bg-[#0A0A0A] flex items-center">

        {/* GLOWS */}

        <div className="absolute top-[-200px] left-[-150px] w-[500px] h-[500px] bg-[#D4A373]/10 blur-[180px] rounded-full"></div>

        <div className="absolute bottom-[-200px] right-[-150px] w-[450px] h-[450px] bg-white/[0.04] blur-[150px] rounded-full"></div>

        {/* CONTENT */}

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 md:px-12 lg:px-20 py-24">

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* LEFT */}

            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >

              <p className="text-[#D4A373] uppercase tracking-[5px] text-sm">
                Contact Us
              </p>

              <h1 className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                Let's Build
                <br />
                Something
                <br />
                Powerful
              </h1>

              <p className="mt-8 text-zinc-400 text-lg leading-relaxed max-w-xl">
                Whether you need a concrete mixer,
                mini crane or complete construction
                machinery solution, our team is ready
                to assist you.
              </p>

              {/* BUTTONS */}

              <div className="mt-10 flex flex-wrap gap-5">

                <a
                  href="tel:+916234567890"
                  className="bg-[#D4A373] text-black px-7 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300"
                >
                  Call Now
                </a>

                <a
                  href="https://wa.me/916234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 border border-white/10 text-white px-7 py-4 rounded-2xl font-semibold hover:bg-white hover:text-black transition duration-300"
                >
                  WhatsApp
                </a>

              </div>

            </motion.div>

            {/* RIGHT CARD */}

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >

              <div className="bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 sm:p-10 lg:p-12">

                {/* PHONE */}

                <div className="pb-8 border-b border-white/10">

                  <div className="flex items-center gap-4">

                    <FaPhoneAlt className="text-[#D4A373] text-xl" />

                    <h3 className="text-white text-xl font-semibold">
                      Phone
                    </h3>

                  </div>

                  <a
                    href="tel:+916234567890"
                    className="mt-4 block text-zinc-400 hover:text-[#D4A373] transition"
                  >
                    +91 62345-67890
                  </a>

                </div>

                {/* EMAIL */}

                <div className="py-8 border-b border-white/10">

                  <div className="flex items-center gap-4">

                    <FaEnvelope className="text-[#D4A373] text-xl" />

                    <h3 className="text-white text-xl font-semibold">
                      Email
                    </h3>

                  </div>

                  <a
                    href="mailto:concretemixer87@gmail.com"
                    className="mt-4 block text-zinc-400 hover:text-[#D4A373] transition"
                  >
                    concretemixer87@gmail.com
                  </a>

                </div>

                {/* LOCATION */}

                <div className="py-8 border-b border-white/10">

                  <div className="flex items-center gap-4">

                    <FaMapMarkerAlt className="text-[#D4A373] text-xl" />

                    <h3 className="text-white text-xl font-semibold">
                      Location
                    </h3>

                  </div>

                  <a
                    href="https://maps.google.com/?q=Punjab,India"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 block text-zinc-400 hover:text-[#D4A373] transition"
                  >
                    Punjab, India
                  </a>

                </div>

                {/* SOCIALS */}

                <div className="pt-8">

                  <h3 className="text-white text-xl font-semibold mb-6">
                    Follow Us
                  </h3>

                  <div className="flex gap-4">

                    <a
                      href="https://www.facebook.com/share/1DrEU5B2WQ/"
                      className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-[#1877F2] transition duration-300"
                    >
                      <FaFacebookF />
                    </a>

                    <a
                      href="https://www.instagram.com/concrete_mixer_.machine?igsh=MXc0bXJodDAyM3N0bA=="
                      className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-[#E4405F] transition duration-300"
                    >
                      <FaInstagram />
                    </a>

                    <a
                      href="https://www.youtube.com/channel/UCYJ-asuDDCrOtVBlorEEGpQ"
                      className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-[#FF0000] transition duration-300"
                    >
                      <FaYoutube />
                    </a>

                    <a
                      href="https://wa.me/916234567890"
                      className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:bg-[#25D366] transition duration-300"
                    >
                      <FaWhatsapp />
                    </a>

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>
    </>
  );
};

export default Contact;