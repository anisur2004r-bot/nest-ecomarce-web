import React, { useState } from 'react';
import { Link } from 'react-router';
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai';

const Navber = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className='border-b border-gray-300 sticky top-0 shadow-md bg-white z-50'>
            <div className='container mx-auto flex items-center justify-between py-3 px-4'>

                {/* Browse Category Button */}
                <div className='hidden lg:flex items-center gap-2 bg-[#3BB77E] px-4 py-3 rounded-md text-white'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-grid"><rect width="7" height="7" x="3" y="3" rx="1" /><rect width="7" height="7" x="14" y="3" rx="1" /><rect width="7" height="7" x="14" y="14" rx="1" /><rect width="7" height="7" x="3" y="14" rx="1" /></svg>
                    <p className='font-bold'>Browse All Categories</p>
                </div>

                {/* Mobile Menu Button */}
                <div className='lg:hidden'>
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <AiOutlineClose size={24} /> : <AiOutlineMenu size={24} />}
                    </button>
                </div>

                {/* Menu Links */}
                <div className={`absolute lg:static left-0 top-[65px] w-full lg:w-auto bg-white lg:bg-transparent transition-all duration-300 ease-in-out ${menuOpen ? 'opacity-100 visible' : 'opacity-0 invisible lg:opacity-100 lg:visible'}`}>
                    <div className='flex flex-col lg:flex-row gap-4 lg:gap-8 font-semibold text-center lg:text-left py-4 lg:py-0'>
                        <div className='flex justify-center lg:justify-start items-center gap-1'>
                            <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-hot.svg" alt="" />
                            <p>Deals</p>
                        </div>
                        <Link to="/">Home</Link>
                        <Link to="/about">About</Link>
                        <Link to="/shop">Shop</Link>
                        <Link to="/contact">Contact</Link>
                    </div>
                </div>

                {/* Contact Info */}
                <div className='hidden lg:flex items-center gap-2'>
                    <img src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-headphone.svg" alt="" className='w-6 h-6' />
                    <div>
                        <h2 className='text-[#3BB77E] text-lg font-bold'>01914106079</h2>
                        <p className='text-sm'>24/7 Support Center</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navber;
