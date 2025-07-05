/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { IoIosArrowDown } from "react-icons/io";
import "./table.css";
import { useState } from "react";
import {
  Button,
  Input,
  Table,
  Space,
  Row,
  Col,
  Typography,
  Select,
} from "antd";
import {
  DownloadOutlined,
  FileTextOutlined,
  
} from "@ant-design/icons";
import { BsSend } from "react-icons/bs";

import type { ColumnsType } from "antd/es/table";
import { LuDelete } from "react-icons/lu";
import BottomSection from "./BottomSection";
import { ProductRow } from "@/types";
import { MdAddCircleOutline } from "react-icons/md";
import RFQModal from "./RFQ-Modal";
import Image from "next/image";
import { union } from "@/assets";

const { Title, Text } = Typography;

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
];

const allBrands = Array.from(
  new Set(productList.map((p) => p.brand))
).filter(Boolean) as string[];

export default function QuotationTable() {
      const [isModalOpen, setIsModalOpen] = useState(false)
  const [dataSource, setDataSource] = useState<ProductRow[]>(
    Array.from({ length: 20 }, (_, i) => ({
      key: String(i + 1),
      id: i + 1,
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
  );

  const deleteRow = (key: string) => {
    setDataSource(dataSource.filter((row) => row.key !== key));
  };

  const updateRow = (key: string, field: string, value: any) => {
    setDataSource((prev) =>
      prev.map((row) => {
        if (row.key !== key) return row;

        if (field === "productName") {
          const matched = productList.find(
            (p) => p.name.toLowerCase() === value.toLowerCase()
          );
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
            };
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
            };
          }
        }

        if (field === "quantity") {
          return { ...row, quantity: String(value) };
        }

        return { ...row, [field]: value };
      })
    );
  };

  const columns: ColumnsType<ProductRow> = [
    { title: "#", dataIndex: "id", width: 50, align: "center" },
    {
      title: "Brand",
      dataIndex: "brand",
      width: 150,
      align: "center",
      render: (text, record) => {
        if (record.isProductValid === false) {
          return (
            <Select
              size="small"
              style={{ width: "100%" }}
              className="font-roboto"
              placeholder="Select brand"
              value={text || undefined}
              onChange={(value) => updateRow(record.key, "brand", value)}
              options={allBrands.map((brand) => ({
                label: brand,
                value: brand,
              }))}
              allowClear
            />
          );
        }

        return <Text className="font-roboto">{text || ""}</Text>;
      },
    },
    {
      title: "Product Name",
      dataIndex: "productName",
      width: 200,
      align: "center",
      render: (text, record) => (
        <Input
          value={text}
          size="small"
          className="font-roboto"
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
      align: "center",
      filteredValue: null,
      filterDropdown: undefined,
      render: (text) => (
        <Input
          value={text}
          size="small"
          readOnly
          bordered={false}
          className="font-roboto"
          style={{
            textAlign: "center",
            backgroundColor: "transparent",
            padding: 0,
            color: "#222",
            fontSize: 14,
            cursor: "default",
          }}
        />
      ),
    },
    { title: "Price", dataIndex: "price", width: 100, align: "center" },
    { title: "ETA", dataIndex: "eta", width: 120, align: "center" },
    { title: "Total", dataIndex: "total", width: 100, align: "center" },
    { title: "HS Code", dataIndex: "hsCode", width: 120, align: "center" },
    { title: "COO", dataIndex: "coo", width: 80, align: "center" },
    { title: "Weight", dataIndex: "weight", width: 120, align: "center" },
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
          className="font-roboto"
        />
      ),
    },
  ];

  return (
    <div style={{ background: "#fff", paddingBottom: 24 }} className="font-roboto mb-10 px-4">
      <div
        style={{
          background: "#e6f7ff",
          padding: "12px 24px",
          borderRadius: "8px",
          marginBottom: 16,
        }}
      >
        <Title level={4} style={{ margin: 0, color: "#00698C" }} className="font-roboto">
          Total: 882.** EUR ({dataSource.length} Rows)   |  Shipping Cost: 22.22 EUR
        </Title>
      </div>

        <p  className="flex gap-2 items-center font-roboto text-base border border-black    " style={{ padding: "12px 24px", borderRadius:'8px', marginBottom: 16 }}>
          <Image src={union} alt="union" width={50} height={50} className="w-4"/>
          Pricing excludes shipping. Delivery options and costs will be provided upon order confirmation
        </p>

      <div
        style={{
          padding: "16px 24px",
          borderBottom: "1px solid #d9d9d9",
        }}
      >
        <Row gutter={[8, 8]} justify="space-between" align="bottom" wrap>
          <Col xs={24} sm={24} md={16}>
            <Row gutter={[16, 8]} wrap>
              <div
                style={{
                  display: "flex",
                  gap: "8px",
                  justifyContent: "flex-start",
                  flexWrap: "wrap",
                }}
              >
                <Col>
                  <Space direction="vertical" size={4}>
                    <Text style={{ color: "#222934", fontSize: 16 }} strong className="font-roboto">
                      Download Quotation
                    </Text>
                    <Space wrap>
                      <Button size="small" icon={<DownloadOutlined />} className="font-roboto">
                        XLS
                      </Button>
                      <Button size="small" icon={<FileTextOutlined />} className="font-roboto">
                        PDF
                      </Button>
                    </Space>
                  </Space>
                </Col>

                <Col>
                  <Space direction="vertical" size={4}>
                    <Text style={{ color: "#222934", fontSize: 16 }} strong className="font-roboto">
                      Select Currency
                    </Text>
                    <Button.Group size="small">
                      <Button
                        className="font-roboto"
                        style={{
                          background: "#222934",
                          borderColor: "#00698C",
                          fontSize: "12px",
                          color: "#fff",
                        }}
                        type="primary"
                      >
                        GBP
                      </Button>
                      <Button className="font-roboto">EUR</Button>
                      <Button className="font-roboto">USD</Button>
                    </Button.Group>
                  </Space>
                </Col>

                <Col>
                  <Text className="font-roboto"></Text>
                  <div style={{ display: "flex", gap: "8px", marginTop: 12 }}>
                    {/* <Button
                    className=" !text-[17px] font-roboto p-2 px-4 h-[41px] !hover:bg-[#e3e6eb]"
                      type="primary"
                      icon={<BsSend />}
                      style={{
                        background: "#222934",
                        borderColor: "#434343",
                        color: "#ffffff",
                      }}
                    >
                      Request Quote
                    </Button> */}
                       <Button onClick={() => setIsModalOpen(true)}
                className=" !text-[17px] font-roboto p-2 px-4 h-[41px] !hover:bg-[#e3e6eb]"
                type="primary"
                icon={<BsSend />}
                style={{
                    background: "#222934",
                    borderColor: "#434343",
                    color: "#ffffff",
                }}
            >
                Request Quote
            </Button>
            <RFQModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}/>
                    <Button
                      className=" !text-[17px] font-roboto p-2 px-4 h-[41px] "
                      type="primary"
                      icon={<MdAddCircleOutline />}
                      style={{
                        background: "#FFD83C",
                        fontWeight: "500",
                        color: "#222934",
                      }}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </Col>
              </div>
            </Row>
          </Col>

          <Col
            xs={24}
            sm={24}
            md={8}
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "16px",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              type="text"
              className="font-roboto"
              style={{
                color: "#222934",
                fontSize: "16px",
                fontWeight: "medium",
                padding: "4px 8px",
                height: "auto",
                border: "1px solid #00698C",
              }}
            >
              Sort by Price
              <IoIosArrowDown />
            </Button>

            <Button
              danger
              type="text"
              className="font-roboto"
              onClick={() => {
                setDataSource((prev) =>
                  prev.map((row) => ({
                    ...row,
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
                );
              }}
              style={{
                padding: "4px 8px",
                height: "auto",
                border: "1px solid red",
              }}
            >
              Clear All Rows
            </Button>
          </Col>
        </Row>
      </div>

      <div style={{ overflowX: "auto", width: "100%" }}>
        <Table
          columns={columns}
          dataSource={dataSource}
          pagination={false}
          size="small"
          scroll={{ x: "max-content" }}
          bordered
          style={{ minWidth: "900px" }}
          className="custom-table font-roboto"
        />
      </div>
{/* bottom section  */}
      <BottomSection dataSource={dataSource} setDataSource={setDataSource} />
      
    </div>
  );
}
