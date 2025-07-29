"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import Container from "../shared/Container";

export default function CheckoutPage() {
  const [selectedEmail, setSelectedEmail] = useState("");
console.log(selectedEmail);
  return (
    <Container>
      <div className=" mx-auto p-6 bg-gray-50  mt-14">
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Column - Customer Details */}
        <div className="space-y-6 font-roboto">
          <div>
            <h2 className="text-xl font-semibold mb-6 font-roboto">Customer Details</h2>

            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="fullName"
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  Your Full Name
                </Label>
                <Input id="fullName" className="w-full" />
              </div>

              <div>
                <Label
                  htmlFor="companyName"
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  Company Name/ Business Name
                </Label>
                <Input id="companyName" className="w-full" />
              </div>

              {/* Updated Email Select Dropdown */}
              <div >
                <Label
                  htmlFor="contactEmail"
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  Contact Email Address
                </Label>
                <Select
                  onValueChange={(value) => {
                    setSelectedEmail(value);
                    console.log("Selected Email:", value);
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Email" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="example1@gmail.com">
                      example1@gmail.com
                    </SelectItem>
                    <SelectItem value="example2@gmail.com">
                      example2@gmail.com
                    </SelectItem>
                    <SelectItem value="info@yourcompany.com">
                      info@yourcompany.com
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label
                  htmlFor="businessEmail"
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  Business Email Address
                </Label>
                <Input id="businessEmail" type="email" className="w-full" />
              </div>

              <div>
                <Label
                  htmlFor="businessPhone"
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  Business Phone Number
                </Label>
                <Input id="businessPhone" className="w-full" />
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="space-y-4 font-roboto text-black">
            <h2 className="text-xl font-semibold">Payment</h2>

            <div>
              <Label
                htmlFor="paymentMethod"
                className="text-sm font-medium text-gray-700 mb-2 block"
              >
                Payment method
              </Label>
              <Select
                onValueChange={(value) => console.log("Payment Method:", value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Payment Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Bank">Bank</SelectItem>
                  <SelectItem value="Card">Card</SelectItem>
                  <SelectItem value="PayPal">PayPal</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-black rounded-full"></div>
                <span className="font-medium">If You&#39;re Outside of UK</span>
              </div>
              <p className="text-sm text-gray-600 ml-4">
                Collection from MM Warehouse
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Order Details */}
        <div className=" font-roboto">
          <div>
            <h2 className="text-xl font-semibold mb-6 font-roboto mt-6">Order Number</h2>
            <Input className="w-full" />
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-6 mt-6">Delivery Address</h2>

            <div className="space-y-4">
              <div>
                <Label
                  htmlFor="address"
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  Address
                </Label>
                <Input id="address" className="w-full" />
              </div>

              <div>
                <Label
                  htmlFor="city"
                  className="text-sm font-medium text-gray-700 mb-2 block"
                >
                  City
                </Label>
                <Input id="city" className="w-full" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label
                    htmlFor="zipCode"
                    className="text-sm font-medium text-gray-700 mb-2 block"
                  >
                    ZIP Code
                  </Label>
                  <Input id="zipCode" className="w-full" />
                </div>
                <div>
                  <Label
                    htmlFor="country"
                    className="text-sm font-medium text-gray-700 mb-2 block"
                  >
                    City
                  </Label>
                  <Input id="country" className="w-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <Card className="mt-8">
            <CardContent className="p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Shipping charge</span>
                  <span className="font-medium">N/A</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">VAT</span>
                  <span className="font-medium">$1,239.58 EUR</span>
                </div>
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Sub Total</span>
                  <span>$3,239.58 EUR</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
    </Container>
  );
}
