"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useForm, Controller } from "react-hook-form"
import { Button } from "antd"
// import { useRouter } from "next/navigation"

interface VerifyCodeFormData {
  digit0: string
  digit1: string
  digit2: string
  digit3: string
  digit4: string
  digit5: string
}

export default function VerifyCodePage() {
  const [isLoading, setIsLoading] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
//   const router = useRouter()

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<VerifyCodeFormData>({
    mode: "onChange",
    defaultValues: {
      digit0: "",
      digit1: "",
      digit2: "",
      digit3: "",
      digit4: "",
      digit5: "",
    },
  })

  const watchedValues = watch()
  const allDigits = Object.values(watchedValues)
  const isFormComplete = allDigits.every((digit) => digit !== "") && allDigits.length === 6

  const handleInputChange = (index: number, value: string, onChange: (value: string) => void) => {
    if (value.length > 1) return // Prevent multiple characters

    onChange(value)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === "Backspace" && !allDigits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData("text").slice(0, 6)

    for (let i = 0; i < pastedData.length && i < 6; i++) {
      if (/^\d$/.test(pastedData[i])) {
        setValue(`digit${i}` as keyof VerifyCodeFormData, pastedData[i])
      }
    }

    // Focus the next empty input or the last input
    const nextEmptyIndex = pastedData.length < 6 ? pastedData.length : 5
    setTimeout(() => {
      inputRefs.current[nextEmptyIndex]?.focus()
    }, 0)
  }

  const onSubmit = (data: VerifyCodeFormData) => {
    const verificationCode = Object.values(data).join("")
    setIsLoading(true)
    console.log("Verification code:", verificationCode)

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      // Navigate to next step or show success
      console.log("Code verified successfully")
    }, 1000)
  }

  const handleResendCode = () => {
    console.log("Resending verification code...")
    // Clear all inputs
    Object.keys(watchedValues).forEach((key) => {
      setValue(key as keyof VerifyCodeFormData, "")
    })
    // Focus first input
    inputRefs.current[0]?.focus()
  }

  const digitFields = [
    { name: "digit0" as const, index: 0 },
    { name: "digit1" as const, index: 1 },
    { name: "digit2" as const, index: 2 },
    { name: "digit3" as const, index: 3 },
    { name: "digit4" as const, index: 4 },
    { name: "digit5" as const, index: 5 },
  ]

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

        {/* Verification Form */}
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-slate-700 mb-3">Enter Verification Code</h1>
            <p className="text-gray-500 text-sm leading-relaxed">
              We have sended six digits code on your
              <br />
              email ****13@gmail.com
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Code Input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-4">Enter Code</label>
              <div className="flex justify-between gap-2">
                {digitFields.map(({ name, index }) => (
                  <Controller
                    key={name}
                    name={name}
                    control={control}
                    rules={{
                      required: "Required",
                      pattern: {
                        value: /^[0-9]$/,
                        message: "Must be a digit",
                      },
                    }}
                    render={({ field: { onChange, value } }) => (
                      <input
                        ref={(el) => {
                          inputRefs.current[index] = el
                        }}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={1}
                        value={value}
                        onChange={(e) => handleInputChange(index, e.target.value.replace(/\D/g, ""), onChange)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={handlePaste}
                        className="w-12 h-12 text-center text-lg font-semibold border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-700 focus:border-slate-700 transition-colors"
                        style={{
                          borderColor: "#d1d5db",
                        }}
                      />
                    )}
                  />
                ))}
              </div>
              {Object.values(errors).some((error) => error) && (
                <span className="text-red-500 text-xs mt-2 block">Please enter all 6 digits</span>
              )}
            </div>

            {/* Continue Button */}
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              className="w-full mt-8"
              loading={isLoading}
              disabled={!isFormComplete}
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

            {/* Resend Code Button */}
            <Button
              type="default"
              size="large"
              className="w-full"
              onClick={handleResendCode}
              disabled={isLoading}
              style={{
                borderColor: "#d1d5db",
                borderRadius: "6px",
                height: "48px",
                fontSize: "16px",
                fontWeight: "500",
                color: "#6b7280",
                backgroundColor: "transparent",
              }}
            >
              Resend Code
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
