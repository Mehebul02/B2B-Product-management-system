"use client"

import React from "react"
import { useForm, Controller } from "react-hook-form"
import logo from "@/assets/logo/MM Engineering Services logo EDIT 1.png";
import { Input, Button } from "antd"
import Image from "next/image";

interface FormData {
  name: string
  email: string
  phone: string
}

const BusinessRegistration: React.FC = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>()

  const onSubmit = (data: FormData) => {
    console.log(data)
    alert("Form submitted successfully!")
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Top Logo */}
      <div className="text-center mb-6">
        <h1 className="text-xl font-bold text-blue-900 tracking-wide">MMCONNECT</h1>
        <Image src={logo.src} alt="Company Logo" className="mx-auto h-12 mt-2" width={160} height={60} />
      </div>

      {/* Form Container */}
      <div className="bg-[#151B25] rounded-lg p-8 sm:p-10 w-full max-w-md shadow-lg z-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-2 font-roboto">
          Business Account Registration
        </h2>
        <p className="text-gray-400 text-sm text-center mb-6 font-roboto">
          Register for exclusive B2B access to our pricing portal, technical resources, and dedicated support.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-white font-semibold text-md">Personal Info</label>
          </div>

          {/* Name */}
          <div className="font-roboto">
            <label className="text-white text-sm font-roboto">Name</label>
            <Controller
              name="name"
              control={control}
              rules={{ required: "Name is required" }}
              render={({ field }) => (
                <Input {...field} placeholder="Your name" className="mt-1 rounded-md" />
              )}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div className="font-roboto">
            <label className="text-white text-sm font-roboto">Email</label>
            <Controller
              name="email"
              control={control}
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              }}
              render={({ field }) => (
                <Input {...field} placeholder="Enter your email" className="mt-1 rounded-md" />
              )}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          {/* Phone Number */}
          <div className="font-roboto">
            <label className="text-white text-sm">Phone Number</label>
            <Controller
              name="phone"
              control={control}
              rules={{
                required: "Phone number is required",
              }}
              render={({ field }) => (
                <Input {...field} placeholder="Enter number" className="mt-1 rounded-md" />
              )}
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
          </div>

          {/* Submit Button */}
           <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        className="w-full mt-4"
                        style={{
                          backgroundColor: "#FFD02C",
                          borderColor: "#FFD02C",
                          color: "#000",
                          borderRadius: "6px",
                          height: "48px",
                          fontSize: "16px",
                          fontWeight: "600",
                          fontFamily:"Roboto"
                        }}
                      >
                        Continue
                      </Button>
        

          {/* Login Link */}
          <p className="text-center text-sm text-white mt-3 font-roboto">
            Already have an account?{" "}
            <a href="/login" className="text-yellow-400 font-medium">
              Login Now
            </a>
          </p>
        </form>
      </div>

      {/* Bottom Background Shape */}
      <div
        className="absolute bottom-0 w-full h-80 bg-[#1D232A] z-0"
        style={{
          clipPath: "polygon(0 100%, 100% 40%, 100% 100%)",
        }}
      ></div>
    </div>
  )
}

export default BusinessRegistration
