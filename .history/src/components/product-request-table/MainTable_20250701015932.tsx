"use client"

import { useState } from "react"
import { Button, Select, Input, Table, Space, Row, Col, Typography } from "antd"
import {
  DownloadOutlined,
  FileTextOutlined,
  SendOutlined,
  ShoppingCartOutlined,
  DeleteOutlined,
  PlusOutlined,
} from "@ant-design/icons"
import type { ColumnsType } from "antd/es/table"

const { Title, Text } = Typography
const { Option } = Select

// Mock product database
const productDatabase = {
  "Product-Name/Part": {
    price: "$500",
    eta: "15 Days",
    total: "780.222",
    hsCode: "5882265265",
    coo: "Coo",
    weight: "440522 KG",
  },
  "Allen-Bradley Motor": {
    price: "$750",
    eta: "20 Days",
    total: "950.500",
    hsCode: "8501234567",
    coo: "USA",
    weight: "25.5 KG",
  },
  "Siemens PLC": {
    price: "$1200",
    eta: "10 Days",
    total: "1440.000",
    hsCode: "8537109090",
    coo: "Germany",
    weight: "3.2 KG",
  },
  "Schneider Contactor": {
    price: "$85",
    eta: "7 Days",
    total: "102.000",
    hsCode: "8536490000",
    coo: "France",
    weight: "0.8 KG",
  },
}

interface QuotationRow {
  key: string
  id: number
  brand: string
  productName: string
  quantity: number | string
  price: string
  eta: string
  total: string
  hsCode: string
  coo: string
  weight: string
  hasError?: boolean
  isValidProduct?: boolean
}

