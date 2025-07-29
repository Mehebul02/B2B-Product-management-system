/* eslint-disable @typescript-eslint/no-explicit-any */


"use client"

import { useState } from "react"
import { Table, Select, DatePicker, Button, Pagination, Tag, Tooltip } from "antd"
import {
  CalendarOutlined,
  FilterOutlined,
  PrinterOutlined,
  FilePdfOutlined,
  
  FileTextOutlined,
  MailOutlined,
} from "@ant-design/icons"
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
  location: string
}

const data: DataType[] = [
  {
    key: "1",
    number: 1,
    id: "PC/RE/IJ915011/2506",
    status: "New",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "UK",
  },
  {
    key: "2",
    number: 2,
    id: "PC/RE/IJ915011/2506",
    status: "Processing",
    date: "25 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "USA",
  },
  {
    key: "3",
    number: 3,
    id: "PC/RE/IJ915011/2506",
    status: "New",
    date: "26 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "USA",
  },
  {
    key: "4",
    number: 4,
    id: "PC/RE/IJ915011/2506",
    status: "New",
    date: "27 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "UK",
  },
  {
    key: "5",
    number: 5,
    id: "PC/RE/IJ915011/2506",
    status: "Processing",
    date: "24 April, 2025",
    poNumber: "Purchase Order #P18420",
    total: "731.78",
    currency: "EUR",
    location: "UK",
  },
  {
    key: "6",
    number: 6,
    id: "PC/RE/IJ915011/2506",
    status: "New",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "UK",
  },
  {
    key: "7",
    number: 7,
    id: "PC/RE/IJ915011/2506",
    status: "Processing",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "USA",
  },
  {
    key: "8",
    number: 8,
    id: "PC/RE/IJ915011/2506",
    status: "New",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "USA",
  },
  {
    key: "9",
    number: 9,
    id: "PC/RE/IJ915011/2506",
    status: "Completed",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "USA",
  },
  {
    key: "10",
    number: 10,
    id: "PC/RE/IJ915011/2506",
    status: "New",
    date: "24 April, 2025",
    poNumber: "P18473",
    total: "731.78",
    currency: "EUR",
    location: "USA",
  },
]

