import React, { useEffect, useState } from 'react';
import Hero from './HomeComponants/Hero';
import FeaturedCategory from '../Category/FeaturedCategory';
import Products from '../Category/Products';
import FeaturedCategoryHeader from './HomeComponants/FeaturedCategoryHeader';
import EmailShopSection from '../../Componants/Shared/EmailShopSection';
import SecondCategory from '../Category/SecondCategory';
import Footer from '../../Componants/Shared/Footer';
import ProductCategoryHeader from './HomeComponants/ProductCategoryHeader';


const Home = () => {
    const [featuredCategorys, setFeaturedCategory] = useState([]);
    const [products, setProducts] = useState([]);
    const [header, setheader] = useState([])
    const [headerId, setHeaderId] = useState()
    useEffect(() => {
        fetch("FeaturedCategories.json")
            .then((res) => res.json())
            .then((data) => setFeaturedCategory(data));
    }, []);
    useEffect(() => {
        fetch("Products.json")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    useEffect(() => {
        fetch("featuredCategoryheader.json")
            .then((res) => res.json())
            .then((data) => setheader(data));
    }, []);

    const handleHeader=(id)=>{
        setHeaderId(id)
    }


    return (
        <div>
            <Hero></Hero>
            <div>
                <FeaturedCategoryHeader header={header} handleHeader={handleHeader}></FeaturedCategoryHeader>
                <FeaturedCategory featuredCategorys={featuredCategorys} headerId={headerId}></FeaturedCategory>
            </div>
            <div>
                <ProductCategoryHeader  header={header} handleHeader={handleHeader}></ProductCategoryHeader>
                <Products products={products} headerId={headerId}></Products>
            </div>
            <EmailShopSection></EmailShopSection>
            <SecondCategory></SecondCategory>
            <Footer></Footer>
        </div>
    );
};

export default Home;