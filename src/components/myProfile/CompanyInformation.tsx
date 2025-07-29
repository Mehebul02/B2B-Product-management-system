"use client"

import { useForm, Controller } from "react-hook-form"
import { Input, Button } from "antd"

interface CompanyFormData {
  // Basic Company Information
  companyName: string
  companyRegistrationNumber: string
  vatNumber: string
  eoriNumber: string

  // Registered Business Address
  registeredCompanyName: string
  addressLine1: string
  addressLine2: string
  city: string
  countyState: string
  postalCode: string
  country: string

  // Primary Business Contact
  contactName: string
  emailAddress: string
  phoneNumber: string
  whatsappNumber: string
  website: string
  industry: string
  companySize: string
}

export default function CompanyInformation() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyFormData>({
    defaultValues: {
      companyName: "",
      companyRegistrationNumber: "",
      vatNumber: "",
      eoriNumber: "",
      registeredCompanyName: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      countyState: "",
      postalCode: "",
      country: "",
      contactName: "",
      emailAddress: "",
      phoneNumber: "",
      whatsappNumber: "",
      website: "",
      industry: "",
      companySize: "",
    },
  })

  const onSubmit = (data: CompanyFormData) => {
    console.log("Form submitted:", data)
    // Handle form submission here
  }

  const inputStyle = {
    backgroundColor: "#f5f5f5",
    border: "1px solid #d9d9d9",
    borderRadius: "6px",
  }

  return (
    <div className="bg-white rounded-lg px-8 py-6 shadow-2xl max-w-8xl mx-auto">
      {/* Header */}
      <h1 className="text-3xl font-roboto font-semibold text-center text-gray-900 mb-8">Company Information</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Basic Company Information Section */}
        <div>
          <h2 className="text-[22px] font-semibold text-gray-900 mb-4 flex items-center font-roboto">
            <span className="w-1 h-1 bg-black text-[22px] rounded-full mr-2"></span>
            Basic Company Information
          </h2>

          <div className="space-y-4">
            {/* Company Name */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto ">Company Name</label>
              <Controller
                name="companyName"
                control={control}
                rules={{ required: "Company Name is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="Company Name" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.companyName && <span className="text-red-500 text-xs">{errors.companyName.message}</span>}
            </div>

            {/* Company Registration Number */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Company Registration Number</label>
              <Controller
                name="companyRegistrationNumber"
                control={control}
                rules={{ required: "Company Registration Number is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Company Registration Number"
                    size="large"
                    className="w-full"
                    style={inputStyle}
                  />
                )}
              />
              {errors.companyRegistrationNumber && (
                <span className="text-red-500 text-xs">{errors.companyRegistrationNumber.message}</span>
              )}
            </div>

            {/* VAT Number */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">VAT Number</label>
              <Controller
                name="vatNumber"
                control={control}
                rules={{ required: "VAT Number is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="GB123456789" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.vatNumber && <span className="text-red-500 text-xs">{errors.vatNumber.message}</span>}
            </div>

            {/* EORI Number */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">EORI Number</label>
              <Controller
                name="eoriNumber"
                control={control}
                rules={{ required: "EORI Number is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="GB123456789000" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.eoriNumber && <span className="text-red-500 text-xs">{errors.eoriNumber.message}</span>}
            </div>
          </div>
        </div>

        {/* Registered Business Address Section */}
        <div>
          <h2 className="text-[22px] font-semibold text-gray-900 mb-4 flex items-center font-roboto">
            <span className="w-1 h-1 bg-black rounded-full mr-2"></span>
            Registered Business Address
          </h2>

          <div className="space-y-4">
            {/* Company Name */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Company Name</label>
              <Controller
                name="registeredCompanyName"
                control={control}
                rules={{ required: "Company Name is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="Company Name" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.registeredCompanyName && (
                <span className="text-red-500 text-xs">{errors.registeredCompanyName.message}</span>
              )}
            </div>

            {/* Address Line 1 */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Address Line 1</label>
              <Controller
                name="addressLine1"
                control={control}
                rules={{ required: "Address Line 1 is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="11 the old street road"
                    size="large"
                    className="w-full"
                    style={inputStyle}
                  />
                )}
              />
              {errors.addressLine1 && <span className="text-red-500 text-xs">{errors.addressLine1.message}</span>}
            </div>

            {/* Address Line 2 */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Address Line 2</label>
              <Controller
                name="addressLine2"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Flat 2 the old street road"
                    size="large"
                    className="w-full"
                    style={inputStyle}
                  />
                )}
              />
            </div>

            {/* City */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">City</label>
              <Controller
                name="city"
                control={control}
                rules={{ required: "City is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="Harlow" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.city && <span className="text-red-500 text-xs">{errors.city.message}</span>}
            </div>

            {/* County/State */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">County/State</label>
              <Controller
                name="countyState"
                control={control}
                rules={{ required: "County/State is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="ENGLAND" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.countyState && <span className="text-red-500 text-xs">{errors.countyState.message}</span>}
            </div>

            {/* Postal Code */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Postal Code</label>
              <Controller
                name="postalCode"
                control={control}
                rules={{ required: "Postal Code is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="EN10 6EX" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.postalCode && <span className="text-red-500 text-xs">{errors.postalCode.message}</span>}
            </div>

            {/* Country */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Country</label>
              <Controller
                name="country"
                control={control}
                rules={{ required: "Country is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="ENGLAND" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.country && <span className="text-red-500 text-xs">{errors.country.message}</span>}
            </div>
          </div>
        </div>

        {/* Primary Business Contact Section */}
        <div>
          <h2 className="text-[22px] font-semibold text-gray-900 mb-4 flex items-center font-roboto">
            <span className="w-1 h-1 bg-black rounded-full mr-2"></span>
            Primary Business Contact
          </h2>

          <div className="space-y-4">
            {/* Contact Name */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Contact Name</label>
              <Controller
                name="contactName"
                control={control}
                rules={{ required: "Contact Name is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="Contact Name" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.contactName && <span className="text-red-500 text-xs">{errors.contactName.message}</span>}
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Email Address</label>
              <Controller
                name="emailAddress"
                control={control}
                rules={{
                  required: "Email Address is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="contact@companyname.co.uk"
                    size="large"
                    className="w-full"
                    style={inputStyle}
                  />
                )}
              />
              {errors.emailAddress && <span className="text-red-500 text-xs">{errors.emailAddress.message}</span>}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Phone Number</label>
              <Controller
                name="phoneNumber"
                control={control}
                rules={{ required: "Phone Number is required" }}
                render={({ field }) => (
                  <Input {...field} placeholder="01279 123456" size="large" className="w-full" style={inputStyle} />
                )}
              />
              {errors.phoneNumber && <span className="text-red-500 text-xs">{errors.phoneNumber.message}</span>}
            </div>

            {/* WhatsApp Number */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">WhatsApp Number</label>
              <Controller
                name="whatsappNumber"
                control={control}
                render={({ field }) => (
                  <Input {...field} placeholder="07123456789" size="large" className="w-full" style={inputStyle} />
                )}
              />
            </div>

            {/* Website */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Website</label>
              <Controller
                name="website"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="www.companyname.co.uk"
                    size="large"
                    className="w-full"
                    style={inputStyle}
                  />
                )}
              />
            </div>

            {/* Industry */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Industry</label>
              <Controller
                name="industry"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Freight Forwarding Services Ltd"
                    size="large"
                    className="w-full"
                    style={inputStyle}
                  />
                )}
              />
            </div>

            {/* Company Size */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-2 font-roboto">Company Size</label>
              <Controller
                name="companySize"
                control={control}
                render={({ field }) => (
                  <Input {...field} placeholder="Medium" size="large" className="w-full" style={inputStyle} />
                )}
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            className="bg-gray-800 hover:!bg-[#45546d] border-gray-800 hover:border-gray-900 font-roboto"
            style={{
              backgroundColor: "#374151",
              borderColor: "#374151",
              borderRadius: "6px",
              fontWeight: 500,
              paddingLeft: "24px",
              paddingRight: "24px",
            }}
          >
            Update
          </Button>
        </div>
      </form>
    </div>
  )
}
