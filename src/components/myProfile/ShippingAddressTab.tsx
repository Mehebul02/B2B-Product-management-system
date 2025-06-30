"use client"

import { Input, Button } from "antd"
import { InfoCircleOutlined } from "@ant-design/icons"

export default function ShippingAddressesTab() {
  return (
    <div className="bg-white rounded-lg px-24 pb-10 shadow-lg">
      <h2 className="text-xl font-medium text-gray-900 text-center mb-8">Shipping Addresses</h2>

      <div className="space-y-8 max-w-6xl mx-auto">
        <div>
          <div className="flex justify-between items-center mb-4">
            <label className="block text-sm font-medium text-gray-700">Shipping Addresses</label>
            <div className="flex gap-2">
              <Button size="small" className="text-xs px-3 h-7">
                Default
              </Button>
              <Button size="small" className="text-xs px-3 h-7">
                Add Address
              </Button>
            </div>
          </div>
          <Input
            value="United Kingdom of Great Britain and Northern Ireland Bradford Unit 32, Bradford"
            className="h-12 text-sm"
            readOnly
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
          <Input placeholder="United Arab Emirates" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">State-Province/Region</label>
          <Input placeholder="New Lane West Yorkshire" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
          <Input placeholder="Bradford" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Address (Street + No/Details)</label>
          <Input placeholder="Unit 32, Bradford Chamber Business Park" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
          <Input placeholder="BD48DX" className="h-12 text-sm" />
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-700">Active Address</h3>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700">Main Address</h3>
          </div>

          <Button
            type="primary"
            className="bg-gray-800 border-gray-800 hover:bg-gray-700 h-10 px-6 flex items-center gap-2"
          >
            Clear Details
            <InfoCircleOutlined />
          </Button>
        </div>
      </div>
    </div>
  )
}
