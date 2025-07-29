"use client"

import { useState } from "react"
import { Input, Button } from "antd"
import { EyeOutlined, EyeInvisibleOutlined } from "@ant-design/icons"

export default function SecuritySection() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const passwordStyle = {
    height: 48,
    fontSize: 14,
    borderRadius: 2,
    padding: "0 12px",

    // Remove borders from the input
    border: "none",
    boxShadow: "none",
    // Target the inner input element
    "& input": {
      border: "none",
      boxShadow: "none",
      padding: "0 12px",
    },
    // Remove focus styles that might add borders
    "&:focus": {
      border: "none",
      boxShadow: "none",
    },
    "&:hover": {
      border: "none",
    },
  }

  return (
    <div className="bg-white rounded-lg  sm:px-12 md:px-24 shadow-lg py-10">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Security</h3>

      <div className="space-y-4 max-w-6xl mx-auto">
        <Input.Password
          placeholder="Current Password*"
          style={passwordStyle}
          visibilityToggle={{
            visible: showCurrentPassword,
            onVisibleChange: setShowCurrentPassword,
          }}
          iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
          className="border border-gray-200 " // Add a single border
        />

        <Input.Password
          placeholder="New Password*"
          style={passwordStyle}
          visibilityToggle={{
            visible: showNewPassword,
            onVisibleChange: setShowNewPassword,
          }}
          iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
          className="border border-gray-200" // Add a single border
        />

        <Input.Password
          placeholder="Confirm New Password*"
          style={passwordStyle}
          visibilityToggle={{
            visible: showConfirmPassword,
            onVisibleChange: setShowConfirmPassword,
          }}
          iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
          className="border border-gray-200" // Add a single border
        />

        <Button type="primary" className="bg-gray-800 border-gray-800 hover:bg-gray-700 h-10 px-6">
          Change Password
        </Button>
      </div>
    </div>
  )
}