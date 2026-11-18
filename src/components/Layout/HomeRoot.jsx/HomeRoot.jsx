import React from 'react';
import Herosection from '../Hero/Herosection';
import HomeProduct from '../HomeProduct/HomeProduct';
import FeaturesAndMore from '../FeaturesAndMore/FeaturesAndMore';

const HomeRoot = () => {
    return (
        <div>
            <Herosection></Herosection>
            <HomeProduct></HomeProduct>
            <FeaturesAndMore></FeaturesAndMore>
        </div>
    );
};

export default HomeRoot;