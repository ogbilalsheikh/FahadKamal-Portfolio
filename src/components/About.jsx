import React from 'react'
import { IoArrowForward } from "react-icons/io5";
import Pic from '../assets/profilepic.jpeg'
import Loader from "./Loader";

function About() {
    return (
        <>
            <section   className="py-16 sm:py-28 px-4 scroll-mt-32" id='aboutSection'>
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-8">
                        <p className="text-gray-300 text-sm tracking-wider">
                            About Me
                        </p>
                    </div>

                    <div className="text-white text-center lg:text-left">

                        <h2 className="text-center text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight mb-5">
                            A passionate{" "}
                            <span className="text-[#E5C83A]">
                                Software Developer
                            </span>{" "}
                            crafting modern and engaging web experiences.
                        </h2>

                        <p className="text-center text-gray-300 text-sm sm:text-base leading-7 mb-8  mx-auto lg:mx-0">
                            Hello! I'm Fahad Kamal, a self-taught Software Developer
                            passionate about building modern, responsive, and
                            user-friendly web applications.
                        </p>

                        <div className="grid grid-cols-2 gap-4 text-sm sm:text-base max-w-2xl mx-auto justify-items-center">

                            <div className='flex gap-2 flex-col'>
                                <p className="flex items-center gap-2">
                                    <IoArrowForward className="text-[#E5C83A] -rotate-45" />
                                    Back-end Developer
                                </p>

                                <p className="flex items-center gap-2">
                                    <IoArrowForward className="text-[#E5C83A] -rotate-45" />
                                    Web Performance
                                </p>

                                <p className="flex items-center gap-2">
                                    <IoArrowForward className="text-[#E5C83A] -rotate-45" />
                                    Problem Solving
                                </p>
                            </div>
                            <div className='flex gap-2 flex-col'>

                                <p className="flex items-center gap-2">
                                    <IoArrowForward className="text-[#E5C83A] -rotate-45" />
                                    API Integration
                                </p>

                                <p className="flex items-center gap-2">
                                    <IoArrowForward className="text-[#E5C83A] -rotate-45" />
                                    Web Design
                                </p>

                                <p className="flex items-center gap-2">
                                    <IoArrowForward className="text-[#E5C83A] -rotate-45" />
                                    UI Implementation
                                </p>
                            </div>

                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default About