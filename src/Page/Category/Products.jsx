import React from 'react';
import { FaStar } from 'react-icons/fa';
import { IoCartOutline } from 'react-icons/io5';
import { Link } from 'react-router';

const Products = ({ products, headerId }) => {
    const filterProducts = headerId ? products.filter(itemse => itemse.categoryid === headerId) : products;

    return (
        <div className="py-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 container mx-auto">
                {filterProducts.map(product => (
                    <Link key={product.id} to={`/products/${product.id}`}>
                        <div data-aos="zoom-in-up" className="border border-gray-300 rounded-2xl shadow-md flex flex-col justify-center px-4 py-7 gap-3 hover:shadow-xl transition-shadow duration-300">
                            <button className="flex items-start -translate-y-7 bg-[#F74B81] w-16 sm:w-17 py-1 justify-center -translate-x-4 rounded-br-xl rounded-tl-2xl text-white text-xs sm:text-sm">Sale</button>

                            <div className="relative w-full h-48 overflow-hidden group z-10 hover:scale-105 duration-300">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-100 group-hover:opacity-0"
                                />
                                <img
                                    src={product.hover_image}
                                    alt={product.name}
                                    className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                                />
                            </div>

                            <p className="font-semibold text-gray-400 text-sm">{product.category}</p>
                            <h3 className="text-lg sm:text-xl font-bold">{product.name}</h3>

                            <div className="flex items-center text-yellow-500 gap-1 text-sm">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <p className="text-gray-700 ml-2 text-xs sm:text-sm">({product.rating})</p>
                            </div>

                            <p className="text-sm">By <span className="text-[#3BB77E]">{product.brand}</span></p>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <h4 className="text-lg sm:text-xl text-[#3BB77E] font-bold">${product.price}</h4>
                                    <p className="text-gray-500 line-through font-semibold text-sm sm:text-base">${product.old_price}</p>
                                </div>

                                <div className="flex items-center gap-1 text-[#3BB77E] bg-[#DEF9EC] px-3 py-2 rounded-md hover:bg-[#3BB77E] hover:text-white duration-300 cursor-pointer text-sm sm:text-base">
                                    <IoCartOutline />
                                    <p>Add</p>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Products;
