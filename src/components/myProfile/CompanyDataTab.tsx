"use client"

import { useForm, Controller } from "react-hook-form"
import { Input, Button, Checkbox } from "antd"

interface BillingFormData {
  accountsPayableContact: string
  emailAddress: string
  phoneNumber: string
  paymentTerms: string
  creditLimit: string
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
      sameAsRegisteredBusiness: false,
    },
  })

  const onSubmit = (data: BillingFormData) => {
    console.log("Form submitted:", data)
    // Handle form submission here
  }

  return (
    <div className="bg-white rounded-lg px-24 pb-10 shadow-lg">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-8">Billing Information</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Billing Details Section */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <span className="mr-2">•</span>
              Billing Details
            </h2>
            <Controller
              name="sameAsRegisteredBusiness"
              control={control}
              render={({ field }) => (
                <Checkbox {...field} checked={field.value}>
                  Same as registered business
                </Checkbox>
              )}
            />
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            {/* Accounts Payable Contact */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Accounts Payable Contact</label>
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
                    style={{
                      backgroundColor: "#f5f5f5",
                      border: "1px solid #d9d9d9",
                      borderRadius: "6px",
                    }}
                  />
                )}
              />
              {errors.accountsPayableContact && (
                <span className="text-red-500 text-sm">{errors.accountsPayableContact.message}</span>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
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
                    style={{
                      backgroundColor: "#f5f5f5",
                      border: "1px solid #d9d9d9",
                      borderRadius: "6px",
                    }}
                  />
                )}
              />
              {errors.emailAddress && <span className="text-red-500 text-sm">{errors.emailAddress.message}</span>}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <Controller
                name="phoneNumber"
                control={control}
                rules={{ required: "Phone Number is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="2656634665"
                    size="large"
                    className="w-full"
                    style={{
                      backgroundColor: "#f5f5f5",
                      border: "1px solid #d9d9d9",
                      borderRadius: "6px",
                    }}
                  />
                )}
              />
              {errors.phoneNumber && <span className="text-red-500 text-sm">{errors.phoneNumber.message}</span>}
            </div>

            {/* Payment Terms */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Terms</label>
              <Controller
                name="paymentTerms"
                control={control}
                rules={{ required: "Payment Terms is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="66555656365265"
                    size="large"
                    className="w-full"
                    style={{
                      backgroundColor: "#f5f5f5",
                      border: "1px solid #d9d9d9",
                      borderRadius: "6px",
                    }}
                  />
                )}
              />
              {errors.paymentTerms && <span className="text-red-500 text-sm">{errors.paymentTerms.message}</span>}
            </div>

            {/* Credit Limit */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Credit Limit</label>
              <Controller
                name="creditLimit"
                control={control}
                rules={{ required: "Credit Limit is required" }}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="$52656"
                    size="large"
                    className="w-full"
                    style={{
                      backgroundColor: "#f5f5f5",
                      border: "1px solid #d9d9d9",
                      borderRadius: "6px",
                    }}
                  />
                )}
              />
              {errors.creditLimit && <span className="text-red-500 text-sm">{errors.creditLimit.message}</span>}
            </div>
          </div>

          {/* Submit Button */}
          <div className="mt-8">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              className="bg-gray-800 hover:bg-gray-900 border-gray-800 hover:border-gray-900"
              style={{
                backgroundColor: "#374151",
                borderColor: "#374151",
                borderRadius: "6px",
                fontWeight: 500,
              }}
            >
              Add Information
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
