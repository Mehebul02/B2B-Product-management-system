"use client"

import React, { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { Input, Button } from "antd"
import logo from "@/assets/logo/MM Engineering Services logo EDIT 1.png"
import LegalAgreementModal from "./AgreeMentModal"
import Image from "next/image"


interface FormData {
  companyName: string
  companyEmail: string
  companyNumber: string
  password: string
  confirmPassword: string
}

const BusinessRegistration1: React.FC = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>()

  const [modalVisible, setModalVisible] = useState(false)

  const onSubmit = (data: FormData) => {
    console.log("Form data:", data)
    setModalVisible(true)
  }

  const handleCreateAccount = () => {
    // Final action after agreeing to terms & NDA
    setModalVisible(false)
    alert("Account successfully created!")
    // You can also redirect or send data to backend here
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
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-2">
          Business Account Registration
        </h2>
        <p className="text-gray-400 text-sm text-center mb-6">
          Register for exclusive B2B access to our pricing portal, technical resources, and dedicated support.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-white font-semibold text-sm">Business Info</label>
          </div>

          {/* Company Name */}
          <div>
            <label className="text-white text-sm">Company Name</label>
            <Controller
              name="companyName"
              control={control}
              rules={{ required: "Company name is required" }}
              render={({ field }) => (
                <Input {...field} placeholder="Company name" className="mt-1 rounded-md" />
              )}
            />
            {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName.message}</p>}
          </div>

          {/* Company Email */}
          <div>
            <label className="text-white text-sm">Company Email</label>
            <Controller
              name="companyEmail"
              control={control}
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              }}
              render={({ field }) => (
                <Input {...field} placeholder="Company your email" className="mt-1 rounded-md" />
              )}
            />
            {errors.companyEmail && <p className="text-red-500 text-xs mt-1">{errors.companyEmail.message}</p>}
          </div>

          {/* Company Number */}
          <div>
            <label className="text-white text-sm">Company Number</label>
            <Controller
              name="companyNumber"
              control={control}
              rules={{
                required: "Company number is required",
              }}
              render={({ field }) => (
                <Input {...field} placeholder="Company number" className="mt-1 rounded-md" />
              )}
            />
            {errors.companyNumber && <p className="text-red-500 text-xs mt-1">{errors.companyNumber.message}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="text-white text-sm">Password</label>
            <Controller
              name="password"
              control={control}
              rules={{ required: "Password is required" }}
              render={({ field }) => (
                <Input.Password {...field} placeholder="Password" className="mt-1 rounded-md" />
              )}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-white text-sm">Confirm Password</label>
            <Controller
              name="confirmPassword"
              control={control}
              rules={{ required: "Confirm password is required" }}
              render={({ field }) => (
                <Input.Password {...field} placeholder="Confirm password" className="mt-1 rounded-md" />
              )}
            />
            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
          </div>

          {/* Submit Button */}
          <Button
            htmlType="submit"
            className="bg-yellow-400 hover:bg-yellow-500 w-full font-semibold text-black mt-4"
            size="large"
          >
            Submit
          </Button>

          {/* Login Link */}
          <p className="text-center text-sm text-white mt-3">
            Already have an account?{" "}
            <a href="/login" className="text-yellow-400 font-medium">
              Login Now
            </a>
          </p>
        </form>
      </div>

      {/* Legal Modal */}
      <LegalAgreementModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onCreateAccount={handleCreateAccount}
      />

      {/* Background Shape */}
      <div
        className="absolute bottom-0 w-full h-80 bg-[#1D232A] z-0"
        style={{
          clipPath: "polygon(0 100%, 100% 40%, 100% 100%)",
        }}
      ></div>
    </div>
  )
}

export default BusinessRegistration1
