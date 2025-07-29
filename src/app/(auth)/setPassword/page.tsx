"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { Input, Button } from "antd"
import { useRouter } from "next/navigation"

interface CreatePasswordFormData {
  password: string
  confirmPassword: string
}

export default function CreatePasswordPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm<CreatePasswordFormData>({
    mode: "onChange",
  })

  const password = watch("password")

  const onSubmit = (data: CreatePasswordFormData) => {
    setIsLoading(true)
    console.log("Create password data:", data)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      console.log("Password created successfully")
      // Navigate to login or success page
      router.push("/login")
    }, 1000)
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

        {/* Create Password Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-slate-700 mb-3">Create Password</h1>
            <p className="text-gray-500 text-sm leading-relaxed">
              Must be remember the
              <br />
              password for your next login
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <Input
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                    message: "Password must contain uppercase, lowercase and number",
                  },
                })}
                type="password"
                placeholder="Password"
                size="large"
                className="w-full"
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
              <Input
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) => value === password || "Passwords do not match",
                })}
                type="password"
                placeholder="Confirm Password"
                size="large"
                className="w-full"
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

            {/* Submit Button */}
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              className="w-full mt-8"
              loading={isLoading}
              style={{
                backgroundColor: "#374151",
                borderColor: "#374151",
                borderRadius: "6px",
                height: "48px",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              Submit Now
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
