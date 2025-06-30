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
      productName: "Product-Name/Part",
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
        <Select
          value={text || undefined}
          placeholder="Select product"
          style={{ width: "100%" }}
          size="small"
          bordered={false}
          onChange={(value) => updateRow(record.key, "productName", value)}
        >
          <Option value="Product-Name/Part">Product-Name/Part</Option>
          <Option value="Other Product">Other Product</Option>
        </Select>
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
      render: (text, record) => <Text style={{ color: record.hasError ? "#ff4d4f" : undefined }}>{text}</Text>,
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
            <div
              style={{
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
    <div style={{ background: "#fff" }}>
      {/* Header Section */}
      <div
        style={{
          background: "#e6f7ff",
          padding: "12px 24px",
          borderBottom: "1px solid #d9d9d9",
        }}
      >
        <Title level={4} style={{ margin: 0, color: "#1890ff" }}>
          Total: 882.** EUR
        </Title>
      </div>

      {/* Controls Bar */}
      <div
        style={{
          padding: "16px 24px",
          background: "#fafafa",
          borderBottom: "1px solid #d9d9d9",
        }}
      >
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
                <Button
                  type="primary"
                  icon={<SendOutlined />}
                  style={{ background: "#434343", borderColor: "#434343" }}
                >
                  Request Quote
                </Button>
                <Button
                  type="primary"
                  icon={<ShoppingCartOutlined />}
                  style={{ background: "#faad14", borderColor: "#faad14", color: "#000" }}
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
        rowClassName={(record) => (record.hasError ? "ant-table-row-error" : "")}
      />

      {/* Footer Controls */}
      <div
        style={{
          padding: "16px 24px",
          background: "#fafafa",
          borderTop: "1px solid #d9d9d9",
        }}
      >
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(1)}
            style={{ background: "#434343", borderColor: "#434343" }}
          >
            1 Rows
          </Button>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(10)}
            style={{ background: "#434343", borderColor: "#434343" }}
          >
            10 Row
          </Button>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(50)}
            style={{ background: "#434343", borderColor: "#434343" }}
          >
            50 Row
          </Button>
        </Space>
      </div>

      <style jsx global>{`
        .ant-table-row-error {
          background-color: #fff2f0 !important;
        }
        .ant-table-row-error:hover > td {
          background-color: #fff2f0 !important;
        }
      `}</style>
    </div>
  )
}
