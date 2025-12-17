import React, { useState } from 'react'
import logo from '../assets/logo.png'
import { LINKS } from "../constants"
import { FaTimes } from 'react-icons/fa'
import { FaBars } from 'react-icons/fa6'
import { motion } from "framer-motion"

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.3,
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.1,
        }
    }
}

const Navbar = () => {

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const handleScroll = (event, targetId) => {
        event.preventDefault()
        const targetElement = document.getElementById(targetId)
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80
            window.scrollTo({
                top: offsetTop,
                behavior: "smooth"
            })
        }
        setIsMobileMenuOpen(false)
    }

    return (
        <nav className='fixed top-4 z-50 flex w-full flex-col items-center justify-center'>
            <div className="flex items-center justify-between overflow-y-hidden p-4 backdrop-blur-lg lg:m-2 lg:w-[50rem] lg:rounded-full lg:shadow-lg w-full">
                <img src={logo} alt="logo" width={80} height={22} />
                <div className="hidden space-x-6 lg:flex">
                    {
                        LINKS.map((link, index) => (
                            <motion.a
                                whileTap={{
                                    scale: 0.95,         // slightly smaller
                                    y: 2,                // moves down a bit
                                    boxShadow: "0 2px 5px rgba(0,0,0,0.2)" // shadow reduces
                                }}
                                transition={{ type: "spring", stiffness: 500, damping: 25 }}
                                key={index} href={`#${link.targetId}`} className={`text-sm ${index !== 0 ? "border-l-2 border-neutral-300/20 pl-2" : ""} hover:opacity-50`} onClick={(e) => handleScroll(e, link.targetId)}>
                                {link.text}
                            </motion.a>
                        ))
                    }
                </div>
                <div className="lg:hidden">
                    <button onClick={toggleMobileMenu}>
                        {
                            isMobileMenuOpen ? <FaTimes /> : <FaBars />
                        }
                    </button>
                </div>
            </div>

            {
                isMobileMenuOpen && (
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        variants={containerVariants}
                        className={`w-full backdrop-blur-lg lg:hidden `}>
                        {
                            LINKS.map((link, index) => (
                                <motion.a
                                    variants={itemVariants}
                                    whileTap={{
                                        scale: 0.95,         // slightly smaller
                                        y: 2,                // moves down a bit
                                        boxShadow: "0 2px 5px rgba(0,0,0,0.2)" // shadow reduces
                                    }}
                                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                                    key={index} href={`#${link.targetId}`} className="block p-4 uppercase tracking-tighter" onClick={(e) => handleScroll(e, link.targetId)}>
                                    {link.text}
                                </motion.a>
                            ))
                        }
                    </motion.div>
                )
            }
        </nav>
    )
}

export default Navbar
