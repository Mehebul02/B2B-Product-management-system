"use client"

import { useState } from "react"
import { Table, Input, Select, Button, Modal, Pagination, Space, Grid } from "antd"
import {
  SearchOutlined,
  CalendarOutlined,

  ReloadOutlined,
  EditOutlined,
  DownloadOutlined,

  DownOutlined,
  PrinterOutlined,
} from "@ant-design/icons"
import type { ColumnsType } from "antd/es/table"

const { Option } = Select
const { useBreakpoint } = Grid

interface DataType {
  key: string
  referenceId: string
  poNumber: string
  agentManager: string
  status: string
  eventRegister: string
  paymentType: string
  transport: string
  total: string
  weight: string
}

const data: DataType[] = [
    {
    key: "1",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "2",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "3",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "4",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "5",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "6",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "7",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "8",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "9",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
  {
    key: "10",
    referenceId: "PC/RE/JI915011/2506",
    poNumber: "P18473",
    agentManager: "paul.dorotea@foxline.ro",
    status: "Pending Confirmation",
    eventRegister: "24 / 06 / 2025",
    paymentType: "Wire Transfer (Advance Payment)",
    transport: "Express (DAP-Delivered at Place)",
    total: "731.78 EUR",
    weight: "1.63 KG",
  },
]

export default function SaveOrder() {
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false)
  const [filterPoNumber, setFilterPoNumber] = useState("")
  const [filterOrderStatus, setFilterOrderStatus] = useState("")
  const screens = useBreakpoint()
  const [selectedValue, setSelectedValue] = useState(undefined); // Make sure it's undefined initially


  const getResponsiveColumns = (): ColumnsType<DataType> => {
    const baseColumns: ColumnsType<DataType> = [
      {
        title: "Reference ID",
        dataIndex: "referenceId",
        key: "referenceId",
        render: (text) => <span className="text-blue-600 text-xs font-medium">{text}</span>,
      },
      {
        title: "Po-Number",
        dataIndex: "poNumber",
        key: "poNumber",
        render: (text) => <span className="text-orange-500 text-xs font-medium">{text}</span>,
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        render: (status) => (
          <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-medium border border-green-200">
            {status}
          </span>
        ),
      },
     
    ]

    const fullColumns: ColumnsType<DataType> = [
      ...baseColumns,
      {
        title: "Agent Manager",
        dataIndex: "agentManager",
        key: "agentManager",
        render: (text) => <span className="text-xs">{text}</span>,
      },
      {
        title: "Event-Register",
        dataIndex: "eventRegister",
        key: "eventRegister",
        render: (text) => <span className="text-xs">{text}</span>,
      },
      {
        title: "Payment-Type",
        dataIndex: "paymentType",
        key: "paymentType",
        render: (text) => <span className="text-xs">{text}</span>,
      },
      {
        title: "Transport",
        dataIndex: "transport",
        key: "transport",
        render: (text) => <span className="text-xs">{text}</span>,
      },
      {
        title: "Total",
        dataIndex: "total",
        key: "total",
        render: (text) => <span className="text-xs font-medium">{text}</span>,
      },
      {
        title: "Weight",
        dataIndex: "weight",
        key: "weight",
        render: (text) => <span className="text-xs">{text}</span>,
      },
       {
        title: "Action",
        key: "action",
        render: () => (
          <Space size={4}>
            <Button type="link" icon={<EditOutlined />} size="small" className="text-blue-500 p-0 h-auto min-w-0" />
            <Button type="link" icon={<DownloadOutlined />} size="small" className="text-blue-500 p-0 h-auto min-w-0" />
            <Button type="link" icon={<PrinterOutlined />} size="small" className="text-blue-500 p-0 h-auto min-w-0" />
          </Space>
        ),
      },
    ]

    return screens.md ? fullColumns : baseColumns
  }

  const columns = getResponsiveColumns()

  const handleFilterSubmit = () => {
    console.log("Filter submitted:", { filterPoNumber, filterOrderStatus })
    setIsFilterModalVisible(false)
  }

  return (
    <div className="min-h-screen mt-4 md:mt-10 px-2 md:px-4">
      <div className="">
        {/* Header */}
        <div className="text-center mb-4 md:mb-8">
          <h1 className="text-lg md:text-xl font-medium font-roboto text-gray-900 mb-4 md:mb-6">
            Search Your Reliable Products Starts Here
          </h1>

          {/* Search Bar */}
          <div className="flex justify-center mb-4 md:mb-6">
            <div className="flex w-full md:w-96">
              <Input
                placeholder="Search the product"
                className="h-10 rounded-r-none border-r-0 text-sm bg-gray-100 border-gray-200"
              />
              <Button
                type="primary"
                icon={<SearchOutlined />}
                className="h-10 bg-gray-800 border-gray-800 hover:bg-gray-700 rounded-l-none px-4"
              />
            </div>
          </div>

          {/* Controls Section */}
          <div className="bg-gray-200 rounded-lg py-4 md:py-6 px-4 md:px-8 mb-4 md:mb-8">
            <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-4">
              <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto">
                <CalendarOutlined className="text-gray-600 text-[18px] md:text-[20px]" />
                <Select
  value={selectedValue}
  onChange={setSelectedValue}
  placeholder="Select Time Period"
  className="w-full md:w-64"
  size="middle"
  suffixIcon={<DownOutlined className="text-gray-500" />}
  dropdownStyle={{ zIndex: 1050 }}
>
  <Option value="this-week">This Week</Option>
  <Option value="this-month">This Month</Option>
  <Option value="last-month">Last Month</Option>
  <Option value="this-quarter">This Quarter</Option>
  <Option value="this-year">This Year</Option>
</Select>

              </div>

              <button
                type="button"
                className="bg-gray-800 text-white rounded-full p-2 hover:bg-gray-700 mt-2 md:mt-0 md:ml-2"
                onClick={() => window.location.reload()}
              >
                <ReloadOutlined />
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <Table
            columns={columns}
            dataSource={data}
            pagination={false}
            scroll={{ x: screens.md ? 1300 : 600 }}
            className="custom-table"
            size="small"
          />

          {/* Pagination */}
          <div className="flex justify-center py-4 bg-white border-t border-gray-100">
            <Pagination
              current={1}
              total={50}
              pageSize={10}
              showSizeChanger={false}
              size="small"
              className="custom-pagination"
            />
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      <Modal
        title=""
        open={isFilterModalVisible}
        onCancel={() => setIsFilterModalVisible(false)}
        footer={null}
        width={screens.xs ? "90%" : 350}
        className="filter-modal"
        centered
      >
        <div className="px-4 md:px-6 py-4 md:py-6">
          <div className="space-y-4">
            <Input
              placeholder="Po Number"
              value={filterPoNumber}
              onChange={(e) => setFilterPoNumber(e.target.value)}
              className="h-10 text-sm border-gray-300"
            />

            <Select
              placeholder="Order Status"
              value={filterOrderStatus}
              onChange={setFilterOrderStatus}
              className="w-full"
              size="large"
            >
              <Option value="pending">Pending Confirmation</Option>
              <Option value="confirmed">Confirmed</Option>
              <Option value="shipped">Shipped</Option>
              <Option value="delivered">Delivered</Option>
            </Select>

            <div className="flex justify-center pt-4">
              <Button
                type="primary"
                onClick={handleFilterSubmit}
                className="bg-gray-800 border-gray-800 hover:bg-gray-700 px-8 h-10 text-sm font-medium"
              >
                Submit Now
              </Button>
            </div>
          </div>
        </div>
      </Modal>

      <style jsx global>{`
        .custom-table .ant-table-thead > tr > th {
          background-color: #374151 !important;
          color: white !important;
          font-weight: 500 !important;
          font-size: 13px !important;
          padding: 12px 8px !important;
          border: none !important;
          text-align: left !important;
        }
        
        .custom-table .ant-table-tbody > tr > td {
          padding: 10px 8px !important;
          font-size: 12px !important;
          border-bottom: 1px solid #f0f0f0 !important;
          vertical-align: middle !important;
        }
        
        .custom-table .ant-table-tbody > tr:nth-child(even) {
          background-color: #fafafa !important;
        }
        
        .custom-table .ant-table-tbody > tr:hover > td {
          background-color: #f0f9ff !important;
        }
        
        .custom-pagination .ant-pagination-item {
          border: 1px solid #d1d5db !important;
          font-size: 14px !important;
          min-width: 32px !important;
          height: 32px !important;
          line-height: 30px !important;
          margin: 0 4px !important;
        }
        
        .custom-pagination .ant-pagination-item-active {
          background-color: #1f2937 !important;
          border-color: #1f2937 !important;
        }
        
        .custom-pagination .ant-pagination-item-active a {
          color: white !important;
        }
        
        .filter-modal .ant-modal-header {
          display: none !important;
        }
        
        .filter-modal .ant-modal-body {
          padding: 0 !important;
        }
        
        .filter-modal .ant-modal-content {
          border-radius: 8px !important;
        }
      `}</style>
    </div>
  )
}