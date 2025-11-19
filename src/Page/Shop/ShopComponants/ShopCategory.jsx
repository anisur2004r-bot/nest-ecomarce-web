import React from 'react';

const ShopCategory = ({ shopCategory, handleCategory }) => {
    return (
        <div>
            <div className='flex flex-col gap-5 border border-gray-300 rounded-xl shadow-xl px-6 py-4 mt-5'>
                <h2 className='text-3xl font-semibold text-gray-700'>Category</h2>
                {
                    shopCategory.map(shopC =>
                        <div  onClick={()=>handleCategory(shopC.id)} className='flex items-center gap-4 border border-gray-300 shadow-md hover:scale-105 duration-300 cursor-pointer rounded-md px-10 py-2'>
                            <img className='w-13' src={shopC.image} alt="" />
                            <p className='text-gray-600 font-semibold'>{shopC.name}</p>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default ShopCategory;