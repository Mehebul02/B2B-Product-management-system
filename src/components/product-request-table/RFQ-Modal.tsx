"use client"

import { Modal, Button, Input, Alert, Typography, Space } from "antd"
import { InfoCircleOutlined, CheckOutlined, CloseOutlined } from "@ant-design/icons"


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
        <div className="flex items-center justify-center">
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
                    <Text type="secondary" style={{ fontSize: "14px", lineHeight: "1.5" }}>
                        By clicking the send button (blue button), you will send a new RFQ and your agent will start working on it.
                        Your table items will be cleared/deleted after sending the RFQ.
                    </Text>

                    <Alert
                        message={
                            <Text style={{ fontSize: "14px", lineHeight: "1.5" }}>
                                This request for quotation does NOT represent a purchase order, or an order pending confirmation. It
                                represents a request from you to receive a price confirmation or more competitive prices, taking into
                                account the quantities placed! Please keep in touch with your agent regarding this request.
                            </Text>
                        }
                        type="warning"
                        showIcon={false}
                        style={{
                            backgroundColor: "#fff7e6",
                            border: "1px solid #ffd591",
                            borderRadius: "6px",
                        }}
                    />

                    <Space direction="vertical" size="small" style={{ width: "100%" }}>
                        <Text strong style={{ fontSize: "14px" }}>
                            Your internal reference number (Recommended)
                        </Text>
                        <Input
                            placeholder="Your internal reference number (Recommended)"
                           
                            
                            suffix={<InfoCircleOutlined style={{ color: "#bfbfbf" }} />}
                            style={{ height: "40px" }}
                        />
                    </Space>
                    <Space direction="vertical" size="small" style={{ width: "100%" }}>
                        <Text strong style={{ fontSize: "14px" }}>
                            Email
                        </Text>
                        <Input
                            placeholder="Enter Email"
                           
                            
                           
                        />
                    </Space>

                    <Button
                        type="primary"
                        icon={<CheckOutlined />}
                        onClick={handleOk}
                        block
                        size="large"
                        style={{
                            backgroundColor: "#722ed1",
                            borderColor: "#722ed1",
                            height: "44px",
                            fontSize: "16px",
                            fontWeight: "500",
                        }}
                    >
                        Send RFQ
                    </Button>
                </Space>
            </Modal>
        </div>
    )
}
