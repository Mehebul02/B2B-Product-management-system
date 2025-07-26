"use client"

import { Table, Button, Checkbox, Row, Col } from "antd"
import { InfoCircleOutlined } from "@ant-design/icons"
import Link from "next/link"
import { ColumnsType } from "antd/es/table"
import Container from "../shared/Container"
import "./table.css"
const orderItems = Array.from({ length: 10 }, (_, index) => ({
  key: index + 1,
  position: index + 1,
  brand: "ALLEN BRADLEY",
  product: "I LIGHT-DIM-C10",
  leadTime: "est. 04 OCT 2023",
  quantity: 1,
  price: "39.58 EUR",
  total: "39.58 EUR",
}))

const columns: ColumnsType<typeof orderItems[0]> = [
  {
    title: "Position",
    dataIndex: "position",
    key: "position",
    width: 100,
    className:"text-black font-roboto text-[13px]",
  },
  {
    title: "Brand",
    dataIndex: "brand",
    key: "brand",
    width: 150,
    className: " text-black font-roboto text-[13px]",
  },
  {
    title: "Product",
    dataIndex: "product",
    key: "product",
    width: 160,
    className:"text-black font-roboto text-[13px]",
  },
  {
    title: "Lead Time",
    dataIndex: "leadTime",
    key: "leadTime",
    width: 160,
    className:"text-black font-roboto text-[13px]",
  },
  {
    title: "Quantity",
    dataIndex: "quantity",
    key: "quantity",
    width: 100,
    className:"text-black font-roboto text-[13px]",
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    width: 130,
    className:"text-black font-roboto text-[13px]",
  },
  {
    title: "Total",
    dataIndex: "total",
    key: "total",
    width: 130,
    className:"text-black font-roboto text-[13px]",
  },
]

export default function OrderProducts() {
  return (
    <Container>
      <div className="   ">
        <h1 className="text-2xl font-bold px-2 py-2 font-roboto"> Open Orders Products</h1>
        <div className="bg-white shadow-md rounded-md p-4">
          {/* Scrollable wrapper */}
          <div style={{ overflowX: "auto" }} className='!max-w-[85vw]'>
            <Table
              dataSource={orderItems}
              columns={columns}
              pagination={false}
              scroll={{ x: "max-content" }} // Enables horizontal scroll
              size="middle"
              bordered
              style={{ minWidth: 900 }}
            />
          </div>

          {/* Summary Section */}
          <div className="mt-8">
            <Row justify="end" gutter={[16, 16]}>
              <Col>
                <div className="text-base font-semibold">Sub Total :</div>
              </Col>
              <Col>
                <div className="text-base font-semibold">20</div>
              </Col>
              <Col>
                <div className="text-lg font-bold">51,299.58 EUR</div>
              </Col>
              <Col>
                <div className="text-lg font-bold">53,299.58 EUR</div>
              </Col>
            </Row>
          </div>

          {/* Checkboxes and Info */}
          <div className="mt-8 space-y-4">
            <Row justify="space-between" align="middle">
              <Col>
                <Checkbox>
                  Plain Shipping required (It&apos;s for only UK Customers)
                </Checkbox>
              </Col>
              <Col>
            
                {/* <Tooltip title="Shipping note information"> */}
                <div className="flex items-center justify-center gap-3 space-x-2">
                   Shipping Note
                  <InfoCircleOutlined style={{ fontSize: 16, color: "#999" }} />
                </div>
                {/* </Tooltip> */}
              </Col>
            </Row>

            <Checkbox>
              Agree to our Terms & Conditions
            </Checkbox>

            <div className="pt-4">
              <Link href="/add-to-cart/shipping-cart">
                <Button
                  type="primary"
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-8 py-2 rounded"
                >
                  Check Out
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
