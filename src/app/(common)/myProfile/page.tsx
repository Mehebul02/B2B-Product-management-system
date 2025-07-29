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
  /* === Responsive Select === */
  .custom-select,
  .custom-select .ant-select,
  .custom-select .ant-select-selector {
    width: 100% !important;
  }

  .custom-select .ant-select-selector {
    height: 48px !important;
    font-size: 14px !important;
    border: 1px solid #d1d5db !important;
    border-radius: 6px !important;
    display: flex;
    align-items: center;
  }

  .custom-select .ant-select-selection-item,
  .custom-select .ant-select-selection-placeholder {
    font-size: 14px !important;
    line-height: 46px !important;
  }

  .custom-select .ant-select-selector:hover,
  .custom-select .ant-select-selector:focus,
  .custom-select .ant-select-focused .ant-select-selector {
    border-color: #3b82f6 !important;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1) !important;
  }

  /* === Responsive Input === */
  .ant-input {
    width: 100% !important;
    border: 1px solid #d1d5db !important;
    border-radius: 6px !important;
    font-size: 14px !important;
  }

  .ant-input:focus,
  .ant-input-focused {
    border-color: #3b82f6 !important;
    box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1) !important;
  }

  .ant-input-password .ant-input {
    border: 1px solid #d1d5db !important;
  }

  /* === Responsive Button === */
  .ant-btn {
    min-width: 100px;
    border-radius: 6px !important;
  }

  .ant-btn-primary {
    font-weight: 500 !important;
    width: 100%;
  }

  /* === Modal === */
  .ant-modal-content {
    border-radius: 8px !important;
  }

  /* === Responsive Table Scroll === */
  .ant-table-wrapper {
    overflow-x: auto;
  }

  /* === Responsive Media Queries === */
  @media (max-width: 768px) {
    .ant-modal {
      width: 95% !important;
      max-width: none !important;
      margin: 0 auto;
    }

    .ant-modal-content {
      padding: 16px !important;
    }

    .ant-btn {
      width: 100% !important;
    }
  }
`}</style>

    </>
  )
}
