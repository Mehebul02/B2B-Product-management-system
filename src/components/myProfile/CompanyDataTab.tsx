"use client"

import { Input, Select } from "antd"
import { InfoCircleOutlined } from "@ant-design/icons"

const { Option } = Select

export default function CompanyBillingTab() {
  return (
    <div className="bg-white rounded-lg px-24 pb-10 shadow-lg">
      <h2 className="text-xl font-medium text-gray-900 text-center mb-8">Company Data Billing Information</h2>

      <div className="space-y-6 max-w-6xl mx-auto">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <Input placeholder="Your First Name" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">VAT-ID</label>
          <Input placeholder="GB123456789" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
            Chamber of commerce number (COC)
            <InfoCircleOutlined className="text-red-500 text-sm" />
          </label>
          <Input placeholder="Chamber of commerce number (COC)" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
          <Select
            defaultValue="United Kingdom of Great Britain and Northern Ireland"
            className="w-full custom-select"
            size="large"
          >
            <Option value="United Kingdom of Great Britain and Northern Ireland">
              United Kingdom of Great Britain and Northern Ireland
            </Option>
            <Option value="United States">United States</Option>
            <Option value="Germany">Germany</Option>
          </Select>
        </div>

        <div>
          <Select placeholder="Currency" className="w-full custom-select" size="large">
            <Option value="usd">USD</Option>
            <Option value="eur">EUR</Option>
            <Option value="gbp">GBP</Option>
          </Select>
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
          <label className="block text-sm font-medium text-gray-700 mb-2">Address (Street + No.)</label>
          <Input placeholder="Unit 32, Bradford Chamber Business Park" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Postal Code</label>
          <Input placeholder="BD48DX" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <Input placeholder="hello" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <Input placeholder="Jonko" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <Input placeholder="01274387777" className="h-12 text-sm" />
        </div>
      </div>
    </div>
  )
}
