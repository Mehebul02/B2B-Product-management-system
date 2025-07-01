/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { IoIosArrowDown } from "react-icons/io";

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

} from "@ant-design/icons"
import type { ColumnsType } from "antd/es/table"
import { LuDelete } from "react-icons/lu"
import BottomSection from "./BottomSection"
import { ProductRow } from "@/types"

import { MdAddCircleOutline } from "react-icons/md"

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

const allBrands = Array.from(new Set(productList.map((p) => p.brand))).filter(
  Boolean
) as string[]

export default function QuotationTable() {
  const [dataSource, setDataSource] = useState<ProductRow[]>([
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
              quantity: String(matched.quantity),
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

        if (field === "quantity") {
          return { ...row, quantity: String(value) }
        }

        return { ...row, [field]: value }
      })
    )
  }

  const columns: ColumnsType<ProductRow> = [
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
              style={{ width: "100%" }}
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
          onChange={(e) =>
            updateRow(record.key, "productName", e.target.value)
          }
          style={{
            backgroundColor:
              record.isProductValid === false
                ? "#fff1f0"
                : record.isProductValid
                  ? "#f6ffed"
                  : undefined,
            border: "1px solid transparent",
            padding: "4px 11px",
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
          style={{
            textAlign: "center",
            border: "1px solid transparent",
            padding: "4px 11px",
          }}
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
          size="small"
          icon={<LuDelete />}
          onClick={() => deleteRow(record.key)}
        />
      ),
    },
  ]

  return (
    <div style={{ background: "#fff", paddingBottom: 24 }}>
      <div
        style={{
          background: "#e6f7ff",
          padding: "12px 24px",
          borderRadius: "8px ",
          marginBottom: 16,
        }}
      >
        <Title level={4} style={{ margin: 0, color: "#00698C" }}>
          Total: 882.** EUR ({dataSource.length} Rows)
        </Title>
      </div>

      {/* Responsive Top Control Section */}
      <div
  style={{
    padding: "16px 24px",
    borderBottom: "1px solid #d9d9d9",
  }}
>
  <Row gutter={[8, 8]} justify="space-between" align="bottom" wrap>
    <Col xs={24} sm={24} md={16}>
      <Row gutter={[16, 8]} wrap>
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-start' }}>
{/* Download Quotation */}
        <Col >
          <Space direction="vertical" size={8}>
            <Text style={{ color: "#222934", fontSize: 16 }} strong>
              Download Quotation
            </Text>
            <Space wrap>
              <Button size="small" icon={<DownloadOutlined />}>
                XLS
              </Button>
              <Button size="small" icon={<FileTextOutlined />}>
                PDF
              </Button>
            </Space>
          </Space>
        </Col>

        {/* Select Currency */}
        <Col >
          <Space direction="vertical" size={8}>
            <Text style={{ color: "#222934", fontSize: 16 }} strong>
              Select Currency
            </Text>
            <Button.Group size="small">
              <Button
                style={{
                  background: "#222934",
                  borderColor: "#00698C",
                  fontSize: "12px",
                  color: "#fff",
                }}
                type="primary"
              >
                EUR
              </Button>
              <Button>GBP</Button>
              <Button>USD</Button>
            </Button.Group>
          </Space>
        </Col>

        {/* Action Buttons - Fixed */}
        <Col >
        <Text></Text>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-start', marginTop: '12px' }}>
            
            <Button 
              className="!p-6 !text-[17px]"
              type="primary"
              icon={<SendOutlined />}
              style={{
                background: "#222934",
                borderColor: "#434343",
                color: "#ffffff",
                flex: 1,
                minWidth: 0
              }}
            >
              Request Quote
            </Button>
            <Button 
              className="!p-6 !text-[17px]"
              type="primary"
              icon={<MdAddCircleOutline />}
              style={{
                background: "#faad14",
                borderColor: "#faad14",
                color: "#222934",
                flex: 1,
                minWidth: 0
              }}
            >
              Add to Cart
            </Button>
          </div>
        </Col>
        </div>
      </Row>
    </Col>

    <Col xs={24} sm={24} md={8} style={{ 
  display: 'flex', 
  justifyContent: 'flex-end', 
  gap: '16px',
  alignItems: 'center'
}}>
  <Button 
    type="text"
    style={{
      color: '#222934',
      fontSize: '16px',
      fontWeight: 'medium',
      padding: '4px 8px',
      height: 'auto',
      border:'1px solid #00698C'
    }}
  >
    Sort by Price
    <IoIosArrowDown/>
  </Button>
  <Button 
    danger 
    type="text" 
    onClick={() => setDataSource([])}
    style={{
      padding: '4px 8px',
      height: 'auto',
      border:'1px solid red'
    }}
  >
    Clear All Rows
  </Button>
</Col>
  </Row>
</div>

      {/* Table with horizontal scroll */}
   <div style={{ overflowX: "auto", width: "100%" }}>
  <Table
    columns={columns}
    dataSource={dataSource}
    pagination={false}
    size="small"
    scroll={{ x: "max-content" }}
    bordered
    style={{ minWidth: "900px" }}
  />
</div>



      {/* Bottom section */}
      <BottomSection dataSource={dataSource} setDataSource={setDataSource} />
    </div>
  )
}
