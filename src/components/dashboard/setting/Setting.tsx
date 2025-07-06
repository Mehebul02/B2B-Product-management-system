"use client"

import { useState } from "react"
import { Button, Card, Avatar } from "antd"
import { UserOutlined } from "@ant-design/icons"
import UpdateModal from "./UpdateProfileModal"

interface UserData {
  name: string
  userId: string
  email: string
  mobile: string
  address: string
  password: string
}

interface FormValues {
  name: string
  email: string
  mobile: string
  address: string
  userId: string
  currentPassword?: string
  newPassword?: string
  confirmPassword?: string
}

export default function UserProfile() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const userData: UserData = {
    name: "Jenny Kartin",
    userId: "AF11245",
    email: "ABC22@gmail.com",
    mobile: "+026596565965",
    address: "Address",
    password: "************",
  }

  const handleSave = () => {
    setIsModalOpen(true)
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
  }

  const handleModalSubmit = (data: FormValues & { profileImage?: string }) => {
    console.log("Form submitted:", data)
    setIsModalOpen(false)
    // Handle form submission (API call, state update, etc.)
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-8xl mx-auto">
        <Card className="shadow-sm">
          {/* Profile Header */}
          <div className="flex items-start gap-6 mb-8">
            <div className="relative">
              <Avatar
                size={120}
                src="/images/profile-photo.png"
                icon={<UserOutlined />}
                className="border-2 border-gray-200"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">Jenny Kartin</h2>
              <p className="text-gray-600 mb-1">User Id: AF11245</p>
              <p className="text-gray-600">Email: ABC22@gmail.com</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Your Name */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Your Name</label>
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md bg-gray-50">
                <span className="text-gray-600">Jenny Kartin</span>
                <Button 
                  type="text" 
                  size="small" 
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium"
                  onClick={handleSave}
                >
                  Edit
                </Button>
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md bg-gray-50">
                <span className="text-gray-600">ABC22@gmail.com</span>
                <Button 
                  type="text" 
                  size="small" 
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium"
                  onClick={handleSave}
                >
                  Edit
                </Button>
              </div>
            </div>

            {/* Mobile */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Mobile</label>
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md bg-gray-50">
                <span className="text-gray-600">+026596565965</span>
                <Button 
                  type="text" 
                  size="small" 
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium"
                  onClick={handleSave}
                >
                  Edit
                </Button>
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Address</label>
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md bg-gray-50">
                <span className="text-gray-400">Address</span>
                <Button 
                  type="text" 
                  size="small" 
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium"
                  onClick={handleSave}
                >
                  Edit
                </Button>
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className="flex items-center justify-between p-3 border border-gray-200 rounded-md bg-gray-50">
                <span className="text-gray-600">************</span>
                <Button 
                  type="text" 
                  size="small" 
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium"
                  onClick={handleSave}
                >
                  Change Password
                </Button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-start">
            <Button
              type="primary"
              size="large"
              onClick={handleSave}
              className="bg-gray-800 hover:bg-gray-900 border-gray-800 hover:border-gray-900 px-8"
            >
              Update
            </Button>
          </div>
        </Card>

        {/* Update Modal */}
        <UpdateModal 
          open={isModalOpen} 
          onClose={handleModalClose} 
          onSubmit={handleModalSubmit} 
          userData={userData} 
        />
      </div>
    </div>
  )
}