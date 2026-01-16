import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import img1 from '../assets/img1.jpeg'
import { IoIosNotificationsOutline } from 'react-icons/io'
import { CiSearch } from 'react-icons/ci'
import { HiMenu, HiX } from 'react-icons/hi'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [activeLink, setActiveLink] = useState('home')

    const navLinks = [
        { id: 'home', label: 'Home', path: '/' },
        { id: 'event', label: 'Event', path: '/event' },
        { id: 'sermons', label: 'Sermons', path: '/sermons' },
        { id: 'ministries', label: 'Ministries', path: '/ministries' }
    ]

    const handleLinkClick = (id) => {
        setActiveLink(id)
        setIsMenuOpen(false)
    }

    return (
        <React.Fragment>
            <header className='flex justify-between items-center px-5 py-3 md:px-8 lg:px-12 relative bg-gray-300'>
                <div className='flex items-center gap-3 md:gap-4'>
                    <img src={img1} alt="Ibadan North Diocese logo" className='w-12 h-16 md:w-14 md:h-20 object-cover' />
                    <div className='text-sm md:text-base'>
                        <p className='uppercase font-semibold leading-tight'>
                            Ibadan North <br /> Diocese
                        </p>
                        <p className='capitalize'>News Forum</p>
                    </div>
                </div>

                <nav className='hidden md:flex gap-6 lg:gap-8'>
                    {navLinks.map((link) => {
                        const isActive = activeLink === link.id
                        return (
                            <Link
                                key={link.id}
                                to={link.path}
                                onClick={() => handleLinkClick(link.id)}
                                className='capitalize hover:text-blue-600 transition-colors pb-1 relative'
                            >
                                {link.label}
                                {isActive && (
                                    <span className='absolute bottom-0 left-0 right-0 h-0.5 bg-red-600'></span>
                                )}
                            </Link>
                        )
                    })}
                </nav>

                <div className='flex items-center gap-4 md:gap-6'>
                    <button aria-label="Search" className='hover:text-blue-600 transition-colors'>
                        <CiSearch size={28} className='md:w-7 md:h-7' />
                    </button>
                    <button aria-label="Notifications" className='hover:text-blue-600 transition-colors'>
                        <IoIosNotificationsOutline size={28} className='md:w-7 md:h-7' />
                    </button>
                    
                    <button 
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className='md:hidden'
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
                    </button>
                </div>
            </header>

            {isMenuOpen && (
                <div className='fixed inset-0 z-50 md:hidden'>
                    <div 
                        onClick={() => setIsMenuOpen(false)}
                        className='absolute inset-0 bg-black bg-opacity-50'
                    />
                    
                    <nav className='absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl transform transition-transform duration-300'>
                        <div className='flex justify-center pt-3 pb-2'>
                            <div className='w-12 h-1 bg-gray-300 rounded-full'></div>
                        </div>
                        
                        <div className='flex flex-col gap-1 px-6 pb-8 pt-4'>
                            {navLinks.map((link) => {
                                const isActive = activeLink === link.id
                                return (
                                    <Link
                                        key={link.id}
                                        to={link.path}
                                        onClick={() => handleLinkClick(link.id)}
                                        className='capitalize py-4 px-4 rounded-lg transition-all relative'
                                    >
                                        {link.label}
                                        {isActive && (
                                            <span className='absolute bottom-2 left-4 right-4 h-0.5 bg-red-600'></span>
                                        )}
                                    </Link>
                                )
                            })}
                        </div>
                    </nav>
                </div>
            )}
        </React.Fragment>
    )
}

export default Header
