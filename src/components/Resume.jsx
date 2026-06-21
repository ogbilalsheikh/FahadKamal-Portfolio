import React from "react";
import Loader from "./Loader";
import { IoArrowForward } from "react-icons/io5";

function Resume() {
  return (
    <section   className="py-20 px-6 max-sm:py-12 max-sm:px-4 scroll-mt-24" id="resumeSection">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-14 max-sm:mb-10">
          <p className="text-sm text-gray-300 mb-3 max-sm:text-xs max-sm:mb-2">
            My Resume
          </p>

          <h2 className="text-white text-[40px] font-semibold leading-snug max-sm:text-2xl">
            Showcase Your{" "}
            <span className="text-[#E5C83A]">Expertise</span>{" "}
            Amplify Your Impact
          </h2>
        </div>
        <Loader top="200%" left="4px" />

        <div className="bg-[#E5C83A] rounded-2xl p-8 max-sm:p-4">

          <div className="grid md:grid-cols-2 gap-y-10 gap-x-14 max-sm:grid-cols-1 max-sm:gap-y-6">

            <div className="flex gap-4 group cursor-pointer max-sm:gap-3">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black max-sm:w-7 max-sm:h-7">
                <IoArrowForward className="w-5 h-4 -rotate-45 max-sm:w-4 max-sm:h-4" />
              </div>

              <div>
                <p className="text-[12px] mb-1 max-sm:text-[10px]">
                  Aug 2022 - Present
                </p>
                <h3 className="text-[18px] font-semibold mb-1 max-sm:text-[14px]">
                  Software Developer
                </h3>
                <p className="text-[13px] max-sm:text-[11px]">
                  Codebase Technologies, Karachi
                </p>
              </div>
            </div>

            <div className="flex gap-4 group cursor-pointer max-sm:gap-3">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black max-sm:w-7 max-sm:h-7">
                <IoArrowForward className="w-5 h-4 -rotate-45 max-sm:w-4 max-sm:h-4" />
              </div>

              <div>
                <p className="text-[12px] mb-1 max-sm:text-[10px]">
                  Jun 2021 - Aug 2022
                </p>
                <h3 className="text-[18px] font-semibold mb-1 max-sm:text-[14px]">
                  Penetration Tester
                </h3>
                <p className="text-[13px] max-sm:text-[11px]">
                  DUNICOT, Karachi
                </p>
              </div>
            </div>

            <div className="flex gap-4 group cursor-pointer max-sm:gap-3">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black max-sm:w-7 max-sm:h-7">
                <IoArrowForward className="w-5 h-4 -rotate-45 max-sm:w-4 max-sm:h-4" />
              </div>

              <div>
                <p className="text-[12px] mb-1 max-sm:text-[10px]">
                  Jun 2021 - Aug 2022
                </p>
                <h3 className="text-[18px] font-semibold mb-1 max-sm:text-[14px]">
                  Penetration Tester
                </h3>
                <p className="text-[13px] max-sm:text-[11px]">
                  DUNICOT, Karachi
                </p>
              </div>
            </div>

            <div className="flex gap-4 group cursor-pointer max-sm:gap-3">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black max-sm:w-7 max-sm:h-7">
                <IoArrowForward className="w-5 h-4 -rotate-45 max-sm:w-4 max-sm:h-4" />
              </div>

              <div>
                <p className="text-[12px] mb-1 max-sm:text-[10px]">
                  2021
                </p>
                <h3 className="text-[18px] font-semibold mb-1 max-sm:text-[14px]">
                  ACCP Diploma in Software Engineering
                </h3>
                <p className="text-[13px] max-sm:text-[11px]">
                  APTECH
                </p>
              </div>
            </div>

            <div className="flex gap-4 group cursor-pointer max-sm:gap-3">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black max-sm:w-7 max-sm:h-7">
                <IoArrowForward className="w-5 h-4 -rotate-45 max-sm:w-4 max-sm:h-4" />
              </div>

              <div>
                <p className="text-[12px] mb-1 max-sm:text-[10px]">
                  Technical Skills
                </p>
                <h3 className="text-[18px] font-semibold mb-1 max-sm:text-[14px]">
                  ASP.NET Core MVC & Web APIs
                </h3>
                <p className="text-[13px] max-sm:text-[11px]">
                  Backend Development
                </p>
              </div>
            </div>

            <div className="flex gap-4 group cursor-pointer max-sm:gap-3">
              <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black max-sm:w-7 max-sm:h-7">
                <IoArrowForward className="w-5 h-4 -rotate-45 max-sm:w-4 max-sm:h-4" />
              </div>

              <div>
                <p className="text-[12px] mb-1 max-sm:text-[10px]">
                  Additional Skills
                </p>
                <h3 className="text-[18px] font-semibold mb-1 max-sm:text-[14px]">
                  AngularJS, SQL Server & Photoshop
                </h3>
                <p className="text-[13px] max-sm:text-[11px]">
                  Frontend & Database Management
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;