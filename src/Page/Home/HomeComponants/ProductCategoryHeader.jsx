import React from 'react';

const ProductCategoryHeader = ({ header, handleHeader }) => {
    return (
        <div>
            <div className='flex items-center container mx-auto gap-10'>
                <h1 className='text-4xl font-semibold text-gray-700'>Products</h1>
                {
                    header.map(hd=>
                        <div className='font-semibold text-gray-600 hover:text-green-500 cursor-pointer'>
                            <p  onClick={()=>handleHeader(hd.id)} >{hd.name}</p>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default ProductCategoryHeader;