import ProductList from '@/components/dashboard/productList/ProductList'
import React from 'react'

export default function page() {
  return (
    <div>
        {/* <h1 className="text-2xl font-bold px-2 py-2 font-roboto">Product List</h1> */}
        <div className=" max-w-8xl">
          <ProductList></ProductList>
        </div>
      
    </div>
  )
}

