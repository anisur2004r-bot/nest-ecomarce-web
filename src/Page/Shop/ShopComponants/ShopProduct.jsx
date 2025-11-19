import React from 'react';
import { FaStar } from 'react-icons/fa';
import { IoCartOutline } from 'react-icons/io5';
import { Link } from 'react-router';

const ShopProduct = ({ shopProduct, categoryId }) => {
    const filterShopProduct = categoryId ? shopProduct.filter(item => item.categoryid == categoryId) : shopProduct
    return (
        <div>
            <div className='grid grid-cols-3 items-center justify-between container mx-auto gap-5 px-4 py-4'>
                {
                    filterShopProduct.map(product =>
                        <Link to={`/products/${product.id}`}>
                            <div data-aos="zoom-in-up" className='border border-gray-300 rounded-2xl shadow-xl flex flex-col justify-center px-4 py-4 gap-3'>
                                <button className='flex items-start -translate-y-4 bg-[#F74B81] w-17 py-1 justify-center -translate-x-4 rounded-br-xl rounded-tl-2xl text-white'>sele</button>
                                <div className='relative w-full h-48 overflow-hidden group z-10 hover:scale-114 duration-400'>
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className=" absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-100 group-hover:opacity-0"
                                    />
                                    <img
                                        src={product.hover_image}
                                        alt={product.name}
                                        className=" absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                                    />
                                </div>
                                <p className='font-semibold text-gray-400'>{product.category}</p>
                                <h3 className='text-xl font-bold'>{product.name}</h3>
                                <div className='flex items-center text-yellow-500 gap-1'>
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <FaStar />
                                    <p className='text-gray-700 ml-2'>({product.rating})</p>
                                </div>
                                <p>By <span className='text-[#3BB77E]'>{product.brand}</span></p>
                                <div className='flex items-center justify-between'>
                                    <div className='flex items-center gap-3'>
                                        <h4 className='text-xl text-[#3BB77E] font-bold'>${product.price}</h4>
                                        <p className='text-gray-500 line-through font-semibold'>${product.old_price}</p>
                                    </div>
                                    <div className='flex items-center gap-1 text-[#3BB77E] bg-[#DEF9EC] px-4 py-2 rounded-md hover:bg-[#3BB77E] hover:text-white duration-300 cursor-pointer'>
                                        <IoCartOutline />
                                        <p>Add</p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    )
                }
            </div>
        </div>
    );
};

export default ShopProduct;