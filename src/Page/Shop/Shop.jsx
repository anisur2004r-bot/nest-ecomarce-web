import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import ShopCategory from './ShopComponants/ShopCategory';
import ShopProduct from './ShopComponants/ShopProduct';
import EmailShopSection from '../../Componants/Shared/EmailShopSection';
import SecondCategory from '../Category/SecondCategory';
import Footer from '../../Componants/Shared/Footer';


const Shop = () => {
    const [shopProduct, setShopProduct] = useState([])
    useEffect(() => {
        fetch("Products.json")
            .then(res => res.json())
            .then(data => setShopProduct(data))
    }, [])
    const [shopCategory, setShopCategory] = useState([])
    useEffect(() => {
        fetch("ShopCategory.json")
            .then(res => res.json())
            .then(data => setShopCategory(data))
    }, [])
    const [categoryId, setCategoryId] = useState()

    const handleCategory = (id) => {
        setCategoryId(id)
    }
    return (
        <div>
            <div className='relative container mx-auto py-10'>
                <img className=' rounded-xl' src="https://nest-frontend-v6.vercel.app/assets/imgs/blog/header-bg.png" alt="" />
                <div className='top-30 absolute flex flex-col gap-4 px-20'>
                    <h4 className='text-4xl font-bold'>Snack</h4>
                    <div className='flex gap-4 font-semibold'>
                        <Link className='text-[#3BB77E]' to={"/"}>Home</Link>
                        <p>Shop</p>
                        <p>Snack</p>
                    </div>
                </div>
                <div className='absolute flex gap-10 right-30 top-40'>
                    <p className='bg-white px-4 py-2 rounded-full text-[#3BB77E] font-semibold'>Shopping</p>
                    <p className='bg-white px-4 py-2 rounded-full font-semibold'>Recips</p>
                    <p className='bg-white px-4 py-2 rounded-full text-[#3BB77E] font-semibold'>Kitchen</p>
                    <p className='bg-white px-4 py-2 rounded-full text-[#3BB77E] font-semibold'>News</p>
                    <p className='bg-white px-4 py-2 rounded-full  font-semibold'>Food</p>
                </div>
            </div>
            <div className='grid grid-cols-10 container mx-auto py-10 gap-8'>
                <div className='col-span-7'>
                    <ShopProduct shopProduct={shopProduct} categoryId={categoryId}></ShopProduct>
                </div>
                <div className='col-span-3'>
                    <ShopCategory shopCategory={shopCategory} handleCategory={handleCategory}></ShopCategory>
                </div>
            </div>
            <EmailShopSection></EmailShopSection>
            <SecondCategory></SecondCategory>
            <Footer></Footer>
        </div>
    );
};

export default Shop;