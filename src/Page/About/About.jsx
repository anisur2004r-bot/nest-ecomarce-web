import React from 'react';
import SectionHeader from '../../Componants/Shared/SectionHeader';
import FastCategory from '../Category/FastCategory';
import ProjectComponants from './AboutComponants/ProjectComponants';
import TeamComponants from './AboutComponants/TeamComponants';
import SecondCategory from '../Category/SecondCategory';
import Footer from '../../Componants/Shared/Footer';
import EmailShopSection from '../../Componants/Shared/EmailShopSection';

const About = () => {
    return (
        <div>
            <div data-aos="fade-up">
                {/* Top About Section */}
                <div className='flex flex-col lg:flex-row items-center justify-between container mx-auto px-6 lg:px-24 py-7 gap-8'>
                    <img className='w-full lg:w-1/2 rounded-xl' src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-1.png" alt="" />
                    <div className='flex flex-col gap-6 lg:gap-8 text-center lg:text-left'>
                        <h2 className='text-3xl md:text-4xl lg:text-5xl font-semibold'>Welcome to Nest</h2>
                        <p className='text-gray-600 text-sm md:text-base'>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                        <p className='text-gray-600 text-sm md:text-base'>
                            Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos interpre.Donec vitae sapien ut libero venenatis faucibus.
                        </p>
                        <div className='flex justify-center items-center  gap-4 '>
                            <img className='w-80' src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-2.png" alt="" />
                            <img className='w-80' src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-4.png" alt="" />
                        </div>
                    </div>
                </div>

                {/* What We Provide Section */}
                <SectionHeader name={"What We Provide?"} />
                <FastCategory />

                {/* Performance Section */}
                <div data-aos="fade-up" className='flex flex-col lg:flex-row items-center justify-between container mx-auto px-6 lg:px-20 py-8 gap-10'>
                    <img className='w-full lg:w-1/2' src="https://nest-frontend-v6.vercel.app/assets/imgs/page/about-5.png" alt="" />
                    <div className='flex flex-col gap-5 text-center lg:text-left'>
                        <h3 className='text-2xl md:text-3xl font-bold text-gray-500'>Our performance</h3>
                        <h1 className='text-3xl md:text-5xl font-semibold text-gray-800'>
                            Your Partner for e-commerce grocery solution
                        </h1>
                        <p className='text-gray-500 text-sm md:text-base'>
                            Ed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
                        </p>
                        <p className='text-gray-500 text-sm md:text-base'>
                            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia.
                        </p>
                    </div>
                </div>

                {/* Who We Are Section */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 container mx-auto px-6 lg:px-20 py-8 text-center lg:text-left'>
                    <div className='flex flex-col gap-4'>
                        <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>Who we are</h2>
                        <p className='text-gray-700 text-sm md:text-base'>
                            Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio.
                        </p>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>Our history</h2>
                        <p className='text-gray-700 text-sm md:text-base'>
                            Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio.
                        </p>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>Our mission</h2>
                        <p className='text-gray-700 text-sm md:text-base'>
                            Volutpat diam ut venenatis tellus in metus. Nec dui nunc mattis enim ut tellus eros donec ac odio.
                        </p>
                    </div>
                </div>

                {/* Project Section */}
                <ProjectComponants />

                {/* Team Section */}
                <SectionHeader name={"Our Team"} />
                <TeamComponants />

                {/* Shared Components */}
                <EmailShopSection />
                <SecondCategory />
                <Footer />
            </div>
        </div>
    );
};

export default About;
