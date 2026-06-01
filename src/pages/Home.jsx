import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

import HeroSlider from "../components/HeroSlider";
import FeaturedProducts from "../components/FeaturedProducts";

const Home = () => {
const location = useLocation();

useEffect(() => {
  if (location.state?.scrollTo === "products") {
    setTimeout(() => {
      const section = document.getElementById("products");

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
        });
      }
    }, 300);
  }
}, [location.state]);

return (
<> <Helmet>


    <title>
      Concrete Mixer Machine Manufacturer in India | Construction Machinery
    </title>

    <meta
      name="description"
      content="Leading manufacturer and supplier of concrete mixer machines, mini cranes, lift machines and construction machinery in India. Premium quality industrial equipment with nationwide delivery."
    />

    <meta
      name="keywords"
      content="concrete mixer machine, concrete mixer manufacturer, construction machinery manufacturer, mini crane supplier, lift machine supplier, construction equipment india"
    />

    <meta
      name="robots"
      content="index, follow"
    />

    {/* Open Graph */}
    <meta
      property="og:title"
      content="Concrete Mixer Machine Manufacturer in India"
    />

    <meta
      property="og:description"
      content="Premium construction machinery engineered for performance and durability."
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
      content="Concrete Mixer Machine Manufacturer in India"
    />

    <meta
      name="twitter:description"
      content="Premium construction machinery engineered for performance and durability."
    />

    {/* Canonical */}
   <link
  rel="canonical"
  href="https://concretemixer.shop/"
/>

  </Helmet>

  <main>

    <HeroSlider />

    <FeaturedProducts />

  </main>

</>


);
};

export default Home;
