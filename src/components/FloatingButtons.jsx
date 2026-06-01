import React from "react";

import {
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 flex flex-col gap-3 sm:gap-4 z-50">

      {/* WHATSAPP */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="bg-[#25D366] hover:scale-110 transition duration-300 text-white p-3 sm:p-4 rounded-full shadow-2xl text-xl sm:text-2xl"
      >
        <FaWhatsapp />
      </a>

      {/* CALL */}
      <a
        href="tel:+919999999999"
        className="bg-[#D4A373] hover:scale-110 transition duration-300 text-black p-3 sm:p-4 rounded-full shadow-2xl text-lg sm:text-xl"
      >
        <FaPhoneAlt />
      </a>

    </div>
  );
};

export default FloatingButtons;