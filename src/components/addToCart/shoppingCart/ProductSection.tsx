"use client"

import { Table, Card, Tag, Space } from "antd"
import { CheckOutlined, CloseOutlined } from "@ant-design/icons"
import "../table.css"
const ProductSection = () => {
  const products = [
    {
      key: "1",
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "20 Days",
      country: "USA",
    },
    {
      key: "2",
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "15 Days",
      country: "USA",
    },
    {
      key: "3",
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "10 Days",
      country: "USA",
    },
    {
      key: "4",
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "5 Days",
      country: "USA",
    },
    {
      key: "5",
      brand: "Allen-Bradly",
      partNumber: "Part Number",
      quantity: 1,
      unitPrice: 500,
      total: "780.222",
      eta: "8 Days",
      country: "USA",
    },
  ]

  const contactAgents = [
    { email: "Abcdhash565@gmail.com", active: true },
    { email: "safaazam56@gmail.com", active: false },
  ]

  const productColumns = [
    {
      title: "Brand",
      dataIndex: "brand",
      key: "brand",
      width: 120,
      className: "text-black font-roboto text-[13px]",
    },
    {
      title: "Part Number",
      dataIndex: "partNumber",
      key: "partNumber",
      width: 140,
      className: "text-black font-roboto text-[13px]",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      width: 100,
      className: "text-black font-roboto text-[13px]",
    },
    {
      title: "Unit Price",
      dataIndex: "unitPrice",
      key: "unitPrice",
      width: 120,
      className: "text-black font-roboto text-[13px]",
      render: (text: number) => `$${text}`,
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      width: 120,
      className: "text-black font-roboto text-[13px]",
    },
    {
      title: "ETA",
      dataIndex: "eta",
      key: "eta",
      width: 100,
      className: "text-black font-roboto text-[13px]",
    },
    {
      title: "Country of Origin",
      dataIndex: "country",
      key: "country",
      width: 140,
      className: "text-black font-roboto text-[13px]",
    },
  ]

  return (
    <section >
      {/* Products Table */}

      <h1 className="text-2xl font-bold px-2 py-2 font-roboto">Products</h1>
      <div
        className="bg-white shadow-md rounded-md p-4"
        style={{ overflowX: "auto" }}
      >
        <div style={{ overflowX: "auto" }} className='!max-w-[85vw]'>
          <Table
            dataSource={products}
            columns={productColumns}
            pagination={false}
            scroll={{ x: true }}
            bordered
            style={{ minWidth: 900 }}
          />
        </div>
      </div>

      {/* Contact Agents */}
      <h1 className="text-2xl font-bold px-2 py-2 font-roboto mt-4">
        Contact Agents for this Request/Order
      </h1>
      <Card
        title=""
        className="mb-8"
        headStyle={{ fontWeight: 600, fontSize: 18 }}
      >
        <Space wrap>
          {contactAgents.map((agent, index) => (
            <Tag
              key={index}
              color={agent.active ? "geekblue" : "default"}
              style={{
                padding: "8px 16px",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
              }}
            >
              {agent.email}
              {agent.active ? (
                <CheckOutlined className="ml-2 text-green-500" />
              ) : (
                <CloseOutlined className="ml-2 text-red-500" />
              )}
            </Tag>
          ))}
        </Space>
      </Card>
    </section>
  )
}

export default ProductSection
