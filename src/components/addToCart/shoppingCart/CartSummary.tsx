import { Info } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { Button } from "antd"

export default function CartSummary() {
  return (
    <div>
      <div className="max-w-4xl mx-auto p-6 bg-white border rounded-lg shadow-sm mb-5 font-roboto -mt-14 ">
      <h1 className="text-2xl font-semibold text-gray-900 mb-8">Cart Summary</h1>

      {/* Payment and Shipping Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Payment-Type</h3>
          <p className="text-gray-600">Wire Transfer</p>
        </div>
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Shipping Responsibility</h3>
          <p className="text-gray-600">DAP - Delivered at Place</p>
        </div>
        <div>
          <h3 className="font-medium text-gray-900 mb-2">Shipping Service Type</h3>
          <p className="text-gray-600">Express</p>
        </div>
      </div>

      {/* Form Fields */}
      <div className="space-y-6">
        {/* Reference Number Field */}
        <div>
          <Label htmlFor="reference" className="text-sm font-medium text-gray-700 mb-2 block">
            Your internal reference number (Recommended)
          </Label>
          <div className="relative">
            <Input
              id="reference"
              type="text"
              placeholder="Your internal reference number (Recommended)"
              className="bg-blue-50/50 border-blue-100 pr-10"
            />
            <Info className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-orange-500" />
          </div>
        </div>

        {/* Payment Conditions */}
        <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Payment Conditions:</span>
              <span className="text-sm text-blue-600 font-medium">Advance Payment</span>
            </div>
            <Info className="h-4 w-4 text-blue-500" />
          </div>
        </div>

        {/* Estimated Weight */}
        <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Estimated Weight:</span>
              <span className="text-sm text-blue-600 font-medium">0 KG</span>
            </div>
            <Info className="h-4 w-4 text-blue-500" />
          </div>
        </div>

        
      </div>

      
    </div>

     <div className="pt-4 flex justify-center mb-10">
              <Link href="/add-to-cart">
                <Button
                  type="primary"
                  className="text-[20px]  bg-yellow-400 hover:!bg-yellow-500 text-black font-medium px-8 py-5 rounded "
                >
                  Check Out
                </Button>
              </Link>
            </div>
    </div>
  )
}
