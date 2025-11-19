import React, { useEffect } from 'react';
import { Outlet } from 'react-router';
import Navber from '../Componants/Shared/Header/Navber';
import TopHeader from '../Componants/Shared/Header/TopHeader';
import AOS from "aos";
import "aos/dist/aos.css";


const Root = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000, // animation speed
            once: true, // একবার scroll করলে আর বারবার animate হবে না
            offset: 100, // কত দূর scroll করলে animation trigger হবে
        });
    }, []);
    return (
        <div>
            <TopHeader></TopHeader>
            <Navber></Navber>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;