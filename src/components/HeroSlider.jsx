import React from "react";
import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Pagination,
  EffectFade,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const images = [
  "images/hero1.jpg",
  "images/hero2.jpg",
  "images/hero3.jpg",
  "images/hero4.jpg",
];

const HeroSlider = () => {
  return (
    <section
      className="w-full h-screen"
      aria-label="Concrete Mixer Machine Manufacturer"
    >
      <Swiper
        modules={[
          Autoplay,
          Pagination,
          EffectFade,
        ]}
        effect="fade"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        speed={2500}
        pagination={{ clickable: true }}
        loop={true}
        className="h-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-screen bg-cover bg-center relative"
              style={{
                backgroundImage: `url(${img})`,
              }}
            >
              {/* OVERLAY */}
              <div className="absolute inset-0 bg-black/60"></div>

              {/* GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

              {/* CONTENT */}
              <div className="absolute inset-0 flex items-center px-6 sm:px-10 md:px-16 lg:px-24">
                <div className="max-w-xl sm:max-w-2xl lg:max-w-4xl">

                  {/* TAG */}
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.2,
                    }}
                    className="mb-5 sm:mb-7"
                  >
                    <span className="bg-white/10 backdrop-blur-md border border-white/10 text-[#D4A373] px-4 py-2 sm:px-5 sm:py-2 rounded-full text-[10px] sm:text-sm tracking-[3px] uppercase">
                      Concrete Mixer Machine Supplier
                    </span>
                  </motion.div>

                  {/* SEO H1 */}
                  <motion.h1
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 0.4,
                    }}
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#F5F5F5] leading-tight"
                  >
                    Concrete Mixer
                    <br />
                    Machines For
                    <br />
                    Modern Construction
                  </motion.h1>

                  {/* SEO SUBTEXT */}
                  <motion.p
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 1,
                      delay: 0.7,
                    }}
                    className="mt-5 sm:mt-8 text-sm sm:text-lg md:text-xl lg:text-2xl text-zinc-300 leading-relaxed max-w-2xl"
                  >
                    Leading manufacturer and supplier of
                    concrete mixer machines, mini cranes,
                    lift machines and construction machinery
                    engineered for durability and efficiency.
                  </motion.p>

                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default HeroSlider;