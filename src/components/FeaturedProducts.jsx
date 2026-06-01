import React from "react";

import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";

import products from "../data/products";

const FeaturedProducts = () => {
  return (
    <section
  id="products"
  aria-label="Featured Construction Equipment"
  className="relative overflow-hidden py-28 px-6 md:px-12 lg:px-20 bg-[#070707]"
>
      {/* PREMIUM BACKGROUND */}

      <div className="absolute top-[-200px] left-[-150px] w-[600px] h-[600px] bg-[#D4A373]/10 blur-[160px] rounded-full animate-pulse"></div>

      <div className="absolute bottom-[-200px] right-[-150px] w-[500px] h-[500px] bg-white/[0.04] blur-[140px] rounded-full animate-pulse"></div>

      {/* SECTION TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 text-center mb-24"
      >
        <p className="text-[#D4A373] uppercase tracking-[6px] text-sm">
          Our Products
        </p>

        <h2 className="text-4xl md:text-6xl font-bold text-[#F5F5F5] mt-5 leading-tight">
  Featured Construction Equipment
</h2>

        <p className="text-zinc-400 mt-6 max-w-3xl mx-auto text-lg leading-relaxed">
  High-performance construction machinery built
  for durability, efficiency and reliability on
  modern construction projects.
</p>

        {/* SEO TEXT */}
        <p className="sr-only">
          Concrete mixer machine manufacturer and supplier
          in India offering construction machinery,
          mini cranes, lift machines and industrial
          construction equipment.
        </p>
      </motion.div>

      {/* PRODUCTS */}
      <div className="relative z-10 flex flex-col gap-14">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 120 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: index * 0.1,
            }}
            viewport={{ once: true }}
            className="group grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white/[0.03] backdrop-blur-2xl border border-white/10 rounded-[40px] overflow-hidden p-6 md:p-10 hover:border-[#D4A373]/40 hover:-translate-y-2 transition-all duration-700"
          >
            {/* IMAGE SIDE */}
            <div className={`${index % 2 !== 0 ? "lg:order-2" : ""}`}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="relative bg-gradient-to-br from-white/[0.05] to-transparent rounded-[30px] p-6 sm:p-10 flex items-center justify-center min-h-[300px] sm:min-h-[420px]"
              >
                <motion.img
                  src={product.image}
                  alt={`${product.name} - Construction Machinery Manufacturer`}
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.2,
                  }}
                  viewport={{ once: true }}
                  className="w-full h-full max-h-[380px] object-contain group-hover:scale-105 transition duration-700"
                />

                <div className="absolute bottom-0 w-[60%] h-[60px] bg-[#D4A373]/20 blur-[50px] rounded-full"></div>
              </motion.div>
            </div>

            {/* CONTENT SIDE */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2,
              }}
              viewport={{ once: true }}
              className={`flex flex-col justify-center ${
                index % 2 !== 0 ? "lg:order-1" : ""
              }`}
            >
              <p className="text-[#D4A373] uppercase tracking-[5px] text-sm mb-4">
                Product {product.id}
              </p>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F5F5] leading-tight">
                {product.name}
              </h3>

              <p className="mt-6 text-zinc-400 text-lg leading-relaxed max-w-xl">
                {product.subtitle}
              </p>

              {/* FEATURES */}
              <div className="mt-8 flex flex-wrap gap-4">
                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white/[0.04] border border-white/10 px-5 py-3 rounded-full text-sm text-zinc-300"
                >
                  Concrete Mixing
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white/[0.04] border border-white/10 px-5 py-3 rounded-full text-sm text-zinc-300"
                >
                  Industrial Grade
                </motion.div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="bg-white/[0.04] border border-white/10 px-5 py-3 rounded-full text-sm text-zinc-300"
                >
                  Construction Equipment
                </motion.div>
              </div>

              {/* BUTTONS */}
              <div className="mt-10 flex flex-wrap gap-5">
                <motion.a
  href={product.brochure}
  download
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.96 }}
  className="bg-[#D4A373] text-black px-7 py-4 rounded-2xl font-semibold transition duration-300 inline-flex items-center justify-center"
>
  Download Brochure
</motion.a>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.96 }}
                  className="bg-white/10 border border-white/10 backdrop-blur-xl hover:bg-white hover:text-black text-white px-7 py-4 rounded-2xl font-semibold transition duration-300"
                >
                  Download Quotation
                </motion.button>

                <motion.a
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  href="https://youtube.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-3 text-white hover:text-[#D4A373] font-semibold transition-all duration-300"
                >
                  Watch Product Demo

                  <HiArrowUpRight className="text-xl group-hover:translate-x-1 group-hover:-translate-y-1 transition duration-300" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;