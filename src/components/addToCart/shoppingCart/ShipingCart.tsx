"use client"
import { ChevronDown, } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import ProductSection from "./ProductSection"
import { useState } from "react"
import BillingForm from "./BillingForm"
import ShippingAddressesForm from "./ShippingAddressForm"
export default function ShippingCart() {
const [showForm, setShowForm] = useState(false);
  return (
    <div className="max-w-7xl mx-auto   min-h-screen mt-10">
      <div className="bg-white rounded-lg shadow-sm p-8 font-roboto ">
        <h1 className="text-2xl font-semibold text-gray-900 mb-8 text-center lg:text-start mt-4">My Shopping Cart</h1>
        <div className="space-y-6 mb-8">
          {/* Billing Information */}
        <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between h-14 px-6 text-left font-normal text-gray-700 border-gray-300 rounded-lg hover:bg-gray-50 bg-transparent">
          My Billing Information
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
      
{/* Billing Information */}
        <div className="space-y-6">
          {showForm ? (
            // New Billing Info Form
            <BillingForm setShowForm={setShowForm} />
          ) : (
            //  Existing Billing Info View
            <RadioGroup defaultValue="billing1" className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="billing1" id="billing1" />
                  <Label htmlFor="billing1" className="text-sm font-medium font-roboto">
                    Billing Information
                  </Label>
                </div>
                <div className="ml-6 space-y-4 font-roboto">
                  <p className="text-sm text-gray-600">Accounts Payable Contact</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Email Address</Label>
                      <h2 className="text-base text-gray-800 mt-1">abcghijkl456@gmail.com</h2>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Contact Number</Label>
                      <h2 className="text-base text-gray-800 mt-1">+2134 345 1231</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Payment Terms</Label>
                      <h2 className="text-base text-gray-800 mt-1">XXXXXXXXXX265</h2>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Credit Limit</Label>
                      <h2 className="text-base text-gray-800 mt-1">+2134 345 1231</h2>
                    </div>
                  </div>
                </div>
              </div>

              <Button
                className="w-full bg-slate-700 hover:bg-slate-800 text-white py-3 rounded-lg"
                onClick={() => setShowForm(true)}
              >
                New Billing Information
              </Button>
            </RadioGroup>
          )}
        </div>
      </DialogContent>
    </Dialog>

        {/* Shipping Information */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-between h-14 px-6 text-left font-normal text-gray-700 border-gray-300 rounded-lg hover:bg-gray-50 bg-transparent mb-8"
            >
              My Shipping Information
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          
            <div className="space-y-6">
             {
              showForm ? (
                // New Shipping Info Form
                <ShippingAddressesForm setShowForm={setShowForm} />
              ) : (
               <>
                <RadioGroup defaultValue="shipping1" className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="shipping1" id="shipping1" />
                      <Label htmlFor="shipping1" className="text-sm font-medium">
                        Shipping Information
                      </Label>
                    </div>
                    <div className="ml-6 space-y-4">
                      <p className="text-sm text-gray-600">Accounts Payable Contact</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="ship-email1" className="text-sm font-medium text-gray-700">
                            Email Address
                          </Label>
                          <Input id="ship-email1" value="abcghijkl456@gmail.com" className="mt-1" readOnly />
                        </div>
                        <div>
                          <Label htmlFor="ship-contact1" className="text-sm font-medium text-gray-700">
                            Contact Number
                          </Label>
                          <Input id="ship-contact1" value="+2134 345 1231" className="mt-1" readOnly />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="ship-payment1" className="text-sm font-medium text-gray-700">
                            Payment Terms
                          </Label>
                          <Input id="ship-payment1" value="XXXXXXXXXX265" className="mt-1" readOnly />
                        </div>
                        <div>
                          <Label htmlFor="ship-credit1" className="text-sm font-medium text-gray-700">
                            Credit Limit
                          </Label>
                          <Input id="ship-credit1" value="+2134 345 1231" className="mt-1" readOnly />
                        </div>
                      </div>
                    </div>
                  </div>
                </RadioGroup>

                <Button  onClick={() => setShowForm(true)} className="w-full bg-slate-700 hover:bg-slate-800 text-white py-3 rounded-lg">
                  New Shipping Address
                </Button>
              </>
              )
             }
            </div>
          </DialogContent>
        </Dialog>
        </div>

        {/* Products Section */}
        <ProductSection />


      </div>
    </div>
  )
}
