import React, { useState } from 'react'
import Logo from '../assets/logo.png'
import { FiMenu, FiX } from "react-icons/fi";

function Header() {
    const [open, setOpen] = useState(false)

    return (
        <>
            <header className='sticky top-0 left-0 z-50 bg-[#082729] px-8'>
                <div className='flex max-w-6xl mx-auto justify-between items-center py-3 text-white'>
                    
                    <div>
                        <img src={Logo} alt="" className='h-14' />
                    </div>

                    <nav className='hidden md:flex gap-8 text-white'>
                      <a href="#heroSection"    className='relative text-[15px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-1/2'>home</a>
                      <a href="#aboutSection"   className='relative text-[15px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-1/2'>About</a>
                      <a href="#resumeSection"  className='relative text-[15px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-1/2'>Resume</a>
                      <a href="#serviceSection" className='relative text-[15px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-1/2'>Services</a>
                      <a href="#skillSection"   className='relative text-[15px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-1/2'>Skill</a>
                      <a href="#contactSection" className='relative text-[15px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-1/2'>Contact</a>
                    </nav>

                    <div className='md:hidden z-50'>
                        {
                            open ? (
                                <FiX
                                    onClick={() => setOpen(false)}
                                    className='text-3xl cursor-pointer'
                                />
                            ) : (
                                <FiMenu
                                    onClick={() => setOpen(true)}
                                    className='text-3xl cursor-pointer'
                                />
                            )
                        }
                    </div>
                </div>

                <nav
                    className={`fixed top-0 right-0 h-screen w-full bg-[#082729] text-white py-24 px-12 flex flex-col gap-6 transition-all duration-500 md:hidden ${
                        open ? "translate-x-0" : "translate-x-full"
                    }`}
                >
                    <a href="#heroSection"    onClick={() => setOpen(false)} className='relative text-[14px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-5'>Home</a>
                    <a href="#aboutSection"   onClick={() => setOpen(false)} className='relative text-[14px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-5'>About</a>
                    <a href="#resumeSection"  onClick={() => setOpen(false)} className='relative text-[14px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-5'>Resume</a>
                    <a href="#serviceSection" onClick={() => setOpen(false)} className='relative text-[14px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-5'>Services</a>
                    <a href="#skillSection"   onClick={() => setOpen(false)} className='relative text-[14px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-5'>Skill</a>
                    <a href="#contactSection" onClick={() => setOpen(false)} className='relative text-[14px] tracking-wide hover:text-yellow-300 after:content-[""] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-5'>Contact</a>
                </nav>
            </header>
        </>
    )
}

export default Header
