"use client"

import { Button, Input, Select, Table } from "antd"
import { ArrowLeftOutlined } from "@ant-design/icons"
import type { ColumnsType } from "antd/es/table"

const { Option } = Select

interface ProductDataType {
  key: string
  position: number
  brand: string
  product: string
  leadTime: string
  quantity: number
  price: string
  total: string
}

const productData: ProductDataType[] = [
  {
    key: "1",
    position: 1,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "2",
    position: 2,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "3",
    position: 3,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "4",
    position: 4,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "5",
    position: 5,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "6",
    position: 6,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "7",
    position: 7,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "8",
    position: 8,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "9",
    position: 9,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "10",
    position: 10,
    brand: "ALLEN BRADLEY",
    product: "140MT-D6E-C20",
    leadTime: "est. 04-OCT-2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
]

export default function OrderDetails() {
  const columns: ColumnsType<ProductDataType> = [
    {
      title: "Position",
      dataIndex: "position",
      key: "position",
      width: 80,
      align: "center",
      render: (text) => <span className="text-xs">{text}</span>,
    },
    {
      title: "Brand",
      dataIndex: "brand",
      key: "brand",
      width: 140,
      align: "center",
      render: (text) => <span className="text-xs font-medium">{text}</span>,
    },
    {
      title: "Product",
      dataIndex: "product",
      key: "product",
      width: 140,
      align: "center",
      render: (text) => <span className="text-xs">{text}</span>,
    },
    {
      title: "Lead Time",
      dataIndex: "leadTime",
      key: "leadTime",
      width: 140,
      align: "center",
      render: (text) => <span className="text-xs">{text}</span>,
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      width: 80,
      align: "center",
      render: (text) => <span className="text-xs">{text}</span>,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      width: 100,
      align: "center",
      render: (text) => <span className="text-xs">{text}</span>,
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      width: 100,
      align: "center",
      render: (text) => <span className="text-xs font-medium">{text}</span>,
    },
  ]

  return (
    <>
      <div className="min-h-screen p-6 my-10">
        <div className="">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-lg font-medium text-red-600">Orders Details</h1>
            <Button
              type="primary"
              icon={<ArrowLeftOutlined />}
              className="bg-gray-700 border-gray-700 hover:bg-gray-600 text-sm px-4 h-8"
            >
              Back
            </Button>
          </div>

          {/* Order Reference */}
          <div className="mb-2">
            <p className="text-sm text-gray-800 font-medium">
              PC/RE/II915011/2506 / 24/06/2025 15:47 - PO-Number: P18473
            </p>
          </div>

          {/* Total */}
          <div className="mb-8">
            <p className="text-base font-medium text-blue-600">Total: 731.77 EUR</p>
          </div>

          {/* Order Information Section */}
          <div className="grid grid-cols-2 gap-8 mb-8">
            {/* Left Column - Form Fields */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order ID</label>
                <Input value="PC/RE/II915011/2506" className="h-9 text-sm" readOnly />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">PO-Number</label>
                <Input value="P18473" className="h-9 text-sm" readOnly />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order Date</label>
                <Input value="24/06/2025 15:47" className="h-9 text-sm" readOnly />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                <Input value="MM Engineering Services Ltd" className="h-9 text-sm" readOnly />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Order by</label>
                <Select value="Since" className="w-full custom-select" size="middle">
                  <Option value="Since">Since</Option>
                  <Option value="Other">Other</Option>
                </Select>
              </div>
            </div>

            {/* Right Column - Status */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Status</h3>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-gray-700 rounded-full mr-3"></span>
                  New
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-gray-700 rounded-full mr-3"></span>
                  Your order is registered
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <span className="w-1.5 h-1.5 bg-gray-700 rounded-full mr-3"></span>
                  Products that are already send/invoiced
                </li>
              </ul>
            </div>
          </div>

          {/* Products Table */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-base font-medium text-gray-900">Open Orders Products</h2>
            </div>

            <Table
              columns={columns}
              dataSource={productData}
              pagination={false}
              className="custom-products-table"
              size="small"
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-products-table .ant-table-thead > tr > th {
          background-color: #374151 !important;
          color: white !important;
          font-weight: 500 !important;
          font-size: 13px !important;
          padding: 12px 8px !important;
          border: none !important;
          text-align: center !important;
        }
        
        .custom-products-table .ant-table-tbody > tr > td {
          padding: 10px 8px !important;
          font-size: 12px !important;
          border-bottom: 1px solid #f0f0f0 !important;
          text-align: center !important;
        }
        
        .custom-products-table .ant-table-tbody > tr:nth-child(even) {
          background-color: #fafafa !important;
        }
        
        .custom-products-table .ant-table-tbody > tr:hover > td {
          background-color: #f0f9ff !important;
        }
        
        .custom-select .ant-select-selector {
          height: 36px !important;
          font-size: 14px !important;
          border: 1px solid #d1d5db !important;
        }
        
        .custom-select .ant-select-selection-item {
          font-size: 14px !important;
          line-height: 34px !important;
        }
      `}</style>
    </>
  )
}
