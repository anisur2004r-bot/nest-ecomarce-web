import React from "react";

const TeamComponants = () => {
    return (
        <div data-aos="fade-up" className="py-10 px-4 sm:px-8 lg:px-20">
            <div className="container mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                {/* Left Text Section */}
                <div className="flex-1 flex flex-col gap-6 text-center lg:text-left">
                    <h4 className="text-lg sm:text-xl text-[#3BB77E] font-semibold">Our Team</h4>
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-800">
                        Meet Our Expert <br className="hidden sm:block" /> Team
                    </h1>
                    <p className="text-gray-600 leading-relaxed">
                        Proin ullamcorper pretium orci. Donec necscele risque leo.
                        Nam massa dolor imperdiet nec congue id sem. Maecenas malesuada
                        faucibus finibus.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        Proin ullamcorper pretium orci. Donec necscele risque leo.
                        Nam massa dolor imperdiet nec congue id sem. Maecenas malesuada
                        faucibus finibus.
                    </p>
                    <button className="bg-[#3BB77E] hover:bg-[#2e9c67] transition-all duration-300 w-fit mx-auto lg:mx-0 px-6 py-3 rounded-md text-white font-semibold">
                        View All Members
                    </button>
                </div>

                {/* Right Images Section */}
                <div className="flex-1 flex flex-col items-center gap-8">
                    {/* Top Image Row */}
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <img
                            className="rounded-xl w-full sm:w-1/2 lg:w-60 xl:w-72 object-cover shadow-md"
                            src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-6.png"
                            alt="Team Member 1"
                        />
                        <img
                            className="rounded-xl w-full sm:w-1/2 lg:w-60 xl:w-72 object-cover shadow-md"
                            src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-8.png"
                            alt="Team Member 2"
                        />
                    </div>

                    {/* Member Cards */}
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        {/* Card 1 */}
                        <div className="bg-white shadow-md hover:shadow-lg transition-all duration-300 rounded-md w-full sm:w-72 p-4 border border-gray-200 flex flex-col items-center">
                            <h2 className="text-xl sm:text-2xl font-semibold">H. Merinda</h2>
                            <p className="text-gray-600 text-sm sm:text-base">CEO & Co-Founder</p>
                            <div className="flex gap-3 mt-2">
                                <img className="w-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-facebook-brand.svg" alt="fb" />
                                <img className="w-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-twitter-brand.svg" alt="tw" />
                                <img className="w-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-instagram-brand.svg" alt="ig" />
                                <img className="w-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-youtube-brand.svg" alt="yt" />
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white shadow-md hover:shadow-lg transition-all duration-300 rounded-md w-full sm:w-72 p-4 border border-gray-200 flex flex-col items-center">
                            <h2 className="text-xl sm:text-2xl font-semibold">Dilan Specter</h2>
                            <p className="text-gray-600 text-sm sm:text-base">Head Engineer</p>
                            <div className="flex gap-3 mt-2">
                                <img className="w-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-facebook-brand.svg" alt="fb" />
                                <img className="w-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-twitter-brand.svg" alt="tw" />
                                <img className="w-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-instagram-brand.svg" alt="ig" />
                                <img className="w-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-youtube-brand.svg" alt="yt" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeamComponants;
