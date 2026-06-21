import React from 'react'
import Loader from "./Loader";
import TypeWriter from './Typewriter';
import Counter from './Counter';
import Btn from './Btn';

function Hero() {

    return (
        <section   className="py-40 sm:py-14 md:py-28 px-4 scroll-mt-24" id='heroSection'>
            <div className="relative max-w-6xl mx-auto flex flex-col gap-10 md:gap-16">

                <Loader top="35%" left="5%" />
                <Loader top="55%" right="10%" />

                <div className="text-center text-white">
                    <div className='flex justify-center gap-2'>

                            <p className="text-xs sm:text-sm md:text-base text-gray-300 mb-3">
                                Hi! 👋 My name is
                            </p>

                            <TypeWriter />
                    </div>

                    <h1 className="font-bold leading-tight mb-6
                    text-4xl
                    sm:text-4xl
                    md:text-5xl
                    lg:text-6xl
                    xl:text-7xl">


                        <span className="text-yellow-300">
                            Software
                        </span>{" "}
                        Developer and{" "}
                        <h1>
                            <span className="text-yellow-300">
                                Problem
                            </span>{" "}
                            Solver

                        </h1>
                    </h1>

                   <Btn name=" Hire Me →"/>

                </div>

                <div className="flex justify-center">
                    <div className="bg-yellow-300 w-full max-w-4xl rounded-full px-3 py-4 sm:px-6 sm:py-5  md:px-6 md:py-5 flex sm:flex-row items-center justify-between gap-4 sm:gap-6 ">

                        <div className="text-center flex-1">
                            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl">
                                 <Counter end={8} suffix="+" />
                            </h2>
                            <p className="text-xs sm:text-sm lg:text-base">
                                Years Of Experience
                            </p>
                        </div>

                        <div className="text-center flex-1">
                            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl">
                                <Counter end={40} suffix="+" />
                            </h2>
                            <p className="text-xs sm:text-sm lg:text-base">
                                Complete Projects
                            </p>
                        </div>

                        <div className="text-center flex-1">
                            <h2 className="font-bold text-2xl sm:text-3xl lg:text-4xl">
                                 <Counter end={90} suffix="%+" />
                            </h2>
                            <p className="text-xs sm:text-sm lg:text-base">
                                Client Satisfaction
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    )
}

export default Hero