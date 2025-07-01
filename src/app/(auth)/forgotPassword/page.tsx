"use client"

import { useForm } from "react-hook-form"
import { Input, Button } from "antd"

interface ForgotPasswordFormData {
  email: string
}

export default function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ForgotPasswordFormData>()

  const onSubmit = (data: ForgotPasswordFormData) => {
    console.log("Forgot password data:", data)
    // Handle forgot password logic here
  }

  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      {/* Diagonal background element */}
      <div
        className="absolute bottom-0 right-0 w-full h-80 bg-slate-700"
        style={{
          clipPath: "polygon(0 100%, 100% 30%, 100% 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Logo */}
        <div className="mb-16">
          <div className="flex items-center justify-center">
            <div className="w-16 h-16 bg-red-600 rounded-sm flex items-center justify-center mr-3">
              <span className="text-white font-bold text-2xl">MJI</span>
            </div>
            <div className="text-slate-700">
              <div className="text-lg font-bold tracking-wide">ENGINEERING</div>
              <div className="text-lg font-bold tracking-wide">SERVICES</div>
              <div className="text-xs text-gray-500 mt-1">Excellence. Our Priority</div>
            </div>
          </div>
        </div>

        {/* Forgot Password Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-slate-700 mb-2">Forget Your Password?</h1>
            <p className="text-gray-500 text-sm">Enter your email to reset it!</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
                placeholder="Enter your mail"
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

            {/* Continue Button */}
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              className="w-full mt-8"
              style={{
                backgroundColor: "#374151",
                borderColor: "#374151",
                borderRadius: "6px",
                height: "48px",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              Continue
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
