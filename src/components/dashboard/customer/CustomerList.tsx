"use client"
import { useState } from "react"
import { Table, Input, Button, Dropdown, type MenuProps } from "antd"
import { SearchOutlined, PlusOutlined, MoreOutlined } from "@ant-design/icons"
import type { ColumnsType } from "antd/es/table"
import AddCustomerForm from "./AddCustomer"
import "../../dashboard/table-style.css"
import ShipPingCost from "./ShipingCost"
import ProfitMargin from "./ProfitMargin"

const { Search } = Input

// Customer interface and sample data
interface Customer {
  key: string;
  name: string;
  email: string;
  country: string;
  address: string;
  shippingCost: number;
  phone: string;
}

const customers: Customer[] = [
  {
    key: "1",
    name: "John Doe",
    email: "john@example.com",
    country: "USA",
    address: "123 Main St, New York",
    shippingCost: 50,
    phone: "123-456-7890",
  },
  {
    key: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    country: "Canada",
    address: "456 Maple Ave, Toronto",
    shippingCost: 60,
    phone: "987-654-3210",
  },
  // Add more sample customers as needed
];

export default function CustomerList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredData, setFilteredData] = useState<Customer[]>(customers)
  const [showModal, setShowModal] = useState(false)
  const [shipPingModal, setShipPingModal] = useState(false)
  const [profitMarginModal, setProfitMarginModal] = useState(false)
console.log(searchTerm);
  const handleSearch = (value: string) => {
    setSearchTerm(value)
    const filtered = customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(value.toLowerCase()) ||
        customer.email.toLowerCase().includes(value.toLowerCase()) ||
        customer.country.toLowerCase().includes(value.toLowerCase()),
    )
    setFilteredData(filtered)
  }

  const getActionItems = (): MenuProps["items"] => [
    // {
    //   key: "1",
    //   label: "View Details",
    //   onClick: () => console.log("View Details", record.name),
    // },
    {
      key: "2",
      label: "Add Shipping Cost",
      onClick: () => setShipPingModal(true),
    },
    {
      key: "3",
      label: "Add Profit Margin",
      onClick: () => setProfitMarginModal(true),
    },
  ]

  const columns: ColumnsType<Customer> = [
    { title: "Customer Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Country", dataIndex: "country", key: "country" },
    { title: "Address", dataIndex: "address", key: "address" },
    { title: "Shipping Cost", dataIndex: "shippingCost", key: "shippingCost" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    {
      title: "Action",
      key: "action",
      render: () => (
        <Dropdown menu={{ items: getActionItems() }} trigger={["click"]}>
          <Button icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ]

  return (
    <div style={{ padding: "24px", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <div style={{ backgroundColor: "white", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
        {/* Header */}
        <div
          style={{
            padding: "16px",
            borderBottom: "1px solid #f0f0f0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Search
            placeholder="Search Customer"
            allowClear
            style={{ width: 300 }}
            prefix={<SearchOutlined />}
            onSearch={handleSearch}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setShowModal(true)}
            style={{ backgroundColor: "#fadb14", color: "#000", fontWeight: 500 }}
          >
            Add Customer
          </Button>
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={filteredData}
          pagination={{ position: ["bottomCenter"], defaultPageSize: 10 }}
          scroll={{ x: "max-content" }}
        />
      </div>

      {/* Modal with form */}
      <AddCustomerForm open={showModal} onClose={() => setShowModal(false)} />
      <ShipPingCost open={shipPingModal} onClose={() => setShipPingModal(false)} />
      <ProfitMargin open={profitMarginModal} onClose={() => setProfitMarginModal(false)} />
    </div>
  )
}
