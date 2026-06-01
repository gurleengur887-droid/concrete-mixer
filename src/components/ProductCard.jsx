import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="group bg-[#181818] rounded-3xl overflow-hidden border border-white/5 hover:border-[#D4A373]/40 transition duration-500 hover:-translate-y-2">

      {/* IMAGE */}
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-[280px] object-cover group-hover:scale-105 transition duration-700"
        />
      </div>

      {/* CONTENT */}
      <div className="p-6">

        <h2 className="text-2xl font-semibold text-[#F5F5F5]">
          {product.name}
        </h2>

        <p className="mt-3 text-zinc-400">
          {product.subtitle}
        </p>

        {/* BUTTONS */}
        <div className="mt-6 flex gap-4">

          <button className="bg-[#D4A373] text-black px-5 py-3 rounded-xl font-medium hover:opacity-90 transition duration-300">
            View
          </button>

          <button className="bg-white/10 border border-white/10 text-white px-5 py-3 rounded-xl hover:bg-white hover:text-black transition duration-300">
            Quote
          </button>

        </div>

      </div>
    </div>
  );
};

export default ProductCard;