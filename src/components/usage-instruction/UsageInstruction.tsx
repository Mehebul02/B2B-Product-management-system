"use client"


import { Card,  Alert, Typography, Space } from "antd"
import { InfoCircleOutlined, CheckCircleOutlined, WarningOutlined, CloseCircleOutlined } from "@ant-design/icons"
const { Title, Text } = Typography

export default function UsageInstructionsPage() {
  // const [showNotification, setShowNotification] = useState(true)
  

  return (
    <div className="max-w-[1500px] mx-auto mb-6 px-4">
      <div >
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          {/* Removable Notification Box */}
          
   
          {/* Usage Instructions Section */}
          <Card style={{ borderRadius: "8px", boxShadow: "none", border: "none" }} className="font-roboto">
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
                    <Text className="text-[16px]" strong style={{ color: "#3B985D" }}>
                    Green box:
                    </Text>
                    <Text className="font-roboto text-[16px] " style={{ color: "#3B985D", marginLeft: "4px" }}>
                   Indicates that our system has successfully recognised this part number. You have access to current pricing and can proceed with adding this 
item to your cart or requesting a quote. All product information is available and up-to-date.
                    </Text>
                  </div>
                  }
                  type="success"
                  showIcon
                  icon={<CheckCircleOutlined />}
                  style={{ backgroundColor: "#B2DBC1", border: "1px solid #b7eb8f" }}
                />

                {/* Orange Box - Product Known */}
                <Alert
                  message={
                    <div>
                      <Text className="text-[16px]" strong style={{ color: "#d46b08" }}>
                        Orange box:
                      </Text>
                      <Text style={{ color: "#E96600", marginLeft: "4px" }} className="font-roboto text-[16px]">
                        Indicates that multiple product variants or specifications are available for this part number. Please click on the highlighted cell  to select the specific product variant you need. Once selected, pricing and availability will be displayed.
                      </Text>
                    </div>
                  }
                  type="warning"
                  showIcon
                  icon={<WarningOutlined />}
                  style={{ backgroundColor: "#FFD6B7", }}
                />

                {/* Red Box - Part Number Not Recognized */}
                <Alert
                  message={
                    <div className="">
                      <Text className="text-[16px]" strong style={{ color: "#C42626" }}>
                        Red box:
                      </Text>
                      <Text className="text-[16px] font-roboto font-normal" style={{ color: "#C42626", marginLeft: "4px" }}>Indicates that this part number is not currently in our system. This may be due to a typing error, discontinued product, or new item not yet in our 
database. Please verify the part number or contact our sales team via the Request Quote button for assistance with alternative options.</Text>
                    </div>
                  }
                  type="error"
                  showIcon
                  icon={<CloseCircleOutlined />}
                  style={{ backgroundColor: "#FF9F9F",  }}
                />
              </Space>          
            </Space>
          </Card>

         
        </Space>
      </div>
    </div>
  )
}
