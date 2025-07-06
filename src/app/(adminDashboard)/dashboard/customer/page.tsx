import CustomerList from '@/components/dashboard/customer/CustomerList'
import React from 'react'

export default function page() {
  return (
    <div>
        {/* <h1 className="text-2xl font-bold px-2 py-2 font-roboto">Customer List</h1> */}
        <div className=" max-w-8xl p-2">
            <CustomerList></CustomerList>
            {/* <CustomerList></CustomerList> */}
            
        </div>
    </div>
  )
}
