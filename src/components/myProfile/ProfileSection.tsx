"use client"

import { Input, Select, Button } from "antd"

const { Option } = Select

export default function ProfileSection() {
  return (
    <div className="bg-white rounded-lg px-24 pb-10 shadow-lg">
      <h2 className="text-xl font-medium text-gray-900 text-center mb-8 font-roboto">My Profile</h2>

      <div className="space-y-6 max-w-6xl mx-auto">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2 font-roboto">Full Name</label>
          <Input placeholder="Your First Name" className="h-12 text-sm mb-3" />
          <Input placeholder="Your Last Name" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <Input placeholder="Enter your email" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
          <Input placeholder="Enter your number" className="h-12 text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Language</label>
          <Select defaultValue="english" className="w-full custom-select" size="large">
            <Option value="english">English</Option>
            <Option value="spanish">Spanish</Option>
            <Option value="french">French</Option>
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
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Confirmation Email (where you receive confirmations)
          </label>
          <Input placeholder="Confirmation email" className="h-12 text-sm" />
        </div>
        <Button type="primary" className="bg-gray-800 border-gray-800 hover:bg-gray-700 h-10 px-6">
          Update Details
        </Button>
      </div>
    </div>
  )
}
