import React from 'react';

const EmailShopSection = () => {
    return (
        <div className="container mx-auto mt-10 px-4">
            <div
                data-aos="zoom-in"
                className='flex flex-col items-center justify-center text-center lg:text-left lg:items-start gap-6 lg:gap-10 rounded-xl bg-cover bg-center h-[60vh] lg:h-[70vh] px-4 sm:px-8 md:px-16 lg:px-20 bg-[url("https://nest-frontend-v6.vercel.app/assets/imgs/slider/slider-2.png")]'
            >
                {/* Heading */}
                <h1 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight'>
                    Fresh Vegetables <br className='hidden sm:block' /> Big Discount
                </h1>

                {/* Subtitle */}
                <p className='text-base sm:text-lg md:text-xl font-semibold text-gray-600'>
                    Save up to 50% off on your first order
                </p>

                {/* Email Subscribe Box */}
                <div className='flex flex-col sm:flex-row items-center gap-3 sm:gap-5 border border-gray-200 shadow-md rounded-full bg-white w-full max-w-lg sm:max-w-2xl px-4 sm:px-6 py-2 sm:py-3'>
                    {/* Email Icon */}
                    <img
                        src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-email-2.svg"
                        alt=""
                        className='w-6 sm:w-7 md:w-8'
                    />

                    {/* Input Field */}
                    <input
                        className='flex-1 outline-none text-sm sm:text-base px-2 w-full'
                        type="email"
                        placeholder='Your Email Address...'
                    />

                    {/* Button */}
                    <button className='bg-[#3BB77E] text-white font-bold text-sm sm:text-base rounded-full px-6 sm:px-10 py-2 sm:py-3 hover:bg-[#35a16f] transition'>
                        Subscribe
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EmailShopSection;