export default function MyOrder() {
  const [selectedPeriod, setSelectedPeriod] = useState<string | undefined>(undefined) // ✅ Placeholder will show
  const [startDate, setStartDate] = useState(null)
  const [endDate, setEndDate] = useState(null)
 const [referencePo, setReferencePo] = useState<string | undefined>(undefined)
const [poNumber, setPoNumber] = useState<string | undefined>(undefined)
  const router = useRouter()

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "#3b82f6" // blue
      case "Processing":
        return "#f59e0b" // orange
      case "Completed":
        return "#10b981" // green
      default:
        return "#6b7280" // gray
    }
  }

  const getStatusBgColor = (status: string) => {
    switch (status) {
      case "New":
        return "#dbeafe" 
      case "Processing":
        return "#fef3c7" 
      case "Completed":
        return "#d1fae5" 
      default:
        return "#f3f4f6" 
    }
  }

  const columns: ColumnsType<DataType> = [
    {
      title: "#",
      dataIndex: "number",
      key: "number",
      align: "center",
      width: 60,
    },
    {
      title: "Order ID",
      dataIndex: "id",
      key: "id",
      render: (text, record) => (
        <a
          className="text-blue-600 hover:underline text-sm cursor-pointer"
          onClick={() => router.push(`/orderDetails/${record.key}`)}
        >
          {text}
        </a>
      ),
    },
    {
      title: "Your PO Reference",
      dataIndex: "poNumber",
      key: "poNumber",
      render: (text) => <span className="text-sm">{text}</span>,
    },
    {
      title: "Order Date",
      dataIndex: "date",
      key: "date",
      render: (text) => <span className="text-sm">{text}</span>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag
          color={getStatusColor(status)}
          style={{
            backgroundColor: getStatusBgColor(status),
            color: getStatusColor(status),
            border: `1px solid ${getStatusColor(status)}20`,
            borderRadius: "6px",
            fontWeight: 500,
            fontSize: "12px",
            padding: "4px 12px",
          }}
        >
          {status}
        </Tag>
      ),
    },
    {
      title: "Total Amount",
      dataIndex: "total",
      key: "total",
      align: "center",
    },
    {
      title: "Currency",
      dataIndex: "currency",
      key: "currency",
      align: "center",
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
      align: "center",
    },
    {
      title: "Action",
      key: "action",
      align: "center",
      render: (_: any, record: DataType) => (
        <div className="flex justify-center gap-1">
          <Tooltip title="Print">
            <PrinterOutlined className="text-blue-600 text-base cursor-pointer hover:text-blue-800 p-1" />
          </Tooltip>
          <Tooltip title="Download">
            <FilePdfOutlined className="text-green-600 text-base cursor-pointer hover:text-green-800 p-1" />
          </Tooltip>
          {/* <Tooltip title="Verify">
            <CheckCircleOutlined className="text-cyan-600 text-base cursor-pointer hover:text-cyan-800 p-1" />
          </Tooltip> */}
            <Tooltip title="Details">
            <FileTextOutlined
              className="text-blue-500 text-base cursor-pointer hover:text-blue-700 p-1"
              onClick={() => router.push(`/orderDetails/${record.key}`)}
            />
            </Tooltip>
          <Tooltip title="Send Email">
            <MailOutlined className="text-red-500 text-base cursor-pointer hover:text-red-700 p-1" />
          </Tooltip>
        </div>
      ),
    },
  ]

  return (
    <div className=" min-h-screen p-6 mt-16 md:mt-4">
      <h1 className="text-2xl font-bold mb-6 text-center text-gray-800 font-roboto">Orders</h1>

      {/* Filter Section */}
      <div className="bg-[#222934] max-w-5xl mx-auto p-6 rounded-xl shadow-lg mb-6">
        <div className="flex flex-wrap gap-4 items-center mb-4">
          <div className="flex items-center gap-2">
            <CalendarOutlined className="text-white font-roboto
            " />
            <Select
              placeholder={
              <span style={{ color: "#222934" }}>Choose a Period</span>
              }
              value={selectedPeriod}
              onChange={setSelectedPeriod}
              className="w-48 "
              style={{ width: 250 }}
            >
              <Option value="this-week">This Week</Option>
              <Option value="this-month">This Month</Option>
              <Option value="last-month">Last Month</Option>
              <Option value="this-quarter">This Quarter</Option>
              <Option value="this-year">This Year</Option>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            <CalendarOutlined className="text-white" />
            <DatePicker placeholder="Start Date" value={startDate} onChange={setStartDate} style={{ width: 250 }} />
          </div>

          <div className="flex items-center gap-2">
            <CalendarOutlined className="text-white" />
            <DatePicker placeholder="End Date" value={endDate} onChange={setEndDate} style={{ width: 250 }} />
          </div>

          <Button
            icon={<FilterOutlined />}
            shape="circle"
            className="bg-yellow-400 border-yellow-400 text-black hover:bg-yellow-500 hover:border-yellow-500"
            size="large"
          />
        </div>

        {/* Second Filter Row */}
        <div className="flex flex-wrap gap-4 pl-6 items-center">
          <Select placeholder="Reference PO" value={referencePo} onChange={setReferencePo} style={{ width: 250 }}>
            <Option value="P18473">P18473</Option>
            <Option value="P18420">P18420</Option>
          </Select>

          <Select placeholder="PO number" value={poNumber} onChange={setPoNumber} style={{ width: 250 }}>
            <Option value="2506">2506</Option>
            <Option value="2507">2507</Option>
          </Select>
        </div>
      </div>

      {/* Table Section */}
      <h2 className="text-lg font-semibold mb-4 text-gray-800 font-roboto">Order History</h2>
     <div style={{ overflowX: "auto" }} className='!max-w-[85vw]'>
       <Table
        columns={columns}
        dataSource={data}
        pagination={false}
        scroll={{ x: true }}
      
        className="bg-white rounded-lg shadow-sm"
        style={{
          borderRadius: "8px",
          overflow: "hidden",
          minWidth: 900 
        }}
        components={{
          header: {
            cell: (props: any) => (
              <th
                {...props}
                style={{
                  ...props.style,
                  backgroundColor: "#222934",
                  color: "white",
                  fontWeight: 500,
                  borderBottom: "1px solid #475569",
                }}
              />
            ),
          },
        }}
      />
     </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6">
        <Pagination
          current={1}
          total={50}
          pageSize={10}
          showSizeChanger={false}
          showQuickJumper={false}
          className="custom-pagination"
        />
      </div>

      <style jsx global>{`
        .custom-pagination .ant-pagination-item-active {
          background-color: #334155;
          border-color: #334155;
        }
        .custom-pagination .ant-pagination-item-active a {
          color: white;
        }
        .custom-pagination .ant-pagination-item:hover {
          border-color: #334155;
        }
        .custom-pagination .ant-pagination-item:hover a {
          color: #334155;
        }
      `}</style>
    </div>
  )
}
