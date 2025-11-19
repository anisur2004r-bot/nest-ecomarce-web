import React, { useEffect, useState } from 'react';

const SecondCategory = () => {
    const [category, setCategory] = useState([])
    useEffect(() => {
        fetch("Category.json")
            .then(res => res.json())
            .then(data => setCategory(data))
    }, [])
    return (
        <div className='border-b border-gray-100 py-4'>
            <div className='flex items-center gap-3 justify-between container mx-auto py-6 ' >
                {
                    category.map(category =>
                        <div data-aos="fade-up" className='flex items-center gap-1 px-4 py-3 bg-[#F4F6FA] rounded-md shadow-md '>
                            <img src={category.image} alt="" />
                            <div>
                                <h3 className='font-semibold'>{category.name}</h3>
                                <p className='w-40'>{category.alt}</p>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default SecondCategory;