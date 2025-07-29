"use client"

import { useForm, Controller } from "react-hook-form"
import { Input, Button, Checkbox, Select } from "antd"
import { InfoCircleOutlined } from "@ant-design/icons"

const { Option } = Select

interface BillingFormData {
  accountsPayableContact: string
  emailAddress: string
  phoneNumber: string
  paymentTerms: string
  creditLimit: string
  paymentType: string
  shippingResponsibility: string
  shippingServiceType: string
  sameAsRegisteredBusiness: boolean
}

export default function CompanyBillingTab() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BillingFormData>({
    defaultValues: {
      accountsPayableContact: "",
      emailAddress: "",
      phoneNumber: "",
      paymentTerms: "",
      creditLimit: "",
      paymentType: "Wire Transfer",
      shippingResponsibility: "DAP - Delivered at Place",
      shippingServiceType: "Express",
      sameAsRegisteredBusiness: false,
    },
  })

  const onSubmit = (data: BillingFormData) => {
    console.log("Form submitted:", data)
    // Handle form submission here
  }

  const inputStyle = {
    backgroundColor: "#f5f5f5",
    border: "1px solid #d9d9d9",
    borderRadius: "6px",
  }

  const selectStyle = {
    backgroundColor: "#f5f5f5",
  }

  return (
    <div className="bg-white rounded-lg px-8 py-6 shadow-2xl max-w-8xl mx-auto font-roboto">
      {/* Header */}
      <h1 className="text-[32px] font-bold text-center text-gray-900 mb-8 font-roboto">Billing Information</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Billing Details Section */}
        <div className="flex justify-between items-center mb-6 font-roboto">
          <h2 className="text-[22px] font-semibold text-gray-900 flex items-center">
            <span className="w-1 h-1 text-[22px] bg-black rounded-full mr-2"></span>
            Billing Details
          </h2>
          <Controller
            name="sameAsRegisteredBusiness"
            control={control}
            render={({ field }) => (
              <Checkbox {...field} checked={field.value} className="text-[16px]">
                Same as registered business
              </Checkbox>
            )}
          />
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Accounts Payable Contact */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Accounts Payable Contact</label>
            <Controller
              name="accountsPayableContact"
              control={control}
              rules={{ required: "Accounts Payable Contact is required" }}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="Accounts Payable Contact"
                  size="large"
                  className="w-full"
                  style={inputStyle}
                />
              )}
            />
            {errors.accountsPayableContact && (
              <span className="text-red-500 text-xs">{errors.accountsPayableContact.message}</span>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Email Address</label>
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
                  placeholder="fedgfysqdhk055@gmail.com"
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
            <label className="block text-xs font-medium text-gray-700 mb-2">Phone Number</label>
            <Controller
              name="phoneNumber"
              control={control}
              rules={{ required: "Phone Number is required" }}
              render={({ field }) => (
                <Input {...field} placeholder="07656344665" size="large" className="w-full" style={inputStyle} />
              )}
            />
            {errors.phoneNumber && <span className="text-red-500 text-xs">{errors.phoneNumber.message}</span>}
          </div>

          {/* Payment Terms */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Payment Terms</label>
            <Controller
              name="paymentTerms"
              control={control}
              rules={{ required: "Payment Terms is required" }}
              render={({ field }) => (
                <Input {...field} placeholder="30/60/90/120 Days" size="large" className="w-full" style={inputStyle} />
              )}
            />
            {errors.paymentTerms && <span className="text-red-500 text-xs">{errors.paymentTerms.message}</span>}
          </div>

          {/* Credit Limit */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Credit Limit</label>
            <Controller
              name="creditLimit"
              control={control}
              rules={{ required: "Credit Limit is required" }}
              render={({ field }) => (
                <Input {...field} placeholder="£50000" size="large" className="w-full" style={inputStyle} />
              )}
            />
            {errors.creditLimit && <span className="text-red-500 text-xs">{errors.creditLimit.message}</span>}
          </div>

          {/* Payment Type */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Payment Type</label>
            <Controller
              name="paymentType"
              control={control}
              rules={{ required: "Payment Type is required" }}
              render={({ field }) => (
                <Select
                  {...field}
                  size="large"
                  className="w-full"
                  style={selectStyle}
                  dropdownStyle={{ backgroundColor: "#f5f5f5" }}
                >
                  <Option value="Wire Transfer">Wire Transfer</Option>
                  <Option value="Credit Card">Credit Card</Option>
                  <Option value="Bank Transfer">Bank Transfer</Option>
                  <Option value="Check">Check</Option>
                </Select>
              )}
            />
            {errors.paymentType && <span className="text-red-500 text-xs">{errors.paymentType.message}</span>}
          </div>

          {/* Shipping Responsibility */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Shipping Responsibility</label>
            <Controller
              name="shippingResponsibility"
              control={control}
              rules={{ required: "Shipping Responsibility is required" }}
              render={({ field }) => (
                <Select
                  {...field}
                  size="large"
                  className="w-full"
                  style={selectStyle}
                  dropdownStyle={{ backgroundColor: "#f5f5f5" }}
                >
                  <Option value="DAP - Delivered at Place">DAP - Delivered at Place</Option>
                  <Option value="DDP - Delivered Duty Paid">DDP - Delivered Duty Paid</Option>
                  <Option value="FOB - Free on Board">FOB - Free on Board</Option>
                  <Option value="CIF - Cost, Insurance, and Freight">CIF - Cost, Insurance, and Freight</Option>
                </Select>
              )}
            />
            {errors.shippingResponsibility && (
              <span className="text-red-500 text-xs">{errors.shippingResponsibility.message}</span>
            )}
          </div>

          {/* Shipping Service Type */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Shipping Service Type</label>
            <Controller
              name="shippingServiceType"
              control={control}
              rules={{ required: "Shipping Service Type is required" }}
              render={({ field }) => (
                <Select
                  {...field}
                  size="large"
                  className="w-full"
                  style={selectStyle}
                  dropdownStyle={{ backgroundColor: "#f5f5f5" }}
                >
                  <Option value="Express">Express</Option>
                  <Option value="Standard">Standard</Option>
                  <Option value="Economy">Economy</Option>
                  <Option value="Overnight">Overnight</Option>
                </Select>
              )}
            />
            {errors.shippingServiceType && (
              <span className="text-red-500 text-xs">{errors.shippingServiceType.message}</span>
            )}
          </div>
        </div>

        {/* Payment Conditions Info */}
        <div className="mt-6 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-center">
            <InfoCircleOutlined className="text-blue-500 mr-2" />
            <span className="text-[16px] text-gray-700">
              <span className="font-medium">Payment Conditions:</span>{" "}
              <span className="text-blue-600">Advance Payment</span>
            </span>
          </div>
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
            Add Information
          </Button>
        </div>
      </form>
    </div>
  )
}
