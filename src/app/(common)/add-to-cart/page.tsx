import CheckoutPage from '@/components/addToCart/Checkout';
import OrderProducts from '@/components/addToCart/OdersProducts';
import React from 'react';

const page = () => {
    return (
        <div>
           <CheckoutPage/>
           <OrderProducts/>
        </div>
    );
};

export default page;