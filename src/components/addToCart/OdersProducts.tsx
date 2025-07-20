import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Info } from "lucide-react"
import Link from "next/link"

export default function OrderProducts() {
    const orderItems = [
        {
            position: 1,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 2,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 3,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 4,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 5,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 6,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 7,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 8,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 9,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
        {
            position: 10,
            product: "ALLEN BRADLEY",
            brand: "I LIGHT-DIM-C10",
            leadTime: "est. 04 OCT 2023",
            quantity: 1,
            price: "39.58 EUR",
            total: "39.58 EUR",
        },
    ]

    return (
       <div className="max-w-7xl mx-auto">
  <Card className="shadow-none border-none"> {/* Remove shadow and border */}
    <CardHeader className="text-black">
      <CardTitle className="text-lg font-medium font-roboto">Open Orders Products</CardTitle>
    </CardHeader>

    <CardContent className="p-0 font-roboto">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse"> {/* border-collapse for clean look */}
          <thead>
            <tr className="bg-gray-700 text-white text-sm">
              <th className="px-4 py-3 text-left font-medium">Position</th>
              <th className="px-4 py-3 text-left font-medium">Brand</th>
              <th className="px-4 py-3 text-left font-medium">Product</th>
              <th className="px-4 py-3 text-left font-medium">Lead Time</th>
              <th className="px-4 py-3 text-left font-medium">Quantity</th>
              <th className="px-4 py-3 text-left font-medium">Price</th>
              <th className="px-4 py-3 text-left font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {orderItems.map((item, index) => (
              <tr
                key={item.position}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-4 py-3 text-sm">{item.position}</td>
                <td className="px-4 py-3 text-sm font-medium">{item.product}</td>
                <td className="px-4 py-3">
                  <div className="text-sm">{item.brand}</div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{item.leadTime}</td>
                <td className="px-4 py-3 text-sm text-center">{item.quantity}</td>
                <td className="px-4 py-3 text-sm">{item.price}</td>
                <td className="px-4 py-3 text-sm font-medium">{item.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8">
        <div className="flex justify-end space-x-20 text-sm">
          <div className="flex items-center space-x-2">
            <span className="text-[16px] font-bold   font-roboto ">Sub Total :</span>
            <span className="font-bold">20</span>
          </div>
          <div className="flex items-center space-x-2">
            
            <span className="font-bold text-lg">51,299.58 EUR</span>
          </div>
          <div className="flex items-center space-x-2">
         
            <span className="font-bold text-lg">53,299.58 EUR</span>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="flex  justify-between gap-2  space-x-3">
          <div className="space-x-1">
            <Checkbox id="shipping" className="mt-1" />
          <label
            htmlFor="shipping"
            className="text-sm text-gray-700 leading-relaxed"
          >
            Plain Shipping required (It&#39;s for only UK Customers)
          </label>
          </div>
          <div className="ml-auto flex items-center space-x-2">
            <span className="text-sm text-gray-600">Shipping Note</span>
            <Info className="h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox id="terms" className="mt-1" />
          <label htmlFor="terms" className="text-sm text-gray-700">
            Agree to our Terms & Conditions
          </label>
        </div>

        <div className="pt-4">
         <Link href="/add-to-cart/shipping-cart">
          <Button className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-8 py-2 rounded">
            Check Out
          </Button>
         </Link>
        </div>
      </div>
    </CardContent>
  </Card>
</div>

    )
}
