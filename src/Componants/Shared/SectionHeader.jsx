import React from 'react';

const SectionHeader = ({ name }) => {
    return (
        <div className="w-full flex flex-col items-center justify-center py-6 sm:py-8 md:py-10 text-center">
            <div
                data-aos="fade-up"
                className="flex flex-col items-center justify-center gap-2 sm:gap-3"
            >
                {/* Title */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-800">
                    {name}
                </h1>

                {/* Decorative wave line */}
                <img
                    src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/wave.png"
                    alt="Section Divider"
                    className="w-24 sm:w-28 md:w-32 lg:w-36"
                />
            </div>
        </div>
    );
};

export default SectionHeader;
