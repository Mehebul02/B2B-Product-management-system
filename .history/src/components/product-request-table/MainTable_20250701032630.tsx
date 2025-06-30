/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState } from "react"
import {
  Button,
  Input,
  Table,
  Space,
  Row,
  Col,
  Typography,
  Select,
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
import { LuDelete } from "react-icons/lu"

const { Title, Text } = Typography

const productList = [
  {
    name: "Product-Name/Part",
    brand: "Allen-Bradly",
    price: "$500",
    eta: "15 Days",
    total: "780.222",
    hsCode: "5882265265",
    coo: "Germany",
    weight: "440522 KG",
    quantity: 24,
  },
  {
    name: "Other Product",
    brand: "Siemens",
    price: "$100",
    eta: "30 Days",
    total: "1000.000",
    hsCode: "9988776655",
    coo: "Japan",
    weight: "123000 KG",
    quantity: 10,
  },
]


const allBrands = Array.from(
  new Set(productList.map((p) => p.brand))
).filter(Boolean) as string[]

interface QuotationRow {
  key: string
  id: number
  productName: string
  brand?: string
  quantity: number | string
  price: string
  eta: string
  total: string
  hsCode: string
  coo: string
  weight: string
  isProductValid?: boolean
}

export default function QuotationTable() {
  const [dataSource, setDataSource] = useState<QuotationRow[]>([
    {
      key: "1",
      id: 1,
      productName: "",
      brand: "",
      quantity: "",
      price: "",
      eta: "",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
      isProductValid: undefined,
    },
  ])

  const addRows = (count: number) => {
    const newRows = Array.from({ length: count }, (_, i) => ({
      key: `${dataSource.length + i + 1}`,
      id: dataSource.length + i + 1,
      productName: "",
      brand: "",
      quantity: "",
      price: "",
      eta: "",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
      isProductValid: undefined,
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
          const matched = productList.find(
            (p) => p.name.toLowerCase() === value.toLowerCase()
          )
          if (matched) {
            return {
              ...row,
              productName: matched.name,
              brand: matched.brand,
              price: matched.price,
              eta: matched.eta,
              total: matched.total,
              hsCode: matched.hsCode,
              coo: matched.coo,
              weight: matched.weight,
              quantity: matched.quantity,
              isProductValid: true,
            }
          } else {
            return {
              ...row,
              productName: value,
              brand: "",
              price: "",
              eta: "",
              total: "",
              hsCode: "",
              coo: "",
              weight: "",
              quantity: "",
              isProductValid: false,
            }
          }
        }


        return { ...row, [field]: value }
      })
    )
  }

  const columns: ColumnsType<QuotationRow> = [
    { title: "#", dataIndex: "id", width: 50, align: "center" },
    {
      title: "Brand",
      dataIndex: "brand",
      width: 150,
      render: (text, record) => {
        if (record.isProductValid === false) {

          return (
            <Select
              size="small"
              style={{
                width: "100%", 
                border: '1px solid transparent',
              }}
              placeholder="Select brand"
              value={text || undefined}
              onChange={(value) => updateRow(record.key, "brand", value)}
              options={allBrands.map((brand) => ({
                label: brand,
                value: brand,
              }))}
              allowClear
            />
          )
        }

        return <Text>{text || "-"}</Text>
      },
    },
    {
      title: "Product Name",
      dataIndex: "productName",
      width: 200,
      render: (text, record) => (
        <Input
          value={text}
          size="small"
         
          onChange={(e) => updateRow(record.key, "productName", e.target.value)}
          style={{
            backgroundColor:
              record.isProductValid === false
                ? "#fff1f0"
                : record.isProductValid
                  ? "#f6ffed"
                  : undefined,
            border: '1px solid transparent',
            padding: '4px 11px',
          }}
        />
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
          style={{ textAlign: "center" , border: '1px solid transparent', 
    padding: '4px 11px', }}
          onChange={(e) => updateRow(record.key, "quantity", e.target.value)}
          placeholder="0"
        />
      ),
    },
    { title: "Price", dataIndex: "price", width: 100 },
    { title: "ETA", dataIndex: "eta", width: 120 },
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
          size="large"
          icon={<LuDelete />}
          onClick={() => deleteRow(record.key)}
        />
      ),
    },
  ]

  return (
    <div style={{ background: "#fff" }}>
      <div
        style={{
          background: "#e6f7ff",
          padding: "12px 24px",
          borderBottom: "1px solid #d9d9d9",
        }}
      >
        <Title level={4} style={{ margin: 0, color: "#1890ff" }}>
          Total: 882.** EUR ({dataSource.length} Rows)
        </Title>
      </div>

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
              <Space>
                <Text strong>Download Quotation</Text>
                <Button size="small" icon={<DownloadOutlined />}>
                  XLS
                </Button>
                <Button size="small" icon={<FileTextOutlined />}>
                  PDF
                </Button>
              </Space>
              <Space>
                <Text strong>Select Currency</Text>
                <Button.Group size="small">
                  <Button type="primary">EUR</Button>
                  <Button>GBP</Button>
                  <Button>USD</Button>
                </Button.Group>
              </Space>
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
                style={{
                  background: "#faad14",
                  borderColor: "#faad14",
                  color: "#000",
                }}
              >
                Add to Cart
              </Button>
            </Space>
          </Col>
          <Col>
            <Button danger type="text" onClick={() => setDataSource([])}>
              Clear All Rows
            </Button>
          </Col>
        </Row>
      </div>

      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={false}
        size="small"
        scroll={{ x: 1200 }}
      />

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
          >
            1 Row
          </Button>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(10)}
          >
            10 Rows
          </Button>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(50)}
          >
            50 Rows
          </Button>
        </Space>
      </div>
    </div>
  )
}
