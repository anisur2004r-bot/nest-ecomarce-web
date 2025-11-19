import React from 'react';

const Blog = () => {
    return (
        <div className='flex flex-col items-center justify-center min-h-[80vh] px-4 text-center bg-gray-50'>
            {/* Top Title */}
            <p className='text-[#3BB77E] text-xl md:text-2xl font-semibold mb-4'>
                This is Blog
            </p>

            {/* Not Found Section */}
            <div className='flex flex-col gap-4 items-center justify-center'>
                <h2 className='text-lg md:text-xl font-semibold text-gray-500'>
                    Sorry 😔
                </h2>
                <h1 className='text-2xl md:text-4xl font-bold text-gray-700 animate-bounce'>
                    Page Not Found
                </h1>
                <p className='text-gray-500 text-sm md:text-base max-w-md'>
                    Looks like this page is under construction. Please check back later!
                </p>

                <button className='mt-4 px-6 py-3 bg-[#3BB77E] text-white rounded-md font-medium hover:bg-[#2f9d6a] transition-all duration-300'>
                    Go Back Home
                </button>
            </div>
        </div>
    );
};

export default Blog;
