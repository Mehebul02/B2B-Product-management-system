"use client"

import React from "react"

import { Modal, Button, Select } from "antd"
import { useForm, Controller } from "react-hook-form"

const { Option } = Select

interface UpdateDetailsFormData {
  status: string
}

interface UpdateDetailsModalProps {
  visible: boolean
  onCancel: () => void
  onSubmit: (values: UpdateDetailsFormData) => void
  initialStatus?: string
}

const UpdateDetailsModal: React.FC<UpdateDetailsModalProps> = ({ visible, onCancel, onSubmit, initialStatus }) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateDetailsFormData>({
    defaultValues: {
      status: initialStatus || "Active",
    },
  })

  React.useEffect(() => {
    if (visible) {
      reset({ status: initialStatus || "Active" })
    }
  }, [visible, initialStatus, reset])

  const handleFormSubmit = (data: UpdateDetailsFormData) => {
    onSubmit(data)
    onCancel() // Close modal after submission
  }

  const selectStyle = {
    backgroundColor: "#ffffff",
    border: "1px solid #d9d9d9",
    borderRadius: "6px",
  }

  return (
    <Modal
      title={<div className="text-center text-lg font-semibold text-gray-900 pb-2">Update details</div>}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={400}
      centered
      className="update-details-modal"
      styles={{
        header: {
          borderBottom: "none",
          paddingBottom: 0,
        },
        body: {
          paddingTop: 0,
        },
      }}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <Controller
            name="status"
            control={control}
            rules={{ required: "Status is required" }}
            render={({ field }) => (
              <Select
                {...field}
                size="large"
                className="w-full"
                style={selectStyle}
                dropdownStyle={{ backgroundColor: "#ffffff" }}
              >
                <Option value="Active">Active</Option>
                <Option value="Inactive">Inactive</Option>
              </Select>
            )}
          />
          {errors.status && <span className="text-red-500 text-xs">{errors.status.message}</span>}
        </div>

        <div className="pt-4">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            className="h-10 text-base font-medium rounded-lg"
            style={{
              backgroundColor: "#1f2937",
              borderColor: "#1f2937",
              color: "#ffffff",
            }}
          >
            Update
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default UpdateDetailsModal
