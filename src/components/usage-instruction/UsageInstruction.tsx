"use client"

import { useState } from "react"
import { Card,  Alert, Typography, Space } from "antd"
import { InfoCircleOutlined, CheckCircleOutlined, WarningOutlined, CloseCircleOutlined } from "@ant-design/icons"
const { Title, Text } = Typography

export default function UsageInstructionsPage() {
  const [showNotification, setShowNotification] = useState(true)

  return (
    <div className="mb-6 px-4 py-12">
      <div >
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          {/* Removable Notification Box */}
          
       {showNotification && (
  <div
    style={{
      position: "relative",
      maxWidth: 360,
      backgroundColor: "#fff",
      border: "1px solid #d9d9d9",
      borderRadius: 6,
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      padding: "16px 16px 8px 16px",
      fontSize: 14,
    }}
  >
    {/* Close icon */}
    <div
      style={{
        position: "absolute",
        top: 8,
        right: 8,
        cursor: "pointer",
        fontSize: 16,
        color: "#999",
      }}
      onClick={() => setShowNotification(false)}
    >
      ×
    </div>
    {/* Title */}
    <strong className="font-roboto" style={{ display: "block", marginBottom: 8 }}>Search Details</strong>

    {/* Description list */}
  <ul className="font-roboto mt-6" style={{ margin: 0, paddingLeft: 20, color: "#333", listStyle: "none" }}>
    <li style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
      <span style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        border: "2px dotted #999",
        marginRight: 8,
        flexShrink: 0,
      }} />
      All prices are net (excl. VAT).
    </li>
    <li style={{ display: "flex", alignItems: "center", marginBottom: 4 }}>
      <span style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        border: "2px dotted #999",
        marginRight: 8,
        flexShrink: 0,
      }} />
      If not all your products are highlighted in green, submit an RFQ—our sales team will respond shortly.
    </li>
    <li style={{ display: "flex", alignItems: "center" }}>
      <span style={{
        display: "inline-block",
        width: 8,
        height: 8,
        borderRadius: "50%",
        border: "2px dotted #999",
        marginRight: 8,
        flexShrink: 0,
      }} />
      If all products are green, you have predefined prices and can send a direct purchase order for faster approval.
    </li>
  </ul>

  {/* Pointer triangle */}
  <div
    style={{
      position: "absolute",
      bottom: -10,
      left: 20,
      width: 0,
      height: 0,
      borderLeft: "8px solid transparent",
      borderRight: "8px solid transparent",
      borderTop: "10px solid #fff",
      filter: "drop-shadow(0 -1px 1px rgba(0,0,0,0.1))"
    }}
  />
</div>
)}
          {/* Usage Instructions Section */}
          <Card>
            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <InfoCircleOutlined style={{  fontSize: "24px" }} />
                <Title level={4} className="font-roboto" style={{ margin: 0, fontSize:"24px" }}>
                  Usage instructions
                </Title>
              </div>

                <Space direction="vertical" size="middle" style={{ width: "100%" }} className="font-roboto">
                {/* Green Box - Valid Rows */}
                <Alert
                  message={
                  <div>
                    <Text className="text-[16px]" strong style={{ color: "#389e0d" }}>
                    Green box:
                    </Text>
                    <Text className="font-roboto text-[16px] " style={{ color: "#389e0d", marginLeft: "4px" }}>
                   Indicates that our system has successfully recognised this part number. You have access to current pricing and can proceed with adding this 
item to your cart or requesting a quote. All product information is available and up-to-date.
                    </Text>
                  </div>
                  }
                  type="success"
                  showIcon
                  icon={<CheckCircleOutlined />}
                  style={{ backgroundColor: "#f6ffed", border: "1px solid #b7eb8f" }}
                />

                {/* Orange Box - Product Known */}
                <Alert
                  message={
                    <div>
                      <Text className="text-[16px]" strong style={{ color: "#d46b08" }}>
                        Orange box:
                      </Text>
                      <Text style={{ color: "#d46b08", marginLeft: "4px" }} className="font-roboto text-[16px]">
                        Indicates that multiple product variants or specifications are available for this part number. Please click on the highlighted cell  to select the specific product variant you need. Once selected, pricing and availability will be displayed.
                      </Text>
                    </div>
                  }
                  type="warning"
                  showIcon
                  icon={<WarningOutlined />}
                  style={{ backgroundColor: "#fff7e6", }}
                />

                {/* Red Box - Part Number Not Recognized */}
                <Alert
                  message={
                    <div>
                      <Text className="text-[16px]" strong style={{ color: "#cf1322" }}>
                        Red box:
                      </Text>
                      <Text className="text-[16px] font-roboto" style={{ color: "#cf1322", marginLeft: "4px" }}>Indicates that this part number is not currently in our system. This may be due to a typing error, discontinued product, or new item not yet in our 
database. Please verify the part number or contact our sales team via the Request Quote button for assistance with alternative options.</Text>
                    </div>
                  }
                  type="error"
                  showIcon
                  icon={<CloseCircleOutlined />}
                  style={{ backgroundColor: "#fff2f0",  }}
                />
              </Space>          
            </Space>
          </Card>

         
        </Space>
      </div>
    </div>
  )
}
