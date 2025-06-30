"use client"

import { useState } from "react"
import { Card,  Alert, Typography, Space } from "antd"
import { InfoCircleOutlined, CheckCircleOutlined, WarningOutlined, CloseCircleOutlined } from "@ant-design/icons"

const { Title, Text } = Typography

export default function UsageInstructionsPage() {
  const [showNotification, setShowNotification] = useState(true)

  return (
    <div style={{ minHeight: "100vh", }}>
      <div >
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          {/* Removable Notification Box */}
          {showNotification && (
            <Alert
              message="Search Details"
              description={
                <ul style={{ margin: 0, paddingLeft: "16px" }}>
                  <li>All mixers are not found (VAT)</li>
                  <li>If not all your products are highlighted in green, submit your sales direct purchase order</li>
                  <li>
                    If all products are in green, you have personalized prices and can send a direct purchase order for
                    faster approval
                  </li>
                </ul>
              }
              type="info"
              showIcon
              closable
              onClose={() => setShowNotification(false)}
              style={{ backgroundColor: "#e6f4ff"  }}
            />
          )}

          {/* Usage Instructions Section */}
          <Card>
            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <InfoCircleOutlined style={{ color: "#ff4d4f", fontSize: "18px" }} />
                <Title level={4} style={{ margin: 0 }}>
                  Usage instructions
                </Title>
              </div>

              <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                {/* Green Box - Valid Rows */}
                <Alert
                  message={
                    <div>
                      <Text strong style={{ color: "#389e0d" }}>
                        Green box:
                      </Text>
                      <Text style={{ color: "#389e0d", marginLeft: "4px" }}>
                        Valid rows, it means the software recognises the product and you have a personalized purchase
                        price (you can send direct purchase order).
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
                      <Text strong style={{ color: "#d46b08" }}>
                        Orange box:
                      </Text>
                      <Text style={{ color: "#d46b08", marginLeft: "4px" }}>
                        Product is known by our software, but you have more choices of selection. Please click the cell
                        of the highlighted product and select the product you want to be picked. Depending on your
                        selection, you can have a predefined personalized price or not.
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
                      <Text strong style={{ color: "#cf1322" }}>
                        Red box:
                      </Text>
                      <Text style={{ color: "#cf1322", marginLeft: "4px" }}>Part number not recognized.</Text>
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
