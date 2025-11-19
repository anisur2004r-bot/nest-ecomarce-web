import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const FeaturedCategory = ({ featuredCategorys, headerId }) => {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);

    const filterFeaturedCategory = headerId
        ? featuredCategorys.filter(item => item.Category_id === headerId)
        : featuredCategorys;

    return (
        <div className="py-10">
            {/* Featured Categories Scroll */}
            <div data-aos="fade-up" className="container mx-auto overflow-x-auto">
                <div className="flex gap-4 min-w-max">
                    {filterFeaturedCategory.concat(filterFeaturedCategory).map((featuredCategory, index) => (
                        <div
                            key={index}
                            className="min-w-[150px] border border-gray-100 bg-[#ECFFEC] shadow-md px-4 py-4 rounded-md flex flex-col items-center justify-center gap-2 hover:scale-105 transition-transform duration-300"
                        >
                            <img src={featuredCategory.image} alt={featuredCategory.name} className="w-20 h-20 object-contain" />
                            <h3 className="font-bold text-center">{featuredCategory.name}</h3>
                            <p className="text-gray-700 text-center">{featuredCategory.items}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Banner Section */}
            <div className="flex flex-col md:flex-row gap-6 container mx-auto py-10">
                {[1, 2, 3].map((num) => (
                    <div
                        key={num}
                        data-aos={num === 1 ? "fade-right" : num === 2 ? "fade-up" : "fade-left"}
                        className="rounded-xl bg-cover bg-center h-60 md:h-72 flex-1 relative"
                        style={{ backgroundImage: `url(https://nest-frontend-v6.vercel.app/assets/imgs/banner/banner-${num}.png)` }}
                    >
                        <div className="flex flex-col gap-2 md:gap-4 px-4 md:px-8 justify-center h-full bg-black/10 rounded-xl">
                            <p className="text-xl md:text-2xl font-bold text-gray-800">
                                Everyday Fresh & <br />
                                Clean with Our <br />
                                Products
                            </p>
                            <button className="bg-[#3BB77E] px-4 md:px-6 py-2 md:py-3 rounded-md text-white font-semibold hover:bg-[#2f9d6a] transition-colors duration-300">
                                Shop Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeaturedCategory;
