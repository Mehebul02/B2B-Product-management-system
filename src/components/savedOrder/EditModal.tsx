'use client'

import React from 'react'
import { Modal, Input, Button, Form } from 'antd'

interface EditInfoModalProps {
  visible: boolean
  onCancel: () => void
  onSubmit: (values: EditInfoFormData) => void
  initialValues?: Partial<EditInfoFormData>
}

interface EditInfoFormData {
  ourQuoteReference: string
  customerReference: string
  requestor: string
  currency: string
}

const EditInfoModal: React.FC<EditInfoModalProps> = ({
  visible,
  onCancel,
  onSubmit,
  initialValues
}) => {
  const [form] = Form.useForm()

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      onSubmit(values)
      form.resetFields()
    })
  }

  const handleCancel = () => {
    form.resetFields()
    onCancel()
  }

  return (
    <Modal
      title={
        <div className="text-center text-lg font-medium text-gray-800 pb-4">
          Edit Info
        </div>
      }
      open={visible}
      onCancel={handleCancel}
      footer={null}
      width={600}
      centered
      className="edit-info-modal"
      styles={{
        header: {
          borderBottom: 'none',
          paddingBottom: 0
        },
        body: {
          paddingTop: 0
        }
      }}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        className="space-y-4"
      >
        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            label={<span className="text-sm font-medium text-gray-700">Our Quote Reference</span>}
            name="ourQuoteReference"
            className="mb-4"
          >
            <Input
              placeholder="paul.davies@foxline.ro"
              className="h-10 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-sm font-medium text-gray-700">Customer Reference</span>}
            name="customerReference"
            className="mb-4"
          >
            <Input
              placeholder="PO/REF/01/2013/2300"
              className="h-10 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-sm font-medium text-gray-700">Requestor</span>}
            name="requestor"
            className="mb-4"
          >
            <Input
              placeholder="Express (DAP-Delivered at Place)"
              className="h-10 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </Form.Item>

          <Form.Item
            label={<span className="text-sm font-medium text-gray-700">Currency</span>}
            name="currency"
            className="mb-4"
          >
            <Input
              placeholder="751.78 EUR"
              className="h-10 rounded-md border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </Form.Item>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <Button
            onClick={handleCancel}
            className="h-10 border-red-300 text-red-600 hover:border-red-400 hover:text-red-700 bg-white"
            block
          >
            Cancel
          </Button>
          <Button
            type="primary"
            onClick={handleSubmit}
            className="h-10 bg-gray-800 hover:bg-gray-900 border-gray-800 hover:border-gray-900"
            block
          >
            Submit
          </Button>
        </div>
      </Form>
    </Modal>
  )
}

export default EditInfoModal
