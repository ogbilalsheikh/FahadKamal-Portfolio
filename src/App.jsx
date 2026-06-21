import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Resume from './components/Resume'
import Services from './components/Services'
import Skill from './components/Skill'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
    return (
    <>
    <main className='bg-[#082729] scroll-smooth'>
        <Header />
        <Hero />
        <About />
        <Resume />
        <Services />
        <Skill />
        <Contact />
        <Footer />

    </main>
    </>
    )
}

export default App
