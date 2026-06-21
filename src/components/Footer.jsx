import React from "react";

function Footer() {
  return (
    <footer className="border-t border-[#114e4e] py-6 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">

        <p className="text-gray-400 text-sm text-center sm:text-left">
          © 2026 Fahad Kamal. All Rights Reserved.
        </p>

        <div className="flex items-center gap-5 text-sm text-gray-400">
          <a href="#aboutSection" className="hover:text-[#E5C83A] transition">
            About
          </a>

          <a href="#servicesSection" className="hover:text-[#E5C83A] transition">
            Services
          </a>

          <a href="#contactSection" className="hover:text-[#E5C83A] transition">
            Contact
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;