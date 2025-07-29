"use client"

import { useForm, Controller } from "react-hook-form"
import { Input, Button } from "antd"

interface ShippingFormData {
  country: string
  stateProvinceRegion: string
  city: string
  addressLine1: string
  addressLine2: string
  deliveryPreference: string
  phoneNumber: string
  countyState: string
  postalCode: string
}

export default function ShippingAddressesTab() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ShippingFormData>({
    defaultValues: {
      country: "",
      stateProvinceRegion: "",
      city: "",
      addressLine1: "",
      addressLine2: "",
      deliveryPreference: "",
      phoneNumber: "",
      countyState: "",
      postalCode: "",
    },
  })

  const onSubmit = (data: ShippingFormData) => {
    console.log("Form submitted:", data)
    // Handle form submission here
  }

  const inputStyle = {
    backgroundColor: "#f5f5f5",
    border: "1px solid #d9d9d9",
    borderRadius: "6px",
  }

  return (
    <div className="bg-white rounded-lg px-8 py-6 shadow-2xl max-w-8xl mx-auto font-roboto">
      {/* Header */}
      <h1 className="text-[32px] font-bold text-center text-gray-900 mb-8">Shipping Addresses</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Country */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">Country</label>
          <Controller
            name="country"
            control={control}
            rules={{ required: "Country is required" }}
            render={({ field }) => (
              <Input {...field} placeholder="United Arab Emirates" size="large" className="w-full" style={inputStyle} />
            )}
          />
          {errors.country && <span className="text-red-500 text-xs">{errors.country.message}</span>}
        </div>

        {/* State-Province/Region */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">State-Province/Region</label>
          <Controller
            name="stateProvinceRegion"
            control={control}
            rules={{ required: "State-Province/Region is required" }}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="New Lane West Yorkshire"
                size="large"
                className="w-full"
                style={inputStyle}
              />
            )}
          />
          {errors.stateProvinceRegion && (
            <span className="text-red-500 text-xs">{errors.stateProvinceRegion.message}</span>
          )}
        </div>

        {/* City */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">City</label>
          <Controller
            name="city"
            control={control}
            rules={{ required: "City is required" }}
            render={({ field }) => (
              <Input {...field} placeholder="Bradford" size="large" className="w-full" style={inputStyle} />
            )}
          />
          {errors.city && <span className="text-red-500 text-xs">{errors.city.message}</span>}
        </div>

        {/* Address Line 1 */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">Address Line 1</label>
          <Controller
            name="addressLine1"
            control={control}
            rules={{ required: "Address Line 1 is required" }}
            render={({ field }) => (
              <Input {...field} placeholder="Bradford" size="large" className="w-full" style={inputStyle} />
            )}
          />
          {errors.addressLine1 && <span className="text-red-500 text-xs">{errors.addressLine1.message}</span>}
        </div>

        {/* Address Line 2 */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">Address Line 2</label>
          <Controller
            name="addressLine2"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Bradford" size="large" className="w-full" style={inputStyle} />
            )}
          />
        </div>

        {/* Delivery Preference */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">Delivery Preference</label>
          <Controller
            name="deliveryPreference"
            control={control}
            rules={{ required: "Delivery Preference is required" }}
            render={({ field }) => (
              <Input {...field} placeholder="Abcdef" size="large" className="w-full" style={inputStyle} />
            )}
          />
          {errors.deliveryPreference && (
            <span className="text-red-500 text-xs">{errors.deliveryPreference.message}</span>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">Phone Number</label>
          <Controller
            name="phoneNumber"
            control={control}
            rules={{ required: "Phone Number is required" }}
            render={({ field }) => (
              <Input {...field} placeholder="6326526266" size="large" className="w-full" style={inputStyle} />
            )}
          />
          {errors.phoneNumber && <span className="text-red-500 text-xs">{errors.phoneNumber.message}</span>}
        </div>

        {/* County/State */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">County/State</label>
          <Controller
            name="countyState"
            control={control}
            rules={{ required: "County/State is required" }}
            render={({ field }) => (
              <Input {...field} placeholder="UK" size="large" className="w-full" style={inputStyle} />
            )}
          />
          {errors.countyState && <span className="text-red-500 text-xs">{errors.countyState.message}</span>}
        </div>

        {/* Postal Code */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">Postal Code</label>
          <Controller
            name="postalCode"
            control={control}
            rules={{ required: "Postal Code is required" }}
            render={({ field }) => (
              <Input {...field} placeholder="BD48BX" size="large" className="w-full" style={inputStyle} />
            )}
          />
          {errors.postalCode && <span className="text-red-500 text-xs">{errors.postalCode.message}</span>}
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            className="bg-gray-800 hover:!bg-[#45546d] border-gray-800 hover:border-gray-900"
            style={{
              backgroundColor: "#374151",
              borderColor: "#374151",
              borderRadius: "6px",
              fontWeight: 500,
              paddingLeft: "24px",
              paddingRight: "24px",
            }}
          >
            Add Address
          </Button>
        </div>
      </form>
    </div>
  )
}
