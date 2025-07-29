/* eslint-disable @typescript-eslint/no-explicit-any */

"use client"


import { Button, Input, Table, Row, Col, Typography, Form } from "antd"
import { useRouter } from "next/navigation"
import type { ColumnsType } from "antd/es/table"

const { Title, Text } = Typography

interface ProductType {
  key: string
  position: number
  brand: string
  product: string
  leadTime: string
  quantity: number
  price: string
  total: string
}

const productData: ProductType[] = [
  {
    key: "1",
    position: 1,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "2",
    position: 2,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "3",
    position: 3,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "4",
    position: 4,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "5",
    position: 5,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "6",
    position: 6,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "7",
    position: 7,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "8",
    position: 8,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "9",
    position: 9,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
  {
    key: "10",
    position: 10,
    brand: "ALLEN BRADLEY",
    product: "1756F-PNT2 C01",
    leadTime: "est. 04-OCT2025",
    quantity: 1,
    price: "39.58 EUR",
    total: "39.58 EUR",
  },
]

export default function OrderDetails() {
  const router = useRouter()
  // const [, setSelectedPeriod] = useState<string | undefined>(undefined)

  const productColumns: ColumnsType<ProductType> = [
    {
      title: "Position",
      dataIndex: "position",
      key: "position",
      align: "center",
      width: 80,
    },
    {
      title: "Brand",
      dataIndex: "brand",
      key: "brand",
      width: 120,
    },
    {
      title: "Product",
      dataIndex: "product",
      key: "product",
      width: 150,
    },
    {
      title: "Lead Time",
      dataIndex: "leadTime",
      key: "leadTime",
      width: 120,
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
      align: "center",
      width: 80,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      align: "center",
      width: 100,
    },
    {
      title: "Total",
      dataIndex: "total",
      key: "total",
      align: "center",
      width: 100,
    },
  ]

  return (
    <div style={{ minHeight: "100vh", padding: "24px" }}>
      {/* Header */}
      <Row justify="space-between" align="top" style={{ marginBottom: "24px" }}>
        <Col>
          <Title level={4} style={{ color: "#dc2626", marginBottom: "8px" }}>
            Orders Details
          </Title>
          <Text style={{ fontSize: "14px", color: "#666", display: "block", marginBottom: "8px" }}>
            PC/RE/IJ915011/2506 / 24/06/2025 15:47 - PO-Number: P18473
          </Text>
          <Text strong style={{ fontSize: "16px", color: "#2563eb" }}>
            Total: 731.77 EUR
          </Text>
        </Col>
        <Col>
          <Button
            size="small"
            style={{
              backgroundColor: "#374151",
              borderColor: "#374151",
              color: "white",
              padding: "0 16px",
            }}
            onClick={() => router.back()}
          >
            ← Back
          </Button>
        </Col>
      </Row>

      {/* Main Content - Customer Details and Delivery Address */}
      <Row gutter={32} style={{ marginBottom: "32px" }}>
        {/* Left Column - Customer Details */}
        <Col span={12}>
          <Title level={5} style={{ marginBottom: "16px", color: "#374151" }}>
            Customer Details
          </Title>
          <Form layout="vertical">
            <Form.Item label="Your Full Name">
              <Input placeholder="Anil Gupta" />
            </Form.Item>
            <Form.Item label="Company Name/ Business Name">
              <Input placeholder="AMT engineering Services Ltd" />
            </Form.Item>
            <Form.Item label="Contact Email Address">
              <Input placeholder="anil@amtengineering.com" />
            </Form.Item>
            <Form.Item label="Business Email Address">
              <Input placeholder="anil@amtengineering.com" />
            </Form.Item>
            <Form.Item label="Business Phone Number">
              <Input placeholder="+44 1234 567" />
            </Form.Item>
          </Form>
        </Col>

        {/* Right Column - Delivery Address */}
        <Col span={12}>
          <Title level={5} style={{ marginBottom: "16px", color: "#374151" }}>
            Delivery Address
          </Title>
          <Form layout="vertical">
            <Form.Item label="Address">
              <Input placeholder="1-10 Praed Street, Paddington" />
            </Form.Item>
            <Form.Item label="City">
              <Input placeholder="Prague" />
            </Form.Item>
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item label="ZIP Code">
                  <Input placeholder="NW2 5NG W2 1NY" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="City">
                  <Input placeholder="United Kingdom" />
                </Form.Item>
              </Col>
            </Row>
          </Form>

          {/* Financial Summary */}
          <div style={{ marginTop: "24px" }}>
            <Row justify="space-between" style={{ marginBottom: "8px" }}>
              <Col>
                <Text strong>Shipping charge</Text>
              </Col>
              <Col>
                <Text>: N/A</Text>
              </Col>
            </Row>
            <Row justify="space-between" style={{ marginBottom: "8px" }}>
              <Col>
                <Text strong>VAT</Text>
              </Col>
              <Col>
                <Text>: $1,239.58 EUR</Text>
              </Col>
            </Row>
            <Row justify="space-between">
              <Col>
                <Text strong>Sub Total</Text>
              </Col>
              <Col>
                <Text>: $3,239.58 EUR</Text>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>

      {/* Payment and Order Details Section */}
      <Row gutter={32} style={{ marginBottom: "32px" }}>
        {/* Left Column - Payment and Order Info */}
        <Col span={12}>
          <Title level={5} style={{ marginBottom: "16px", color: "#374151" }}>
            Payment
          </Title>
          <Form layout="vertical">
            <Form.Item label="Payment method" style={{ marginBottom: "24px" }}>
              <Input placeholder="Bank" />
            </Form.Item>
            <Form.Item label="Order Number">
              <Input placeholder="PC/RE/IJ915011/2506" />
            </Form.Item>
            <Form.Item label="PO Number">
              <Input placeholder="P18473" />
            </Form.Item>
            <Form.Item label="Order Date">
              <Input placeholder="24/06/2025 15:47" />
            </Form.Item>
          </Form>
        </Col>

        {/* Right Column - Client and Status */}
        <Col span={12}>
          <div style={{ paddingTop: "45px" }}>
            <Form layout="vertical">
              <Form.Item label="Client">
                <Input placeholder="AMT engineering Services Ltd" />
              </Form.Item>
              <Form.Item label="Order by">
                <Input placeholder="SHK" />
              </Form.Item>
              <Form.Item label="Status">
                <Input placeholder="New" />
              </Form.Item>
            </Form>
          </div>
        </Col>
      </Row>

      {/* If You're Outside of UK Section */}
      <div style={{ marginBottom: "32px" }}>
        <Title level={5} style={{ marginBottom: "8px", color: "#374151" }}>
          If You&apos;re Outside of UK
        </Title>
        <Text style={{ color: "#666" }}>Collection from MM Warehouse</Text>
      </div>

      {/* Products Table */}
      <div>
        <Title level={5} style={{ marginBottom: "16px", color: "#374151" }}>
          Open Orders Products
        </Title>
        <Table
          columns={productColumns}
          dataSource={productData}
          pagination={false}
          size="small"
          style={{ backgroundColor: "white", borderRadius: "8px" }}
          components={{
            header: {
              cell: (props: any) => (
                <th
                  {...props}
                  style={{
                    ...props.style,
                    backgroundColor: "#374151",
                    color: "white",
                    fontWeight: 500,
                    fontSize: "13px",
                    padding: "12px 8px",
                    borderBottom: "1px solid #4b5563",
                  }}
                />
              ),
            },
          }}
        />
      </div>
    </div>
  )
}
