/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent } from "@/components/ui/dialog"
interface Props {
    open: boolean
    onClose: () => void
}
export default function ShipPingCost({ open, onClose }: Props) {
  const [formData, setFormData] = useState({
    customerName: "Jhon Son",
    email: "Jhon Son",
    number: "Jhon Son",
    country: "Bangladesh",
    shippingCost: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
<DialogContent >
 <div className="flex items-center justify-center   p-4">
      <div className="">
        <h1 className="text-2xl font-medium text-gray-900 text-center mb-8">Add Shipping Cost</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerName" className="text-sm font-normal text-gray-600">
                Customer Name
              </Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                className="bg-white border-gray-200 rounded-lg h-12 text-gray-900"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-normal text-gray-600">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-white border-gray-200 rounded-lg h-12 text-gray-900"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="number" className="text-sm font-normal text-gray-600">
                Number
              </Label>
              <Input
                id="number"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                className="bg-white border-gray-200 rounded-lg h-12 text-gray-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="country" className="text-sm font-normal text-gray-600">
                Country
              </Label>
              <Select value={formData.country} onValueChange={(value:any) => setFormData({ ...formData, country: value })}>
                <SelectTrigger className="bg-white border-gray-200 rounded-lg h-12 text-gray-900">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Bangladesh">Bangladesh</SelectItem>
                  <SelectItem value="India">India</SelectItem>
                  <SelectItem value="Pakistan">Pakistan</SelectItem>
                  <SelectItem value="Nepal">Nepal</SelectItem>
                  <SelectItem value="Sri Lanka">Sri Lanka</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="shippingCost" className="text-sm font-normal text-gray-600">
                Shipping cost
              </Label>
              <Input
                id="shippingCost"
                placeholder="e,g $12"
                value={formData.shippingCost}
                onChange={(e) => setFormData({ ...formData, shippingCost: e.target.value })}
                className="bg-white border-gray-200 rounded-lg h-12 text-gray-900 placeholder:text-gray-400"
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-slate-700 hover:bg-slate-800 text-white rounded-lg h-12 text-base font-medium mt-8"
          >
            Submit now
          </Button>
        </form>
      </div>
    </div>
</DialogContent>

    </Dialog>
   
  )
}
