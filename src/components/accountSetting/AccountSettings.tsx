"use client"

import { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { Eye, EyeOff } from "lucide-react"

type PasswordFormInputs = {
  currentPassword: string
  newPassword: string
  confirmNewPassword: string
}

type PreferencesFormInputs = {
  defaultCurrency: string
}

export default function AccountSettingsPage() {
  const {
    control: passwordControl,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    reset: resetPasswordForm,
    watch,
  } = useForm<PasswordFormInputs>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
  })

  const newPassword = watch("newPassword")

  const {
    control: preferencesControl,
    handleSubmit: handlePreferencesSubmit,
    formState: { errors: preferencesErrors },
  } = useForm<PreferencesFormInputs>({
    defaultValues: {
      defaultCurrency: "USD",
    },
  })

  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const onSubmitPassword = (data: PasswordFormInputs) => {
    console.log("Password Change Data:", data)
    alert("Password change submitted successfully!")
    resetPasswordForm()
  }

  const onSubmitPreferences = (data: PreferencesFormInputs) => {
    console.log("Preferences Data:", data)
    alert("Preferences updated successfully!")
  }

  return (
    <div className="min-h-screen  ">
      <div className="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-center mb-10">Account Settings</h1>

        {/* Password & Security Section */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-6 flex items-center">
            <span className="mr-2 text-2xl">•</span> Password & Security
          </h2>
          <form onSubmit={handlePasswordSubmit(onSubmitPassword)} className="space-y-6">

            {/* Current Password */}
            <div>
              <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700">
                Current Password*
              </label>
              <div className="relative mt-1">
                <Controller
                  name="currentPassword"
                  control={passwordControl}
                  rules={{ required: "Current password is required" }}
                  render={({ field }) => (
                    <input
                      id="currentPassword"
                      type={showCurrentPassword ? "text" : "password"}
                      className="w-full border-b border-gray-300 focus:outline-none focus:border-blue-600 py-2 pr-10"
                      placeholder="Enter current password"
                      {...field}
                    />
                  )}
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 text-gray-500"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {passwordErrors.currentPassword && (
                <p className="text-red-500 text-sm mt-1">{passwordErrors.currentPassword.message}</p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700">
                New Password*
              </label>
              <div className="relative mt-1">
                <Controller
                  name="newPassword"
                  control={passwordControl}
                  rules={{
                    required: "New password is required",
                    minLength: {
                      value: 8,
                      message: "New password must be at least 8 characters",
                    },
                  }}
                  render={({ field }) => (
                    <input
                      id="newPassword"
                      type={showNewPassword ? "text" : "password"}
                      className="w-full border-b border-gray-300 focus:outline-none focus:border-blue-600 py-2 pr-10"
                      placeholder="Enter new password"
                      {...field}
                    />
                  )}
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 text-gray-500"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {passwordErrors.newPassword && (
                <p className="text-red-500 text-sm mt-1">{passwordErrors.newPassword.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmNewPassword" className="block text-sm font-medium text-gray-700">
                Confirm New Password*
              </label>
              <div className="relative mt-1">
                <Controller
                  name="confirmNewPassword"
                  control={passwordControl}
                  rules={{
                    required: "Please confirm your new password",
                    validate: (value) =>
                      value === newPassword || "Passwords do not match",
                  }}
                  render={({ field }) => (
                    <input
                      id="confirmNewPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      className="w-full border-b border-gray-300 focus:outline-none focus:border-blue-600 py-2 pr-10"
                      placeholder="Confirm new password"
                      {...field}
                    />
                  )}
                />
                <button
                  type="button"
                  className="absolute right-2 top-2 text-gray-500"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {passwordErrors.confirmNewPassword && (
                <p className="text-red-500 text-sm mt-1">{passwordErrors.confirmNewPassword.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
            >
              Change Password
            </button>
          </form>
        </div>

        {/* Portal Preferences Section */}
        <div>
          <h2 className="text-xl font-semibold mb-6 flex items-center">
            <span className="mr-2 text-2xl">•</span> Portal Preferences
          </h2>
          <form onSubmit={handlePreferencesSubmit(onSubmitPreferences)} className="space-y-6">
            <div>
              <label htmlFor="defaultCurrency" className="block text-sm font-medium text-gray-700">
                Default Currency
              </label>
              <Controller
                name="defaultCurrency"
                control={preferencesControl}
                rules={{ required: "Currency selection is required" }}
                render={({ field }) => (
                  <select
                    id="defaultCurrency"
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    {...field}
                    onChange={(e) => {
                      field.onChange(e.target.value)
                      handlePreferencesSubmit(onSubmitPreferences)()
                    }}
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                  </select>
                )}
              />
              {preferencesErrors.defaultCurrency && (
                <p className="text-red-500 text-sm mt-1">{preferencesErrors.defaultCurrency.message}</p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
