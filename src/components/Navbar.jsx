import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
FaPhoneAlt,
FaBars,
FaTimes,
} from "react-icons/fa";

const Navbar = () => {
const [scrolled, setScrolled] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);

const navigate = useNavigate();
const location = useLocation();

useEffect(() => {
const handleScroll = () => {
setScrolled(window.scrollY > 50);
};


window.addEventListener("scroll", handleScroll);

return () =>
  window.removeEventListener("scroll", handleScroll);


}, []);

const handleProductsClick = () => {
setMenuOpen(false);


if (location.pathname === "/") {
  document
    .getElementById("products")
    ?.scrollIntoView({
      behavior: "smooth",
    });
} else {
  navigate("/", {
    state: {
      scrollTo: "products",
    },
  });
}


};

return (
<nav
className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/30 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
> <div className="flex items-center justify-between px-6 md:px-10 py-4">


    {/* LOGO */}
    <Link
      to="/"
      className="flex items-center gap-3"
    >
      <img
        src="/logo.png"
        alt="Concrete Mixer Logo"
        className="w-12 h-12 md:w-14 md:h-14 object-contain"
      />

      <div>
        <h1 className="text-lg md:text-2xl font-semibold tracking-wide text-[#F5F5F5]">
          Concrete Mixer
        </h1>

        <p className="text-xs md:text-sm text-zinc-400">
          Construction Machines
        </p>
      </div>
    </Link>

    {/* DESKTOP NAV */}
    <div className="hidden md:flex gap-10 text-white text-lg font-medium">

      <Link
        to="/"
        className="hover:text-[#D4A373] transition duration-300"
      >
        Home
      </Link>

      <button
        onClick={handleProductsClick}
        className="hover:text-[#D4A373] transition duration-300"
      >
        Products
      </button>

      <Link
        to="/about"
        className="hover:text-[#D4A373] transition duration-300"
      >
        About
      </Link>

      <Link
        to="/contact"
        className="hover:text-[#D4A373] transition duration-300"
      >
        Contact
      </Link>

    </div>

    {/* DESKTOP CALL BUTTON */}
    <a
      href="tel:+916283424183"
      className="hidden md:flex bg-[#D4A373] hover:opacity-90 text-black px-6 py-3 rounded-full items-center gap-2 transition duration-300 font-medium"
    >
      <FaPhoneAlt />
      Call Now
    </a>

    {/* MOBILE MENU BUTTON */}
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      className="md:hidden text-white text-2xl"
    >
      {menuOpen ? <FaTimes /> : <FaBars />}
    </button>

  </div>

  {/* MOBILE MENU */}
  <div
    className={`md:hidden overflow-hidden transition-all duration-500 ${
      menuOpen
        ? "max-h-[400px] opacity-100"
        : "max-h-0 opacity-0"
    }`}
  >
    <div className="mx-4 mb-4 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-6 text-white">

      <Link
        to="/"
        onClick={() => setMenuOpen(false)}
        className="hover:text-[#D4A373] transition duration-300"
      >
        Home
      </Link>

      <button
        onClick={handleProductsClick}
        className="text-left hover:text-[#D4A373] transition duration-300"
      >
        Products
      </button>

      <Link
        to="/about"
        onClick={() => setMenuOpen(false)}
        className="hover:text-[#D4A373] transition duration-300"
      >
        About
      </Link>

      <Link
        to="/contact"
        onClick={() => setMenuOpen(false)}
        className="hover:text-[#D4A373] transition duration-300"
      >
        Contact
      </Link>

      <a
        href="tel:+916283424183"
        className="bg-[#D4A373] hover:opacity-90 text-black px-5 py-3 rounded-full flex items-center justify-center gap-2 transition duration-300 font-medium"
      >
        <FaPhoneAlt />
        Call Now
      </a>

    </div>
  </div>

</nav>


);
};

export default Navbar;
