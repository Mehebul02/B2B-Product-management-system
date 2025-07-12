// eslint-disable-next-line @typescript-eslint/consistent-type-definitions

"use client"

import { useForm, Controller } from "react-hook-form"
import {
  Typography,
  Input,
  Button,
  Form,
  Select,
  message,
} from "antd"

const { Title } = Typography
const { Option } = Select

// ✅ Define form data interfaces
interface PasswordFormData {
  currentPassword: string
  newPassword: string
  confirmNewPassword: string
}

interface PreferencesFormData {
  defaultCurrency: string
}

export default function AccountSettings() {
  const [formPassword] = Form.useForm()
  const [formPreferences] = Form.useForm()

  // ✅ useForm with typed generic
  const {
    control: passwordControl,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    reset: resetPasswordForm,
    watch,
  } = useForm<PasswordFormData>({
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
  } = useForm<PreferencesFormData>({
    defaultValues: {
      defaultCurrency: "USD",
    },
  })

  // ✅ Type-safe handlers
  const onSubmitPassword = (data: PasswordFormData) => {
    console.log("Password Change Data:", data)
    message.success("Password changed successfully!")
    resetPasswordForm()
  }

  const onSubmitPreferences = (data: PreferencesFormData) => {
    console.log("Preferences Data:", data)
    message.success("Preferences updated successfully!")
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fff", padding: "40px 20px" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <Title level={2} style={{ textAlign: "center", marginBottom: 40 }}>
          Account Settings
        </Title>

        {/* Password & Security Section */}
        <div style={{ marginBottom: 60 }}>
          <Title level={4}>• Password & Security</Title>
          <Form form={formPassword} layout="vertical" onFinish={handlePasswordSubmit(onSubmitPassword)}>
            <Form.Item>
              <Controller
                name="currentPassword"
                control={passwordControl}
                rules={{ required: "Current password is required" }}
                render={({ field }) => (
                  <Form.Item
                    label="Current Password"
                    validateStatus={passwordErrors.currentPassword ? "error" : ""}
                    help={passwordErrors.currentPassword?.message}
                  >
                    <Input.Password placeholder="Current Password*" {...field} />
                  </Form.Item>
                )}
              />
            </Form.Item>

            <Form.Item>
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
                  <Form.Item
                    label="New Password"
                    validateStatus={passwordErrors.newPassword ? "error" : ""}
                    help={passwordErrors.newPassword?.message}
                  >
                    <Input.Password placeholder="New Password*" {...field} />
                  </Form.Item>
                )}
              />
            </Form.Item>

            <Form.Item>
              <Controller
                name="confirmNewPassword"
                control={passwordControl}
                rules={{
                  required: "Confirm new password is required",
                  validate: (value) =>
                    value === newPassword || "Passwords do not match",
                }}
                render={({ field }) => (
                  <Form.Item
                    label="Confirm New Password"
                    validateStatus={passwordErrors.confirmNewPassword ? "error" : ""}
                    help={passwordErrors.confirmNewPassword?.message}
                  >
                    <Input.Password placeholder="Confirm New Password*" {...field} />
                  </Form.Item>
                )}
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Change Password
              </Button>
            </Form.Item>
          </Form>
        </div>

        {/* Portal Preferences Section */}
        <div>
          <Title level={4}>• Portal Preferences</Title>
          <Form form={formPreferences} layout="vertical" onFinish={handlePreferencesSubmit(onSubmitPreferences)}>
            <Form.Item>
              <Controller
                name="defaultCurrency"
                control={preferencesControl}
                rules={{ required: "Default currency is required" }}
                render={({ field }) => (
                  <Form.Item
                    label="Default Currency"
                    validateStatus={preferencesErrors.defaultCurrency ? "error" : ""}
                    help={preferencesErrors.defaultCurrency?.message}
                  >
                    <Select
                      defaultValue={field.value}
                      onChange={(value) => {
                        field.onChange(value)
                        handlePreferencesSubmit(onSubmitPreferences)()
                      }}
                      style={{ width: 240 }}
                    >
                      <Option value="USD">USD</Option>
                      <Option value="EUR">EUR</Option>
                      <Option value="GBP">GBP</Option>
                      {/* Add more currencies if needed */}
                    </Select>
                  </Form.Item>
                )}
              />
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  )
}
