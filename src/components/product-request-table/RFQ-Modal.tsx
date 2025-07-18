"use client"

import { Modal, Button, Input, Typography, Space } from "antd"
import { InfoCircleOutlined, CloseOutlined } from "@ant-design/icons"
import { IoIosSend } from "react-icons/io";


const { Text } = Typography

interface RFQModalProps {
    setIsModalOpen: (open: boolean) => void;
    isModalOpen: boolean;
}

export default function RFQModal({ setIsModalOpen, isModalOpen }: RFQModalProps) {

    const handleOk = () => {
        setIsModalOpen(false)
    }

    const handleCancel = () => {
        setIsModalOpen(false)
    }

    return (
        <div className="flex items-center justify-center font-roboto">
            <Modal
                title="Send new Request for Quotation (RFQ)."
                open={isModalOpen}
                onCancel={handleCancel}
                footer={null}
                closeIcon={<CloseOutlined />}
                width={500}
                centered
            >
                <Space direction="vertical" size="large" style={{ width: "100%" }}>
                    <Text type="secondary" style={{ fontSize: "14px", lineHeight: "1.5", color:"#4E4E4E", fontFamily:"roboto"}}>
                        By clicking the send button (blue button), you will send a new RFQ and your agent will start
                        working on it. Your table items will be cleared/deleted after sending the RFQ.
                    </Text>
{/* Info box  */}
      <div className="border-2 border-orange-400 rounded-lg p-6 bg-orange-50">
        <p className="text-orange-700 mb-4 font-medium">
          Complete the form below to receive personalized pricing for your selected items. This is not an order&mdash;there&apos;s
          no obligation to purchase.
        </p>

        <ul className="space-y-2 text-orange-700">
          <li className="flex items-start">
            <span className="text-orange-600 mr-2">•</span>
            <span>
              What happens next? Our team will review your request and send you a detailed quote with pricing and lead
              times within 24-48 hours.
            </span>
          </li>

          <li className="flex items-start">
            <span className="text-orange-600 mr-2">•</span>
            <span>Need immediate assistance?</span>
          </li>

          <li className="flex items-start">
            <span className="text-orange-600 mr-2">•</span>
            <span>
              <strong>Contact Us:</strong> at{" "}
              <a href="mailto:sales@mmengservices.co.uk" className="text-orange-600 underline hover:text-orange-800">
                sales@mmengservices.co.uk
              </a>{" "}
              or
            </span>
          </li>

          <li className="flex items-start">
            <span className="text-orange-600 mr-2">•</span>
            <span>
              <strong>Call Us:</strong>{" "}
              <a href="tel:+441274288777" className="text-orange-600 underline hover:text-orange-800">
                [+44 1274 288777]
              </a>{" "}
              for urgent requests.
            </span>
          </li>
        </ul>

        <p className="text-orange-700 mt-4 text-sm">
          All information is kept strictly confidential and used only to process your quotation.
        </p>
      </div>
   
             
                    <Space direction="vertical" size="small" style={{ width: "100%" }}>
                        <Text strong style={{ fontSize: "14px" }}>
                          Add your internal reference ID (Recommended)
                        </Text>
                        <Input
                            placeholder="Add your internal reference ID (Recommended)"
                            suffix={<InfoCircleOutlined style={{ color: "#bfbfbf" }} />}
                            style={{ height: "40px" }}
                        />
                    </Space>
                    <Space direction="vertical" size="small" style={{ width: "100%" }}>
                        <Text strong style={{ fontSize: "14px" }}>
                           Email Address
                        </Text>
                        <Input
                            placeholder="Email Address"
                        />
                    </Space>

                    <Button
                        type="primary"
                        icon={<IoIosSend />}
                        onClick={handleOk}
                        block
                        size="large"
                        style={{
                            backgroundColor: "#222934",
                            borderColor: "#722ed1",
                            height: "44px",
                            fontSize: "16px",
                            fontWeight: "500",
                        }}
                    >
                       Send Request Quote Now
                    </Button>
                </Space>
            </Modal>
        </div>
    )
}
