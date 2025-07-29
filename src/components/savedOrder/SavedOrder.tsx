"use client"

import { useState } from "react"
import { Table, Select, Button, DatePicker, Space, Grid } from "antd"
import { SearchOutlined, EditOutlined, DownloadOutlined, PrinterOutlined, DownOutlined } from "@ant-design/icons"
import type { ColumnsType } from "antd/es/table"
import dayjs from "dayjs"

import EditInfoModal from "./EditModal"

const { Option } = Select
const { useBreakpoint } = Grid

interface DataType {
  key: string
  ourQuoteReference: string
  customerReference: string
  requestorName: string
  requestorEmail: string
  quoteTotal: string
  date: string
  currency: string
  status: 'Active' | 'Inactive'
}

const data: DataType[] = Array.from({ length: 10 }, (_, i) => ({
  key: `${i + 1}`,
  ourQuoteReference: "PC/RE/JI915011/2506",
  customerReference: "P18473",
  requestorName: "Name : Seam",
  requestorEmail: "Seam.dordea@foxline.ro",
  quoteTotal: "731.78 EUR",
  date: dayjs().subtract(i, 'day').format('DD/MM/YYYY'),
  currency: "EUR",
  status: i % 2 === 0 ? 'Active' : 'Inactive'
}))

export default function SavedOrder() {
  const [referenceNumber, setReferenceNumber] = useState("PC/RE/JI915011/2506")
  const [startDate, setStartDate] = useState(dayjs("2025-05-12"))
  const [endDate, setEndDate] = useState(dayjs("2026-07-23"))
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<DataType | null>(null)
  const screens = useBreakpoint()

  const showModal = (record: DataType) => {
    setSelectedRecord(record)
    setIsModalVisible(true)
  }

  const handleCancel = () => {
    setIsModalVisible(false)
  }


  const columns: ColumnsType<DataType> = [
    {
      title: "Our Quote Reference",
      dataIndex: "ourQuoteReference",
      key: "ourQuoteReference",
      render: (text) => <span className="text-[14px] text-[#00698C] font-roboto">{text}</span>,
    },
    {
      title: "Customer Reference",
      dataIndex: "customerReference",
      key: "customerReference",
      render: (text) => <span className="text-[15px]  text-[#E96600]   font-roboto">{text}</span>,
    },
    {
      title: "Requestor",
      dataIndex: "requestor",
      key: "requestor",
      render: (_, record) => (
        <div className="text-[16px]">
          <div className="font-medium text-gray-700 font-roboto ">{record.requestorName}</div>
          <div className="text-gray-600 font-roboto">{record.requestorEmail}</div>
        </div>
      ),
    },
    {
      title: "Quote Total",
      dataIndex: "quoteTotal",
      key: "quoteTotal",
      render: (text) => <span className="text-[15px] text-black font-roboto">{text}</span>,
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      render: (text) => <span className="text-[15px] text-black font-roboto">{text}</span>,
    },
    {
      title: "Currency",
      dataIndex: "currency",
      key: "currency",
      render: (text) => <span className="text-[15px] text-black font-roboto">{text}</span>,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <span 
          className={`text-[15px] px-2 py-1 rounded-full font-roboto ${
            status === 'Active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {status}
        </span>
      ),
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size={8}>
          <Button
            type="link"
            icon={<EditOutlined />}
            size="large"
            className="text-blue-500 p-0 h-auto min-w-0 hover:text-blue-600 font-roboto"
            onClick={() => showModal(record)}
          />
          <Button
            type="link"
            icon={<DownloadOutlined />}
            size="small"
            className="text-gray-500 p-0 h-auto min-w-0 hover:text-gray-600 font-roboto"
          />
          <Button
            type="link"
            icon={<PrinterOutlined />}
            size="small"
            className="text-gray-500 p-0 h-auto min-w-0 hover:text-gray-600 font-roboto"
          />
          <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center font-roboto">
            <span className="text-white text-xs font-roboto">✓</span>
          </div>
        </Space>
      ),
    },
  ]

  const handleSearch = () => {
    console.log("Search clicked", { referenceNumber, startDate, endDate, statusFilter })
  }

  const filteredData = statusFilter 
    ? data.filter(item => item.status === statusFilter)
    : data

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-8xl mx-auto">
        {/* Header */}
        <div className="text-center lg:mb-8 font-roboto">
          <h1 className="text-[32px] font-medium text-black lg:mb-8 p-8 mt-10 lg:mt-0 font-roboto">Saved Order</h1>

          {/* Search Section */}
          <div className="bg-[#222934] max-w-7xl mx-auto rounded-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <div className="flex flex-col">
                <label className="text-white text-sm mb-2 text-left">Status</label>
                <Select
                  value={statusFilter}
                  onChange={setStatusFilter}
                  className="w-32"
                  size="large"
                  placeholder="All Status"
                  allowClear
                >
                  <Option value="Active">Active</Option>
                  <Option value="Inactive">Inactive</Option>
                </Select>
              </div>

              <div className="flex flex-col">
                <label className="text-white text-sm mb-2 text-left">Reference number</label>
                <Select
                  value={referenceNumber}
                  onChange={setReferenceNumber}
                  className="w-64"
                  size="large"
                  suffixIcon={<DownOutlined className="text-gray-400" />}
                >
                  <Option value="PC/RE/JI915011/2506">PC/RE/JI915011/2506</Option>
                </Select>
              </div>

              <div className="flex flex-col">
                <label className="text-white text-sm mb-2 text-left">Start Date</label>
                <DatePicker
                  value={startDate}
                  onChange={setStartDate}
                  format="DD/M/YYYY"
                  className="w-64"
                  size="large"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-white text-sm mb-2 text-left">End Date</label>
                <DatePicker value={endDate} onChange={setEndDate} format="DD/M/YYYY" className="w-64" size="large" />
              </div>

              <div className="flex flex-col justify-end">
                <Button
                  type="primary"
                  onClick={handleSearch}
                  className="bg-yellow-500 border-yellow-500 hover:bg-yellow-600 hover:border-yellow-600 h-10 px-6 rounded-md mt-6"
                  icon={<SearchOutlined />}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: "auto" }}  className="!max-w-[85vw] bg-white rounded-lg shadow-sm overflow-hidden font-roboto">
          <Table
            columns={columns}
            dataSource={filteredData}
            pagination={false}
            scroll={{ x: screens.md ? 1200 : 800 }}
            className="custom-saved-order-table"
            size="middle"
          />
<div className="mt-14">

</div>
          {/* Pagination */}
          {/* <div className="flex justify-center py-6 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2">
              <Button type="text" className="text-gray-400 hover:text-gray-600">
                {"<"}
              </Button>
              <Button type="primary" className="bg-gray-800 border-gray-800 min-w-[32px] h-8 text-sm">
                1
              </Button>
              <Button type="text" className="text-gray-600 hover:text-gray-800 min-w-[32px] h-8 text-sm">
                2
              </Button>
              <Button type="text" className="text-gray-600 hover:text-gray-800 min-w-[32px] h-8 text-sm">
                3
              </Button>
              <Button type="text" className="text-gray-600 hover:text-gray-800 min-w-[32px] h-8 text-sm">
                4
              </Button>
              <Button type="text" className="text-gray-600 hover:text-gray-800 min-w-[32px] h-8 text-sm">
                5
              </Button>
              <Button type="text" className="text-gray-400 hover:text-gray-600">
                {">"}
              </Button>
            </div>
          </div> */}
        </div>
      </div>

      {/* Edit Modal */}
    {selectedRecord && (
  <EditInfoModal
    visible={isModalVisible}
    onCancel={handleCancel}
    onSubmit={(values) => {
      console.log("Submitted values:", values)
      setIsModalVisible(false)
    }}
    initialValues={{
      ourQuoteReference: selectedRecord.ourQuoteReference,
      customerReference: selectedRecord.customerReference,
      requestor: selectedRecord.requestorName, 
      currency: selectedRecord.currency,
    }}
  />
)}


      <style jsx global>{`
        .custom-saved-order-table .ant-table-thead > tr > th {
          background-color: #222934 !important;
          color: white !important;
          font-weight: 500 !important;
          font-size: 16px !important;
          padding: 16px 12px !important;
          border: none !important;
          text-align: left !important;
          font-family: 'Roboto', sans-serif !important;
        }
        
        .custom-saved-order-table .ant-table-tbody > tr > td {
          padding: 16px 12px !important;
          font-size: 12px !important;
          border-bottom: 1px solid #f0f0f0 !important;
          vertical-align: middle !important;
          background-color: white !important;
        }
        
        .custom-saved-order-table .ant-table-tbody > tr:nth-child(even) > td {
          background-color: #f8fafc !important;
        }
        
        .custom-saved-order-table .ant-table-tbody > tr:hover > td {
          background-color: #f1f5f9 !important;
        }
        
        .ant-select-selector {
          background-color: white !important;
          border: 1px solid #d1d5db !important;
        }
        
        .ant-picker {
          background-color: white !important;
          border: 1px solid #d1d5db !important;
        }
      `}</style>
    </div>
  )
}