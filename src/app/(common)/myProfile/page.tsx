"use client"

import AccountSettings from "@/components/myProfile/accountSetting/AccountSettings"
import CompanyBillingTab from "@/components/myProfile/BillingInformation"
import CompanyInformation from "@/components/myProfile/CompanyInformation"

import ShippingAddressesTab from "@/components/myProfile/ShippingAddressTab"
import TabBar from "@/components/myProfile/Tabbar"
import Container from "@/components/shared/Container"
import TeamMembers from "@/components/teamMembers/TeamMembers"
import { useState } from "react"


const tabs = [
  { key: "my-data", label: "Company Information" },
  { key: "company-billing", label: "Billing Information" },
  { key: "shipping-addresses", label: "Shipping Addresses" },
  { key: "account-setting", label: "Account Settings" },
  { key: "team-members", label: "Team Members" },
 
]

export default function TabbedInterface() {
  const [activeTab, setActiveTab] = useState("my-data")

  const renderContent = () => {
    switch (activeTab) {
      case "my-data":
        return <CompanyInformation />
      case "company-billing":
        return <CompanyBillingTab />
      case "shipping-addresses":
        return <ShippingAddressesTab />
      case "account-setting":
        return <AccountSettings />
        case "team-members":
          return <TeamMembers />
      default:
        return <CompanyInformation />
    }
  }

  return (
    <>
    <Container>
      <div className="min-h-screen  max-w-6xl  mx-auto px-4 py-8">
        <div className="">
          <TabBar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
          {renderContent()}
        </div>
      </div>
      </Container>

      <style jsx global>{`
        .custom-select .ant-select-selector {
          height: 48px !important;
          font-size: 14px !important;
          border: 1px solid #d1d5db !important;
          border-radius: 6px !important;
        }
        
        .custom-select .ant-select-selection-item,
        .custom-select .ant-select-selection-placeholder {
          font-size: 14px !important;
          line-height: 46px !important;
        }
        
        .ant-input {
          border: 1px solid #d1d5db !important;
          border-radius: 6px !important;
        }
        
        .ant-input:focus,
        .ant-input-focused {
          border-color: #3b82f6 !important;
          box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1) !important;
        }
        
        .ant-input-password .ant-input {
          border: 1px solid #d1d5db !important;
        }
        
        .ant-btn-primary {
          font-weight: 500 !important;
        }
      `}</style>
    </>
  )
}
