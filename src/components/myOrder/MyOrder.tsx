"use client"

import { useState } from "react"
import { Table, Select, DatePicker, Button, Pagination, Tag } from "antd"
import { CalendarOutlined, FilterOutlined } from "@ant-design/icons"
import type { ColumnsType } from "antd/es/table"
import { useRouter } from "next/navigation"

const { Option } = Select

interface DataType {
  key: string
  number: number
  id: string
  status: string
  date: string
  poNumber: string
  total: string
  currency: string
}

const data: DataType[] = [
  {
    key: "1",
    number: 1,
    id: "PC/RE/JI915011/2506",
    status: "New",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "2",
    number: 2,
    id: "PC/RE/JI915011/2506",
    status: "Processing",
    date: "25 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "3",
    number: 3,
    id: "PC/RE/JI915011/2506",
    status: "New",
    date: "26 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "4",
    number: 4,
    id: "PC/RE/JI915011/2506",
    status: "New",
    date: "27 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "5",
    number: 5,
    id: "PC/RE/JI915011/2506",
    status: "Processing",
    date: "24 April, 2025",
    poNumber: "Purchase Order #P18420",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "6",
    number: 6,
    id: "PC/RE/JI915011/2506",
    status: "New",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "7",
    number: 7,
    id: "PC/RE/JI915011/2506",
    status: "Processing",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "8",
    number: 8,
    id: "PC/RE/JI915011/2506",
    status: "New",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "9",
    number: 9,
    id: "PC/RE/JI915011/2506",
    status: "Completed",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
  {
    key: "10",
    number: 10,
    id: "PC/RE/JI915011/2506",
    status: "New",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
  },
]

export default function MyOrder() {
  const [selectedPeriod, setSelectedPeriod] = useState("")
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "blue"
      case "Processing":
        return "orange"
      case "Completed":
        return "green"
      default:
        return "default"
    }
  }

// Import useRouter from next/navigation
const router = useRouter()

const columns: ColumnsType<DataType> = [
    {
        title: "#",
        dataIndex: "number",
        key: "number",
        width: 50,
        align: "center",
        render: (text) => <span className="text-sm font-medium">{text}</span>,
    },
    {
        title: "ID",
        dataIndex: "id",
        key: "id",
        width: 160,
        render: (text, record) => (
            <a
                href="#"
                className="text-blue-600 text-sm hover:text-blue-800"
                onClick={e => {
                    e.preventDefault()
                    router.push(`/OrderDetails/${record.key}`)
                }}
            >
                {text}
            </a>
        ),
    },
    {
        title: "Status",
        dataIndex: "status",
        key: "status",
        width: 120,
        render: (status) => (
            <Tag color={getStatusColor(status)} className="text-xs font-medium px-2 py-1">
                {status}
            </Tag>
        ),
    },
    {
        title: "Date",
        dataIndex: "date",
        key: "date",
        width: 140,
        render: (text) => <span className="text-sm">{text}</span>,
    },
    {
        title: "Po Number",
        dataIndex: "poNumber",
        key: "poNumber",
        width: 180,
        render: (text) => <span className="text-sm">{text}</span>,
    },
    {
        title: "Total",
        dataIndex: "total",
        key: "total",
        width: 100,
        align: "center",
        render: (text) => <span className="text-sm font-medium">{text}</span>,
    },
    {
        title: "Currency",
        dataIndex: "currency",
        key: "currency",
        width: 100,
        align: "center",
        render: (text) => <span className="text-sm">{text}</span>,
    },
    {
        title: "Action",
        key: "action",
        width: 100,
        align: "center",
        render: (_, record) => (
            <a
                href="#"
                className="text-blue-600 text-sm hover:text-blue-800"
                onClick={e => {
                    e.preventDefault()
                    router.push(`/orderDetails/${record.key}`)
                }}
            >
                Details
            </a>
        ),
    },
]

  return (
    <>
      <div className="min-h-screen bg-white p-6">
        <div className="">
          {/* Filter Section */}
          <div className="bg-gray-200 rounded-lg p-10 shadow-2xl mt-10 mb-20">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <CalendarOutlined className="text-gray-600 text-base" />
        <Select
  placeholder="Choose a Period"
  value={selectedPeriod}
  onChange={setSelectedPeriod}
  className="w-48 custom-select"
  size="middle"
>
  <Option value="this-week">This Week</Option>
  <Option value="this-month">This Month</Option>
  <Option value="last-month">Last Month</Option>
  <Option value="this-quarter">This Quarter</Option>
  <Option value="this-year">This Year</Option>
</Select>

              </div>

              <div className="flex items-center gap-2">
                <CalendarOutlined className="text-gray-600 text-base" />
                <DatePicker
                  placeholder="Start Date"
                  value={startDate}
                  onChange={setStartDate}
                  className="w-48 custom-datepicker"
                  size="middle"
                />
              </div>

              <div className="flex items-center gap-2">
                <CalendarOutlined className="text-gray-600 text-base" />
                <DatePicker
                  placeholder="End Date"
                  value={endDate}
                  onChange={setEndDate}
                  className="w-48 custom-datepicker"
                  size="middle"
                />
              </div>

              <Button
                type="primary"
                icon={<FilterOutlined />}
                shape="circle"
                size="middle"
                className="bg-gray-800 border-gray-800 hover:bg-gray-700 ml-4"
              />
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <Table columns={columns} dataSource={data} pagination={false} className="custom-data-table" size="middle" />

            {/* Pagination */}
            <div className="flex justify-center py-4 bg-white border-t border-gray-100">
              <Pagination
                current={1}
                total={50}
                pageSize={10}
                showSizeChanger={false}
                size="default"
                className="custom-pagination"
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-data-table .ant-table-thead > tr > th {
          background-color: #374151 !important;
          color: white !important;
          font-weight: 500 !important;
          font-size: 14px !important;
          padding: 16px 12px !important;
          border: none !important;
        }
        
        .custom-data-table .ant-table-tbody > tr > td {
          padding: 12px !important;
          font-size: 13px !important;
          border-bottom: 1px solid #f0f0f0 !important;
          vertical-align: middle !important;
        }
        
        .custom-data-table .ant-table-tbody > tr:nth-child(even) {
          background-color: #fafafa !important;
        }
        
        .custom-data-table .ant-table-tbody > tr:hover > td {
          background-color: #f0f9ff !important;
        }
        
        .custom-select .ant-select-selector,
        .custom-datepicker .ant-picker {
          height: 36px !important;
          font-size: 14px !important;
          background-color: white !important;
          border: 1px solid #d1d5db !important;
          border-radius: 6px !important;
        }
        
        .custom-select .ant-select-selection-placeholder,
        .custom-datepicker .ant-picker-input > input::placeholder {
          font-size: 14px !important;
          color: #6b7280 !important;
        }
        
        .custom-select .ant-select-selection-placeholder {
          line-height: 34px !important;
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
        
        .custom-pagination .ant-pagination-prev,
        .custom-pagination .ant-pagination-next {
          font-size: 14px !important;
          min-width: 32px !important;
          height: 32px !important;
          line-height: 30px !important;
          margin: 0 4px !important;
        }
      `}</style>
    </>
  )
}
