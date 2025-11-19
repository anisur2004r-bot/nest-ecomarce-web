import React from 'react';
import { CiLocationOn } from 'react-icons/ci';
import { FaSearch } from 'react-icons/fa';

const TopHeader = () => {
    return (
        <div className='border-b border-gray-300'>
            <div className='container mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 py-4 px-3'>

                {/* Logo */}
                <img
                    src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/logo.svg"
                    alt="Logo"
                    className='w-32 lg:w-40'
                />

                {/* Search Bar */}
                <div className='flex items-center justify-between rounded-md border border-[#3BB77E] px-3 py-2 gap-2 w-full lg:w-[600px]'>
                    <div className='flex items-center gap-2 w-full'>
                        <p className='hidden sm:block border-r pr-2 text-sm lg:text-base whitespace-nowrap'>
                            All Categories
                        </p>
                        <input
                            className='outline-none text-sm w-full'
                            type="text"
                            placeholder='Search for items...'
                        />
                    </div>
                    <FaSearch className='text-[#3BB77E] cursor-pointer' />
                </div>

                {/* Location */}
                <div className='flex items-center gap-1 border border-gray-400 px-2 py-2 rounded-md shadow-md'>
                    <CiLocationOn className='text-[#3BB77E] text-xl' />
                    <p className='text-[#3BB77E] text-sm'>Your Location</p>
                </div>

                {/* Icons Section */}
                <div className='flex items-center justify-center gap-3 lg:gap-5'>
                    {[
                        { icon: "icon-compare", label: "Compare", count: 3 },
                        { icon: "icon-heart", label: "Wishlist", count: 6 },
                        { icon: "icon-cart", label: "Cart", count: 2 },
                        { icon: "icon-user", label: "Account", count: null }
                    ].map((item, i) => (
                        <div key={i} className='relative flex items-center gap-1 text-gray-600'>
                            <img
                                src={`https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/${item.icon}.svg`}
                                alt={item.label}
                                className='w-5 h-5'
                            />
                            {item.count && (
                                <span className='absolute -top-2 -right-2 bg-[#3BB77E] text-xs text-white w-4 h-4 flex items-center justify-center rounded-full'>
                                    {item.count}
                                </span>
                            )}
                            <p className='hidden sm:block text-sm'>{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TopHeader;
