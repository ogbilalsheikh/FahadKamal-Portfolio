import React from "react";
import {
  FaCode,
  FaReact,
  FaJs,
  FaMobileAlt,
  FaPlug,
  FaServer,
  FaDatabase,
  FaLightbulb,
} from "react-icons/fa";

function Skills() {
  return (
    <section className="py-14 sm:py-16 lg:py-20 px-4 sm:px-6" id="skillSection">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10 sm:mb-14">
          <p className="text-gray-400 text-xs sm:text-sm mb-2 sm:mb-3">
            Pro Skills
          </p>

          <h2 className="text-white text-2xl sm:text-3xl lg:text-[40px] font-semibold leading-tight">
            Let's Explore Popular{" "}
            <span className="text-[#E5C83A]">
              Skills &
              <br />
              Experience
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">

          <div className="border border-[#174646] rounded-2xl p-4 sm:p-6 hover:border-[#E5C83A] transition-all duration-300">
            <div className="flex justify-center mb-3 sm:mb-4">
              <FaCode className="text-[30px] sm:text-[42px] text-orange-400" />
            </div>

           <h3 className="text-white text-center text-sm sm:text-[18px] mb-3 sm:mb-4 h-12 sm:h-14 flex items-center justify-center">
              Front-End Development
            </h3>

            <div className="bg-[#E5C83A] rounded-xl py-1.5 sm:py-2 text-center text-sm sm:text-base font-medium text-black">
              99%
            </div>
          </div>

          <div className="border border-[#174646] rounded-2xl p-4 sm:p-6 hover:border-[#E5C83A] transition-all duration-300">
            <div className="flex justify-center mb-3 sm:mb-4">
<FaReact className="text-[30px] sm:text-[42px] text-cyan-400" />
            </div>

           <h3 className="text-white text-center text-sm sm:text-[18px] mb-3 sm:mb-4 h-12 sm:h-14 flex items-center justify-center">
              React JS
            </h3>

            <div className="bg-[#E5C83A] rounded-xl py-1.5 sm:py-2 text-center text-sm sm:text-base font-medium text-black">
              93%
            </div>
          </div>

          <div className="border border-[#174646] rounded-2xl p-4 sm:p-6 hover:border-[#E5C83A] transition-all duration-300">
            <div className="flex justify-center mb-3 sm:mb-4">
      <FaJs className="text-[30px] sm:text-[42px] text-yellow-400" />
            </div>

            <h3 className="text-white text-center text-sm sm:text-[18px] mb-3 sm:mb-4 h-12 sm:h-14 flex items-center justify-center">
              Javascript
            </h3>

            <div className="bg-[#E5C83A] rounded-xl py-1.5 sm:py-2 text-center text-sm sm:text-base font-medium text-black">
              53%
            </div>
          </div>

          <div className="border border-[#174646] rounded-2xl p-4 sm:p-6 hover:border-[#E5C83A] transition-all duration-300">
            <div className="flex justify-center mb-3 sm:mb-4">
              <FaMobileAlt className="text-[30px] sm:text-[42px] text-blue-500" />
            </div>

           <h3 className="text-white text-center text-sm sm:text-[18px] mb-3 sm:mb-4 h-12 sm:h-14 flex items-center justify-center">
              Responsive Design
            </h3>

            <div className="bg-[#E5C83A] rounded-xl py-1.5 sm:py-2 text-center text-sm sm:text-base font-medium text-black">
              74%
            </div>
          </div>

          <div className="border border-[#174646] rounded-2xl p-4 sm:p-6 hover:border-[#E5C83A] transition-all duration-300">
            <div className="flex justify-center mb-3 sm:mb-4">
              <FaPlug className="text-[30px] sm:text-[42px] text-green-500" />
            </div>

           <h3 className="text-white text-center text-sm sm:text-[18px] mb-3 sm:mb-4 h-12 sm:h-14 flex items-center justify-center">
              API Integration
            </h3>

            <div className="bg-[#E5C83A] rounded-xl py-1.5 sm:py-2 text-center text-sm sm:text-base font-medium text-black">
              95%
            </div>
          </div>

          <div className="border border-[#174646] rounded-2xl p-4 sm:p-6 hover:border-[#E5C83A] transition-all duration-300">
            <div className="flex justify-center mb-3 sm:mb-4">
              <FaServer className="text-[30px] sm:text-[42px] text-purple-500" />
            </div>

           <h3 className="text-white text-center text-sm sm:text-[18px] mb-3 sm:mb-4 h-12 sm:h-14 flex items-center justify-center">
              Backend Development
            </h3>

            <div className="bg-[#E5C83A] rounded-xl py-1.5 sm:py-2 text-center text-sm sm:text-base font-medium text-black">
              96%
            </div>
          </div>

          <div className="border border-[#174646] rounded-2xl p-4 sm:p-6 hover:border-[#E5C83A] transition-all duration-300">
            <div className="flex justify-center mb-3 sm:mb-4">
              <FaDatabase className="text-[30px] sm:text-[42px] text-orange-500" />
            </div>

           <h3 className="text-white text-center text-sm sm:text-[18px] mb-3 sm:mb-4 h-12 sm:h-14 flex items-center justify-center">
              Database Management
            </h3>

            <div className="bg-[#E5C83A] rounded-xl py-1.5 sm:py-2 text-center text-sm sm:text-base font-medium text-black">
              52%
            </div>
          </div>

          <div className="border border-[#174646] rounded-2xl p-4 sm:p-6 hover:border-[#E5C83A] transition-all duration-300">
            <div className="flex justify-center mb-3 sm:mb-4">
              <FaLightbulb className="text-[30px] sm:text-[42px] text-yellow-300" />
            </div>

           <h3 className="text-white text-center text-sm sm:text-[18px] mb-3 sm:mb-4 h-12 sm:h-14 flex items-center justify-center">
              Problem Solving
            </h3>

            <div className="bg-[#E5C83A] rounded-xl py-1.5 sm:py-2 text-center text-sm sm:text-base font-medium text-black">
              84%
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;