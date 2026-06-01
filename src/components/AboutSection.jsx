import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <>
  <Helmet>

    <title>
      About Us | Concrete Mixer Machine Manufacturer in India
    </title>

    <meta
      name="description"
      content="Leading manufacturer and supplier of concrete mixer machines, mini cranes, lift machines and construction machinery across India. Premium quality equipment engineered for durability and performance."
    />

    <meta
      name="keywords"
      content="concrete mixer machine manufacturer, construction machinery supplier, mini crane manufacturer, lift machine supplier, construction equipment india, industrial machinery manufacturer"
    />

    <meta
      name="robots"
      content="index, follow"
    />

    <meta
      name="author"
      content="Concrete Mixer"
    />

    {/* Open Graph */}
    <meta
      property="og:title"
      content="About Us | Concrete Mixer Machine Manufacturer"
    />

    <meta
      property="og:description"
      content="Trusted manufacturer and supplier of construction machinery, concrete mixer machines, mini cranes and lift machines."
    />

    <meta
      property="og:type"
      content="website"
    />

    <meta
      property="og:image"
      content="/images/hero1.jpg"
    />

    {/* Twitter */}
    <meta
      name="twitter:card"
      content="summary_large_image"
    />

    <meta
      name="twitter:title"
      content="About Us | Concrete Mixer Machine Manufacturer"
    />

    <meta
      name="twitter:description"
      content="Premium construction machinery engineered for performance, durability and reliability."
    />

    {/* Canonical URL */}
   <link
  rel="canonical"
  href="https://concretemixer.shop/about"
/>

    {/* Schema Markup */}
    <script type="application/ld+json">
      {`
      {
        "@context":"https://schema.org",
        "@type":"Organization",
        "name":"Concrete Mixer",
        "url":"https://concretemixer.shop",
        "description":"Manufacturer and supplier of concrete mixer machines, mini cranes, lift machines and construction machinery.",
        "areaServed":"India"
      }
      `}
    </script>

  </Helmet>

  
    <section
      id="about"
      className="relative min-h-screen overflow-hidden flex items-center justify-center bg-black py-24 lg:py-0"
    >

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">

        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1974&auto=format&fit=crop"
          alt="Concrete Mixer Machine Manufacturer and Construction Machinery Supplier in India"
          className="w-full h-full object-cover scale-105 blur-[2px]"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/75"></div>

        {/* GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-[#D4A373]/10"></div>

      </div>

      {/* GLOW */}
      <div className="absolute top-[10%] left-[10%] w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] bg-[#D4A373]/10 blur-[140px] rounded-full"></div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 lg:px-20 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >

            {/* SMALL TAG */}
            <div className="mb-6 flex justify-center lg:justify-start">

              <span className="bg-white/10 backdrop-blur-xl border border-white/10 text-[#D4A373] px-4 py-2 sm:px-5 sm:py-2 rounded-full text-[10px] sm:text-sm tracking-[3px] uppercase">
                Construction Machinery Manufacturer
              </span>

            </div>

            {/* MAIN HEADING */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#F5F5F5] leading-tight">
              Building
              <br />
              Modern
              <br />
              Construction Solutions
            </h1>

            {/* DESCRIPTION */}
           <p className="mt-6 sm:mt-8 text-sm sm:text-lg md:text-xl text-zinc-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
  Premium construction machinery engineered for
  durability, performance and reliability across
  modern construction projects.
</p>

            {/* SEO CONTENT */}
            <p className="sr-only">
              Concrete mixer machine manufacturer in India,
              construction machinery supplier, mini crane
              manufacturer, lift machine supplier and industrial
              construction equipment company serving customers
              across India.
            </p>

          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6"
          >

            {/* CARD 1 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-[28px] sm:rounded-[30px] p-6 sm:p-8"
            >

              <h2 className="text-4xl sm:text-5xl font-bold text-[#D4A373]">
                500+
              </h2>

              <p className="mt-4 text-zinc-300 text-base sm:text-lg leading-relaxed">
                Projects Completed
              </p>

            </motion.div>

            {/* CARD 2 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-[28px] sm:rounded-[30px] p-6 sm:p-8"
            >

              <h2 className="text-4xl sm:text-5xl font-bold text-[#D4A373]">
                24/7
              </h2>

              <p className="mt-4 text-zinc-300 text-base sm:text-lg leading-relaxed">
                Customer Support
              </p>

            </motion.div>

            {/* CARD 3 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-[28px] sm:rounded-[30px] p-6 sm:p-8"
            >

              <h2 className="text-4xl sm:text-5xl font-bold text-[#D4A373]">
                PAN
              </h2>

              <p className="mt-4 text-zinc-300 text-base sm:text-lg leading-relaxed">
                India Delivery
              </p>

            </motion.div>

            {/* CARD 4 */}
            <motion.div
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-white/[0.05] backdrop-blur-2xl border border-white/10 rounded-[28px] sm:rounded-[30px] p-6 sm:p-8"
            >

              <h2 className="text-4xl sm:text-5xl font-bold text-[#D4A373]">
                100%
              </h2>

              <p className="mt-4 text-zinc-300 text-base sm:text-lg leading-relaxed">
                Trusted Quality
              </p>

            </motion.div>

          </motion.div>

        </div>

      </div>

    </section>
    </>
  );
};

export default AboutSection;