export default function QuotationTable() {
  const [dataSource, setDataSource] = useState<QuotationRow[]>([
    {
      key: "1",
      id: 1,
      brand: "Allen-Bradly",
      productName: "Product-Name/Part",
      quantity: 24,
      price: "$500",
      eta: "15 Days",
      total: "780.222",
      hsCode: "5882265265",
      coo: "Coo",
      weight: "440522 KG",
    },
    {
      key: "2",
      id: 2,
      brand: "Allen-Bradly",
      productName: "",
      quantity: 0,
      price: "No Price",
      eta: "No Days",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
      hasError: true,
    },
    ...Array.from({ length: 18 }, (_, i) => ({
      key: `${i + 3}`,
      id: i + 3,
      brand: "Allen-Bradly",
      productName: "",
      quantity: "",
      price: "",
      eta: "",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
    })),
  ])

  const addRows = (count: number) => {
    const newRows = Array.from({ length: count }, (_, i) => ({
      key: `${dataSource.length + i + 1}`,
      id: dataSource.length + i + 1,
      brand: "Allen-Bradly",
      productName: "",
      quantity: "",
      price: "",
      eta: "",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
    }))
    setDataSource([...dataSource, ...newRows])
  }

  const deleteRow = (key: string) => {
    setDataSource(dataSource.filter((row) => row.key !== key))
  }

  const updateRow = (key: string, field: string, value: any) => {
    setDataSource(dataSource.map((row) => (row.key === key ? { ...row, [field]: value } : row)))
  }

  const validateAndPopulateProduct = (key: string, productName: string) => {
    const productData = productDatabase[productName as keyof typeof productDatabase]

    if (productData) {
      // Product found - populate all fields
      setDataSource(
        dataSource.map((row) =>
          row.key === key
            ? {
                ...row,
                productName,
                price: productData.price,
                eta: productData.eta,
                total: productData.total,
                hsCode: productData.hsCode,
                coo: productData.coo,
                weight: productData.weight,
                hasError: false,
                isValidProduct: true,
              }
            : row,
        ),
      )
    } else {
      // Product not found - mark as error
      setDataSource(
        dataSource.map((row) =>
          row.key === key
            ? {
                ...row,
                productName,
                hasError: true,
                isValidProduct: false,
              }
            : row,
        ),
      )
    }
  }

  const columns: ColumnsType<QuotationRow> = [
    {
      title: "#",
      dataIndex: "id",
      key: "id",
      width: 50,
      align: "center",
    },
    {
      title: "Brands",
      dataIndex: "brand",
      key: "brand",
      width: 150,
      render: (text, record) => (
        <Select
          value={text}
          style={{ width: "100%" }}
          size="small"
          bordered={false}
          onChange={(value) => updateRow(record.key, "brand", value)}
        >
          <Option value="Allen-Bradly">Allen-Bradly</Option>
          <Option value="Siemens">Siemens</Option>
          <Option value="Schneider">Schneider</Option>
        </Select>
      ),
    },
    {
      title: "Product-Name/Part",
      dataIndex: "productName",
      key: "productName",
      width: 200,
      render: (text, record) => (
        <Input
          value={text}
          placeholder="Type product name"
          size="small"
          bordered={false}
          style={{
            width: "100%",
            backgroundColor:
              record.isValidProduct === true ? "#f6ffed" : record.isValidProduct === false ? "#fff2f0" : "transparent",
            borderLeft:
              record.isValidProduct === true
                ? "3px solid #52c41a"
                : record.isValidProduct === false
                  ? "3px solid #ff4d4f"
                  : "none",
          }}
          onChange={(e) => {
            const value = e.target.value
            updateRow(record.key, "productName", value)

            // Validate and populate after a short delay
            setTimeout(() => {
              validateAndPopulateProduct(record.key, value)
            }, 500)
          }}
          onPressEnter={(e) => {
            const value = (e.target as HTMLInputElement).value
            validateAndPopulateProduct(record.key, value)
          }}
        />
      ),
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      width: 100,
      render: (text, record) => (
        <Input
          value={text}
          size="small"
          bordered={false}
          style={{ textAlign: "center" }}
          placeholder="0"
          onChange={(e) => updateRow(record.key, "quantity", e.target.value)}
        />
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      width: 100,
      render: (text, record) => <Text type={record.hasError ? "danger" : undefined}>{text}</Text>,
    },
    {
      title: "ETA",
      dataIndex: "eta",
      key: "eta",
      width: 120,
      render: (text, record) => {
        if (!text) return <Text type="secondary">-</Text>

        return (
          <Space>
            <span
              style={{
                display: "inline-block",
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: record.hasError ? "#ff4d4f" : "#52c41a",
              }}
            />
            <Select
              value={text}
              size="small"
              bordered={false}
              style={{ width: 80 }}
              onChange={(value) => updateRow(record.key, "eta", value)}
            >
              <Option value="15 Days">15 Days</Option>
              <Option value="No Days">No Days</Option>
              <Option value="30 Days">30 Days</Option>
            </Select>
          </Space>
        )
      },
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      width: 100,
    },
    {
      title: "HS Code",
      dataIndex: "hsCode",
      key: "hsCode",
      width: 120,
    },
    {
      title: "COO",
      dataIndex: "coo",
      key: "coo",
      width: 80,
    },
    {
      title: "Weight",
      dataIndex: "weight",
      key: "weight",
      width: 120,
    },
    {
      title: "Action",
      key: "action",
      width: 80,
      align: "center",
      render: (_, record) => (
        <Button type="text" danger size="small" icon={<DeleteOutlined />} onClick={() => deleteRow(record.key)} />
      ),
    },
  ]

  return (
    <div className="bg-white">
      {/* Header Section */}
      <div className="bg-blue-50 px-6 py-3 border-b border-gray-200">
        <Title level={4} className="!m-0 !text-blue-600">
          Total: 882.** EUR
        </Title>
      </div>

      {/* Controls Bar */}
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <Row justify="space-between" align="middle">
          <Col>
            <Space size="large">
              {/* Download Section */}
              <Space>
                <Text strong>Download Quotation</Text>
                <Space>
                  <Button size="small" icon={<DownloadOutlined />}>
                    XLS
                  </Button>
                  <Button size="small" icon={<FileTextOutlined />}>
                    PDF
                  </Button>
                </Space>
              </Space>

              {/* Currency Section */}
              <Space>
                <Text strong>Select Currency</Text>
                <Button.Group size="small">
                  <Button type="primary">EUR</Button>
                  <Button>GBP</Button>
                  <Button>USD</Button>
                </Button.Group>
              </Space>

              {/* Action Buttons */}
              <Space>
                <Button type="primary" icon={<SendOutlined />} className="!bg-gray-800 !border-gray-800">
                  Request Quote
                </Button>
                <Button
                  type="primary"
                  icon={<ShoppingCartOutlined />}
                  className="!bg-yellow-500 !border-yellow-500 !text-black"
                >
                  Add to Cart
                </Button>
              </Space>
            </Space>
          </Col>

          <Col>
            <Space>
              <Select defaultValue="price" style={{ width: 140 }} size="middle">
                <Option value="price">Sort by Price</Option>
                <Option value="name">Sort by Name</Option>
                <Option value="date">Sort by Date</Option>
              </Select>
              <Button danger type="text">
                Clear All Row
              </Button>
            </Space>
          </Col>
        </Row>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        size="small"
        scroll={{ x: 1200 }}
        rowClassName={(record) => (record.hasError ? "error-row" : "")}
      />

      {/* Footer Controls */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(1)}
            className="!bg-gray-700 !border-gray-700"
          >
            1 Rows
          </Button>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(10)}
            className="!bg-gray-700 !border-gray-700"
          >
            10 Row
          </Button>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(50)}
            className="!bg-gray-700 !border-gray-700"
          >
            50 Row
          </Button>
        </Space>
      </div>

      <style jsx>{`
        :global(.error-row) {
          background-color: #fff2f0 !important;
        }
        :global(.error-row:hover > td) {
          background-color: #fff2f0 !important;
        }
      `}</style>
    </div>
  )
}
