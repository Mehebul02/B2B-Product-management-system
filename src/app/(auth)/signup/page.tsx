"use client"

// import { useState } from "react"
import { useForm } from "react-hook-form"
import { Input, Button } from "antd"
import { EyeInvisibleOutlined, EyeTwoTone } from "@ant-design/icons"

interface RegisterFormData {
  name: string
  email: string
  phoneNumber: string
  password: string
  confirmPassword: string
}

export default function RegisterPage() {
  // const [showPassword, setShowPassword] = useState(false)
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<RegisterFormData>()

  const password = watch("password")

  const onSubmit = (data: RegisterFormData) => {
    console.log("Register data:", data)
  }

  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      {/* Diagonal background element */}
      <div
        className="absolute bottom-0 right-0 w-full h-64 bg-slate-700"
        style={{
          clipPath: "polygon(0 100%, 100% 40%, 100% 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
        {/* Logo */}
        <div className="mb-8">
         
        </div>

        {/* Registration Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <h1 className="text-2xl font-semibold text-slate-700 text-center mb-8">Create Account</h1>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
              <Input
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters",
                  },
                })}
                placeholder="Your name"
                size="large"
                className="w-full"
                style={{
                  borderRadius: "6px",
                  borderColor: "#d1d5db",
                  fontSize: "14px",
                }}
                onChange={(e) => setValue("name", e.target.value)}
              />
              {errors.name && <span className="text-red-500 text-xs mt-1">{errors.name.message}</span>}
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
              <Input
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
                placeholder="Enter your email"
                size="large"
                className="w-full"
                style={{
                  borderRadius: "6px",
                  borderColor: "#d1d5db",
                  fontSize: "14px",
                }}
                onChange={(e) => setValue("email", e.target.value)}
              />
              {errors.email && <span className="text-red-500 text-xs mt-1">{errors.email.message}</span>}
            </div>

            {/* Phone Number Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
              <Input
                {...register("phoneNumber", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9+\-\s()]+$/,
                    message: "Invalid phone number format",
                  },
                })}
                placeholder="Enter number"
                size="large"
                className="w-full"
                style={{
                  borderRadius: "6px",
                  borderColor: "#d1d5db",
                  fontSize: "14px",
                }}
                onChange={(e) => setValue("phoneNumber", e.target.value)}
              />
              {errors.phoneNumber && <span className="text-red-500 text-xs mt-1">{errors.phoneNumber.message}</span>}
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <Input.Password
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                placeholder="••••••••••••"
                size="large"
                className="w-full"
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                style={{
                  borderRadius: "6px",
                  borderColor: "#d1d5db",
                  fontSize: "14px",
                }}
                onChange={(e) => setValue("password", e.target.value)}
              />
              {errors.password && <span className="text-red-500 text-xs mt-1">{errors.password.message}</span>}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Confirm Password</label>
              <Input.Password
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) => value === password || "Passwords do not match",
                })}
                placeholder="Confirm password"
                size="large"
                className="w-full"
                iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                style={{
                  borderRadius: "6px",
                  borderColor: "#d1d5db",
                  fontSize: "14px",
                }}
                onChange={(e) => setValue("confirmPassword", e.target.value)}
              />
              {errors.confirmPassword && (
                <span className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</span>
              )}
            </div>

            {/* Register Button */}
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              className="w-full mt-6"
              style={{
                backgroundColor: "#374151",
                borderColor: "#374151",
                borderRadius: "6px",
                height: "48px",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              Register Now
            </Button>
          </form>

          {/* Login Link */}
          <div className="text-center mt-8">
            <span className="text-gray-600 text-sm">
              {"Already have an account? "}
              <a href="/login" className="text-red-500 hover:text-red-600 transition-colors font-medium">
                Login Now
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
