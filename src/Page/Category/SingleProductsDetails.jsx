import React, { useEffect, useState } from 'react';
import { FaCaretUp, FaRegStar, FaSortDown, FaStar } from 'react-icons/fa';
import { useParams } from 'react-router';

const SingleProductsDetails = () => {
    const [products, setProducts] = useState([]);
    const { id } = useParams();
    const [count, setCount] = useState(0);

    useEffect(() => {
        fetch("/Products.json")
            .then((res) => res.json())
            .then((data) => {
                let Products = data.filter(product => product.id == id);
                setProducts(Products);
            });
    }, [id]);

    const handleIncrise = () => setCount(count + 1);
    const handlediscrise = () => count > 0 && setCount(count - 1);

    return (
        <div className="container mx-auto px-4 py-10">
            {products?.map(product => (
                <div key={product.id} className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">
                    {/* Product Image */}
                    <div className="border border-gray-200 rounded-xl w-full md:w-1/2 flex justify-center">
                        <img className="w-full h-auto max-w-md object-contain" src={product.image} alt={product.name} />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col gap-6 md:gap-8 w-full md:w-1/2">
                        <p className="font-semibold bg-[#FDE0E9] text-red-400 w-28 text-center py-2 rounded-md text-sm md:text-base">Sale Off</p>
                        <h1 className="text-2xl md:text-4xl font-semibold text-gray-700">{product.name}</h1>

                        {/* Rating */}
                        <div className="flex items-center gap-1 text-yellow-400 text-sm md:text-base">
                            <FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar />
                            <p className="text-gray-600 ml-2">({product.rating})</p>
                        </div>

                        {/* Price */}
                        <div className="flex items-end gap-3">
                            <h1 className="text-3xl md:text-5xl font-bold text-[#29A56C]">${product.price}</h1>
                            <p className="text-xl md:text-3xl font-bold text-gray-500 line-through">${product.old_price}</p>
                        </div>

                        {/* Description */}
                        <p className="text-sm md:text-xl text-gray-600 leading-relaxed">
                            Lorem ipsum dolor, sit amet consectetur adipisicing elit. <br />
                            Aliquam rem officia, corrupti reiciendis minima nisi modi, <br />
                            quasi, odio minus dolore impedit fuga eum eligendi.
                        </p>

                        {/* Size/Weight */}
                        <div className="flex flex-wrap gap-3 items-center text-gray-500 text-sm md:text-base">
                            <h4 className="font-semibold">Size/Weight :</h4>
                            <p className="px-2 py-1 border rounded-md">50g</p>
                            <p className="px-2 py-1 bg-[#29A56C] text-white rounded-md">60g</p>
                            <p className="px-2 py-1 border rounded-md">80g</p>
                            <p className="px-2 py-1 border rounded-md">100g</p>
                            <p className="px-2 py-1 border rounded-md">150g</p>
                        </div>

                        {/* Quantity & Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
                            {/* Quantity */}
                            <div className="flex items-center gap-3 border px-5 py-2 border-gray-400 rounded-md">
                                <p className="text-lg font-semibold">{count}</p>
                                <div className="flex flex-col gap-1 text-gray-700 cursor-pointer">
                                    <FaCaretUp onClick={handleIncrise} />
                                    <FaSortDown onClick={handlediscrise} />
                                </div>
                            </div>

                            {/* Add to Cart */}
                            <button className="flex items-center gap-2 bg-[#29A56C] px-6 py-3 text-white rounded-md">
                                <img className="w-5 h-5" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-cart.svg" alt="cart" />
                                <span className="text-lg font-semibold">Add to cart</span>
                            </button>

                            {/* Wishlist & Compare */}
                            <div className="flex gap-2">
                                <img className="border px-3 py-2 border-gray-400 rounded-md" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-heart.svg" alt="wishlist" />
                                <img className="border px-3 py-2 border-gray-400 rounded-md" src="https://nest-frontend-v6.vercel.app/assets/imgs/theme/icons/icon-compare.svg" alt="compare" />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SingleProductsDetails;
