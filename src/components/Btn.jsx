import React from "react";

function Btn({
  name,
  type = "button",
  loading = false,
  disabled = false,
  onClick,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className="bg-yellow-300 text-black
                  px-5 py-2.5
                  sm:px-6 sm:py-3
                  md:px-6 md:py-3
                  text-xs sm:text-sm md:text-base
                  font-semibold border border-black rounded-md
                  shadow-[3px_3px_0px_#fff]
                  hover:text-white transition-all duration-300 cursor-pointer
                  disabled:opacity-50"
    >
      {loading ? "Sending..." : name}
    </button>
  );
}

export default Btn;