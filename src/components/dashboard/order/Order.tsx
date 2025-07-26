/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Input, Button, Table, Select, Dropdown, Menu, Pagination } from "antd"
import { SearchOutlined, DownloadOutlined, MoreOutlined } from "@ant-design/icons"
import { useState } from "react"
// import { useRouter } from "next/navigation"
import Link from "next/link"

const { Option } = Select

interface Order {
  id: string
  customer: string
  date: string
  total: string
  status: "Shipped" | "Processing" | "Delivered"
}

export default function AllOrdersPage() {
  // const router = useRouter()
  const [searchText, setSearchText] = useState("")
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined)
  const [dateFilter, setDateFilter] = useState<string | undefined>(undefined)
  const [customerFilter, setCustomerFilter] = useState<string | undefined>(undefined)

  const initialOrders: Order[] = [
    { id: "ORD12345", customer: "Tech Solutions Inc.", date: "2023-08-15", total: "$5,000", status: "Shipped" },
    { id: "ORD12346", customer: "Global Innovations Ltd.", date: "2023-08-16", total: "$10,000", status: "Processing" },
    { id: "ORD12347", customer: "Future Systems Corp.", date: "2023-08-17", total: "$2,500", status: "Delivered" },
    { id: "ORD12348", customer: "Apex Industries", date: "2023-08-18", total: "$7,500", status: "Processing" },
    { id: "ORD12349", customer: "Pinnacle Enterprises", date: "2023-08-19", total: "$12,000", status: "Shipped" },
    { id: "ORD12350", customer: "Summit Technologies", date: "2023-08-20", total: "$3,000", status: "Delivered" },
    { id: "ORD12351", customer: "Horizon Dynamics", date: "2023-08-21", total: "$6,000", status: "Shipped" },
    { id: "ORD12352", customer: "Zenith Solutions", date: "2023-08-22", total: "$9,000", status: "Processing" },
    { id: "ORD12353", customer: "Vanguard Systems", date: "2023-08-23", total: "$4,500", status: "Delivered" },
    { id: "ORD12354", customer: "Nexus Innovations", date: "2023-08-24", total: "$11,000", status: "Shipped" },
  ]

  const [orders, setOrders] = useState<Order[]>(initialOrders)

  const handleStatusChange = (orderId: string, newStatus: "Shipped" | "Processing" | "Delivered") => {
    setOrders((prevOrders) =>
      prevOrders.map((order) => (order.id === orderId ? { ...order, status: newStatus } : order)),
    )
  }

  // const handleOrderDetailsClick = (orderId: string) => {
  //   router.push(`/dashboard/order/${orderId}`)
  // }

  const columns = [
    {
      title: "Order ID",
      dataIndex: "id",
      key: "id",
      className: " text-center ",
    },
    {
      title: "Customer",
      dataIndex: "customer",
      key: "customer",
      className: " text-center ",
    },
    {
      title: "Date",
      dataIndex: "date",
      key: "date",
      className: " text-center ",
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      className: " text-center ",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      className: " text-center ",
      render: (status: "Shipped" | "Processing" | "Delivered", record: Order) => (
        <Select
          value={status}
          onChange={(newStatus) => handleStatusChange(record.id, newStatus)}
          className="w-32"
          bordered={false}
          style={{
            backgroundColor:
              status === "Shipped"
                ? "#dcfce7"
                : status === "Processing"
                  ? "#fef9c3"
                  : status === "Delivered"
                    ? "#dbeafe"
                    : "#f3f4f6",
            borderRadius: "9999px", // Full rounded
            color:
              status === "Shipped"
                ? "#16a34a"
                : status === "Processing"
                  ? "#d97706"
                  : status === "Delivered"
                    ? "#2563eb"
                    : "#4b5563",
            fontWeight: 500,
          }}
          dropdownStyle={{ backgroundColor: "#ffffff", borderRadius: "8px", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
        >
          <Option value="Shipped">Shipped</Option>
          <Option value="Processing">Processing</Option>
          <Option value="Delivered">Delivered</Option>
        </Select>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      className: " text-center ",
      render: (_: any, record: Order) => (
        <Dropdown
          overlay={
            <Menu>
              <Link href={`/dashboard/order/${record.id}`}>
              <Menu.Item key="details" >
                Order Details
              </Menu.Item>
              </Link>
            </Menu>
          }
          trigger={["click"]}
        >
          <Button type="text" icon={<MoreOutlined className="text-gray-500" />} />
        </Dropdown>
      ),
    },
  ]

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchText.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchText.toLowerCase())
    const matchesStatus = statusFilter ? order.status === statusFilter : true
    // Add more filter logic for date and customer if needed
    return matchesSearch && matchesStatus
  })

  return (
    <div className="bg-gray-100  min-h-screen">
      <div className="max-w-8xl mx-auto bg-white rounded-lg  p-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
          <Input
            placeholder="Search Orders"
            prefix={<SearchOutlined className="text-gray-400" />}
            className="w-full md:max-w-xs h-10 rounded-lg border-gray-300"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <div className="flex items-center space-x-4">
            <Select
              placeholder="Status"
              className="w-32 h-10 rounded-lg"
              onChange={(value) => setStatusFilter(value)}
              value={statusFilter}
            >
              <Option value={undefined}>All Statuses</Option>
              <Option value="Shipped">Shipped</Option>
              <Option value="Processing">Processing</Option>
              <Option value="Delivered">Delivered</Option>
            </Select>
            <Select
              placeholder="Date"
              className="w-32 h-10 rounded-lg"
              onChange={(value) => setDateFilter(value)}
              value={dateFilter}
            >
              <Option value={undefined}>All Dates</Option>
              <Option value="today">Today</Option>
              <Option value="last7days">Last 7 Days</Option>
            </Select>
            <Select
              placeholder="Customer"
              className="w-32 h-10 rounded-lg"
              onChange={(value) => setCustomerFilter(value)}
              value={customerFilter}
            >
              <Option value={undefined}>All Customers</Option>
              <Option value="techsolutions">Tech Solutions</Option>
              <Option value="globalinnovations">Global Innovations</Option>
            </Select>
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              className="bg-gray-800 hover:bg-gray-900 border-gray-800 hover:border-gray-900 text-white h-10 rounded-lg font-medium px-6"
            >
              Download
            </Button>
          </div>
        </div>

        {/* Table Section */}
        <Table
          columns={columns}
          dataSource={filteredOrders}
          pagination={false}
          className="order-table"
          rowClassName="hover:bg-gray-50"
          bordered={false}
          style={{ border: "none" }}
          components={{
            header: {
              wrapper: (props: any) => (
                <thead {...props} className="bg-gray-800 text-white text-sm font-semibold uppercase tracking-wider" />
              ),
            },
            body: {
              row: (props: any) => <tr {...props} className="border-b border-gray-200 last:border-b-0" />,
            },
          }}
        />

        {/* Pagination */}
        <div className="flex justify-end mt-6">
          <Pagination defaultCurrent={1} total={filteredOrders.length} pageSize={10} showSizeChanger={false} />
        </div>
      </div>
    </div>
  )
}
