"use client"

import { useForm, Controller } from "react-hook-form"
import { Input, Button } from "antd"
import Image from "next/image"
import image1 from "@/assets/logo/MM Engineering Services logo EDIT 2.png"

interface PasswordFormData {
  password: string
  confirmPassword: string
}

export default function CreatePasswordForm() {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<PasswordFormData>({
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  const password = watch("password")

  const onSubmit = (data: PasswordFormData) => {
    console.log("Password form submitted:", data)
    // Handle password creation here
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
 

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Header */}
        <div className="mb-4 text-center">
          <h1 className="text-3xl font-bold text-[#001F5B] mb-4 font-roboto">MMCONNECT</h1>
          <Image src={image1} alt="Company Logo" width={160} height={60} />
        </div>

        {/* Form Card */}
        <div className="bg-gray-800 rounded-lg p-8 w-full max-w-md shadow-2xl">
          <div className="text-center mb-6 font-roboto">
            <h2 className="text-2xl font-semibold text-white mb-2">Create Password</h2>
            <p className="text-gray-400 text-sm">
              Must be remember the
              <br />
              password for your next login
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Password Field */}
            <div className="font-roboto">
              <label className="block text-white text-sm font-medium mb-2">Password</label>
              <Controller
                name="password"
                control={control}
                rules={{
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                }}
                render={({ field }) => (
                  <Input.Password
                    {...field}
                    placeholder="Password"
                    size="large"
                    className="w-full"
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                    }}
                  />
                )}
              />
              {errors.password && <span className="text-red-400 text-xs mt-1 block">{errors.password.message}</span>}
            </div>

            {/* Confirm Password Field */}
            <div className="font-roboto">
              <label className="block text-white text-sm font-medium mb-2">Confirm Password</label>
              <Controller
                name="confirmPassword"
                control={control}
                rules={{
                  required: "Please confirm your password",
                  validate: (value) => value === password || "Passwords do not match",
                }}
                render={({ field }) => (
                  <Input.Password
                    {...field}
                    placeholder="Confirm Password"
                    size="large"
                    className="w-full"
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                    }}
                  />
                )}
              />
              {errors.confirmPassword && (
                <span className="text-red-400 text-xs mt-1 block">{errors.confirmPassword.message}</span>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                className="h-12 text-base font-semibold rounded-lg"
                style={{
                  backgroundColor: "#fbbf24",
                  borderColor: "#fbbf24",
                  color: "#1f2937",
                  fontFamily: "Roboto",
                }}
              >
                Submit Now
              </Button>
            </div>
          </form>
        </div>
         <div
        className="absolute bottom-0 w-full h-80 bg-[#1D232A] z-0"
        style={{
          clipPath: "polygon(0 100%, 100% 40%, 100% 100%)",
        }}
      ></div>
      </div>
    </div>
  )
}
