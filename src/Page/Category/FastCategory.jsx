import React, { useEffect, useState } from 'react';

const FastCategory = () => {
    const [category, setCategory] = useState([]);

    useEffect(() => {
        fetch("Category.json")
            .then(res => res.json())
            .then(data => setCategory(data))
    }, []);

    return (
        <div className='py-10'>
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 container mx-auto px-4 md:px-10'>
                {category.map((category, index) => (
                    <div key={index} data-aos="fade-up">
                        <div className='flex flex-col items-center justify-center gap-4 border border-gray-300 rounded-xl p-4 h-full hover:shadow-lg transition-shadow duration-300'>
                            <img className='w-24 h-24 md:w-28 md:h-28 object-contain' src={category.image} alt={category.name} />
                            <h2 className='text-xl md:text-2xl font-semibold text-center'>{category.name}</h2>
                            <p className='text-center text-sm md:text-base text-gray-500'>{category.short_description}</p>
                            <p className='text-[#3BB77E] cursor-pointer font-medium'>Read more</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FastCategory;
