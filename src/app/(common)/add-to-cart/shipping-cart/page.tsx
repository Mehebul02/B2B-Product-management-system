import CartSummary from '@/components/addToCart/shoppingCart/CartSummary';
import ShippingCart from '@/components/addToCart/shoppingCart/ShipingCart';
import React from 'react';
const ShippingCartPage= () => {
    return (
        <div>
           <ShippingCart/>
           <CartSummary/>
        </div>
    );
};

export default ShippingCartPage;

