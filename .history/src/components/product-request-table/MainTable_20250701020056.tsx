"use client"

import { useState } from "react"
import {
  Button,
  Select,
  Input,
  Table,
  Space,
  Row,
  Col,
  Typography,
} from "antd"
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

// Product list
const productList = [
  {
    name: "Product-Name/Part",
    price: "$500",
    eta: "15 Days",
    total: "780.222",
    hsCode: "5882265265",
    coo: "Germany",
    weight: "440522 KG",
  },
  {
    name: "Other Product",
    price: "$100",
    eta: "30 Days",
    total: "1000.000",
    hsCode: "9988776655",
    coo: "Japan",
    weight: "123000 KG",
  },
]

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
  isProductValid?: boolean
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
      coo: "Germany",
      weight: "440522 KG",
      isProductValid: true,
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
      isProductValid: false,
    },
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
      isProductValid: false,
    }))
    setDataSource([...dataSource, ...newRows])
  }

  const deleteRow = (key: string) => {
    setDataSource(dataSource.filter((row) => row.key !== key))
  }

  const updateRow = (key: string, field: string, value: any) => {
    setDataSource((prev) =>
      prev.map((row) => {
        if (row.key !== key) return row

        if (field === "productName") {
          const matched = productList.find((p) => p.name === value)
          if (matched) {
            return {
              ...row,
              productName: matched.name,
              price: matched.price,
              eta: matched.eta,
              total: matched.total,
              hsCode: matched.hsCode,
              coo: matched.coo,
              weight: matched.weight,
              isProductValid: true,
            }
          } else {
            return {
              ...row,
              productName: value,
              isProductValid: false,
              price: "",
              eta: "",
              total: "",
              hsCode: "",
              coo: "",
              weight: "",
            }
          }
        }

        return { ...row, [field]: value }
      })
    )
  }

  const columns: ColumnsType<QuotationRow> = [
    {
      title: "#",
      dataIndex: "id",
      width: 50,
      align: "center",
    },
    {
      title: "Brand",
      dataIndex: "brand",
      width: 150,
      render: (text, record) => (
        <Select
          value={text}
          size="small"
          style={{ width: "100%" }}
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
      width: 200,
      render: (text, record) => (
        <Select
          value={text || undefined}
          placeholder="Select product"
          size="small"
          bordered={false}
          style={{
            width: "100%",
            backgroundColor: record.isProductValid === false
              ? "#fff1f0"
              : record.isProductValid
              ? "#f6ffed"
              : undefined,
          }}
          onChange={(value) => updateRow(record.key, "productName", value)}
        >
          {productList.map((product) => (
            <Option key={product.name} value={product.name}>
              {product.name}
            </Option>
          ))}
        </Select>
      ),
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      width: 100,
      render: (text, record) => (
        <Input
          value={text}
          size="small"
          bordered={false}
          style={{ textAlign: "center" }}
          onChange={(e) => updateRow(record.key, "quantity", e.target.value)}
        />
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      width: 100,
      render: (text, record) => (
        <Text style={{ color: record.hasError ? "#ff4d4f" : undefined }}>
          {text}
        </Text>
      ),
    },
    {
      title: "ETA",
      dataIndex: "eta",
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
    { title: "Total", dataIndex: "total", width: 100 },
    { title: "HS Code", dataIndex: "hsCode", width: 120 },
    { title: "COO", dataIndex: "coo", width: 80 },
    { title: "Weight", dataIndex: "weight", width: 120 },
    {
      title: "Action",
      key: "action",
      width: 80,
      align: "center",
      render: (_, record) => (
        <Button
          type="text"
          danger
          size="small"
          icon={<DeleteOutlined />}
          onClick={() => deleteRow(record.key)}
        />
      ),
    },
  ]

  return (
    <div style={{ background: "#fff" }}>
      <div style={{ background: "#e6f7ff", padding: "12px 24px", borderBottom: "1px solid #d9d9d9" }}>
        <Title level={4} style={{ margin: 0, color: "#1890ff" }}>Total: 882.** EUR</Title>
      </div>

      <div style={{ padding: "16px 24px", background: "#fafafa", borderBottom: "1px solid #d9d9d9" }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Space size="large">
              <Space>
                <Text strong>Download Quotation</Text>
                <Button size="small" icon={<DownloadOutlined />}>XLS</Button>
                <Button size="small" icon={<FileTextOutlined />}>PDF</Button>
              </Space>
              <Space>
                <Text strong>Select Currency</Text>
                <Button.Group size="small">
                  <Button type="primary">EUR</Button>
                  <Button>GBP</Button>
                  <Button>USD</Button>
                </Button.Group>
              </Space>
              <Button type="primary" icon={<SendOutlined />} style={{ background: "#434343", borderColor: "#434343" }}>Request Quote</Button>
              <Button type="primary" icon={<ShoppingCartOutlined />} style={{ background: "#faad14", borderColor: "#faad14", color: "#000" }}>Add to Cart</Button>
            </Space>
          </Col>

          <Col>
            <Space>
              <Select defaultValue="price" style={{ width: 140 }} size="middle">
                <Option value="price">Sort by Price</Option>
                <Option value="name">Sort by Name</Option>
                <Option value="date">Sort by Date</Option>
              </Select>
              <Button danger type="text">Clear All Row</Button>
            </Space>
          </Col>
        </Row>
      </div>

      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        size="small"
        scroll={{ x: 1200 }}
        rowClassName={(record) => (record.hasError ? "ant-table-row-error" : "")}
      />

      <div style={{ padding: "16px 24px", background: "#fafafa", borderTop: "1px solid #d9d9d9" }}>
        <Space>
          <Button type="primary" size="small" icon={<PlusOutlined />} onClick={() => addRows(1)} style={{ background: "#434343", borderColor: "#434343" }}>1 Row</Button>
          <Button type="primary" size="small" icon={<PlusOutlined />} onClick={() => addRows(10)} style={{ background: "#434343", borderColor: "#434343" }}>10 Rows</Button>
          <Button type="primary" size="small" icon={<PlusOutlined />} onClick={() => addRows(50)} style={{ background: "#434343", borderColor: "#434343" }}>50 Rows</Button>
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
