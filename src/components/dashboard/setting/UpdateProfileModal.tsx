"use client"

import { Modal, Button, Input, Upload, Avatar, Divider } from "antd"
import { useForm, Controller } from "react-hook-form"
import { useEffect, useState } from "react"
import { UploadOutlined, UserOutlined, EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons"
import type { UploadFile, UploadProps } from "antd"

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

interface UpdateModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: FormValues & { profileImage?: string }) => void
  userData: UserData
}

export default function UpdateModal({ open, onClose, onSubmit, userData }: UpdateModalProps) {
  const [fileList, setFileList] = useState<UploadFile[]>([])
  const [previewImage, setPreviewImage] = useState<string>("/images/profile-photo.png")

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: userData.name,
      email: userData.email,
      mobile: userData.mobile,
      address: userData.address === "Address" ? "" : userData.address,
      userId: userData.userId,
    },
  })

  const newPassword = watch("newPassword")

  useEffect(() => {
    if (open) {
      reset({
        name: userData.name,
        email: userData.email,
        mobile: userData.mobile,
        address: userData.address === "Address" ? "" : userData.address,
        userId: userData.userId,
      })
      setFileList([])
      setPreviewImage("/images/profile-photo.png")
    }
  }, [open, userData, reset])

  const onFormSubmit = (data: FormValues) => {
    onSubmit({
      ...data,
      profileImage: previewImage,
    })
  }

  const handleCancel = () => {
    reset()
    setFileList([])
    setPreviewImage("/images/profile-photo.png")
    onClose()
  }

  const uploadProps: UploadProps = {
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/")
      if (!isImage) {
        console.error("You can only upload image files!")
        return false
      }

      const reader = new FileReader()
      reader.onload = (e) => {
        setPreviewImage(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      setFileList([file])
      return false
    },
    fileList,
    onRemove: () => {
      setFileList([])
      setPreviewImage("/images/profile-photo.png")
    },
    maxCount: 1,
  }

  return (
    <Modal
      title="Update Profile Information"
      open={open}
      onCancel={handleCancel}
      footer={null}
      width={700}
      destroyOnClose
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Profile Image Section */}
        <div className="text-center">
          <div className="mb-4">
            <Avatar size={100} src={previewImage} icon={<UserOutlined />} className="border-2 border-gray-200" />
          </div>
          <Upload {...uploadProps}>
            <Button icon={<UploadOutlined />}>Change Profile Picture</Button>
          </Upload>
          <p className="text-sm text-gray-500 mt-2">Upload a new profile picture (JPG, PNG)</p>
        </div>

        <Divider />

        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* User ID (Read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">User ID</label>
            <Controller
              name="userId"
              control={control}
              render={({ field }) => <Input {...field} disabled className="bg-gray-50" />}
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name <span className="text-red-500">*</span>
            </label>
            <Controller
              name="name"
              control={control}
              rules={{
                required: "Name is required",
                minLength: { value: 2, message: "Name must be at least 2 characters" },
              }}
              render={({ field }) => (
                <Input {...field} placeholder="Enter your full name" status={errors.name ? "error" : ""} />
              )}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address <span className="text-red-500">*</span>
            </label>
            <Controller
              name="email"
              control={control}
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="email"
                  placeholder="Enter your email address"
                  status={errors.email ? "error" : ""}
                />
              )}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mobile Number <span className="text-red-500">*</span>
            </label>
            <Controller
              name="mobile"
              control={control}
              rules={{
                required: "Mobile number is required",
                pattern: {
                  value: /^[+]?[\d\s\-()]+$/,
                  message: "Invalid mobile number format",
                },
              }}
              render={({ field }) => (
                <Input {...field} placeholder="Enter your mobile number" status={errors.mobile ? "error" : ""} />
              )}
            />
            {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile.message}</p>}
          </div>
        </div>

        {/* Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
          <Controller
            name="address"
            control={control}
            render={({ field }) => <Input.TextArea {...field} placeholder="Enter your address" rows={3} />}
          />
        </div>

        <Divider />

        {/* Password Section */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800">Change Password</h3>
          <p className="text-sm text-gray-600">Leave password fields empty if you don&apos;t want to change your password</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Current Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
              <Controller
                name="currentPassword"
                control={control}
                rules={{
                  validate: (value) => {
                    if (newPassword && !value) {
                      return "Current password is required to set new password"
                    }
                    return true
                  },
                }}
                render={({ field }) => (
                  <Input.Password
                    {...field}
                    placeholder="Enter current password"
                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                    status={errors.currentPassword ? "error" : ""}
                  />
                )}
              />
              {errors.currentPassword && <p className="text-red-500 text-sm mt-1">{errors.currentPassword.message}</p>}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
              <Controller
                name="newPassword"
                control={control}
                rules={{
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                    message:
                      "Password must contain at least one uppercase letter, one lowercase letter, and one number",
                  },
                }}
                render={({ field }) => (
                  <Input.Password
                    {...field}
                    placeholder="Enter new password"
                    iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                    status={errors.newPassword ? "error" : ""}
                  />
                )}
              />
              {errors.newPassword && <p className="text-red-500 text-sm mt-1">{errors.newPassword.message}</p>}
            </div>
          </div>

          {/* Confirm Password */}
          <div className="max-w-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
            <Controller
              name="confirmPassword"
              control={control}
              rules={{
                validate: (value) => {
                  if (newPassword && value !== newPassword) {
                    return "Passwords do not match"
                  }
                  if (newPassword && !value) {
                    return "Please confirm your new password"
                  }
                  return true
                },
              }}
              render={({ field }) => (
                <Input.Password
                  {...field}
                  placeholder="Confirm new password"
                  iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                  status={errors.confirmPassword ? "error" : ""}
                />
              )}
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t">
          <Button onClick={handleCancel} size="large">
            Cancel
          </Button>
          <Button type="primary" htmlType="submit" size="large" className="bg-blue-600 hover:bg-blue-700">
            Update Profile
          </Button>
        </div>
      </form>
    </Modal>
  )
}