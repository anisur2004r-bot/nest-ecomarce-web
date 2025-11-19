import React from 'react';

const FeaturedCategoryHeader = ({header,handleHeader}) => {
    return (
        <div>
            <div data-aos="flip-left" className='grid grid-cols-10 mt-7 container mx-auto justify-between items-center'>
                <h1 className='text-4xl font-semibold text-gray-800 col-span-6 not-last:'>Feautred Categories</h1>
                {
                    header.map(item=>
                        <div>
                            <p onClick={()=>handleHeader(item.id)} className='font-semibold cursor-pointer hover:text-[#3BB77E] duration-300'>{item.name}</p>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default FeaturedCategoryHeader;