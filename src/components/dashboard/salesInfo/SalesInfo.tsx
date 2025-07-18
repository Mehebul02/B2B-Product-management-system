"use client";

import React from "react";
import { Table, Button } from "antd";
import type { ColumnsType } from "antd/es/table";
// import { RightOutlined } from "@ant-design/icons";
import "./customeTable.css"
// Define TypeScript data type
interface SalesData {
  key: string;
  company: string;
  price: string;
  salePrice: string;
  quantity: number;
}

// Sample Data
const data: SalesData[] = [
  {
    key: "1",
    company: "Sick",
    price: "$255,22,005",
    salePrice: "$256,22,009",
    quantity: 205,
  },
  {
    key: "2",
    company: "Foxline",
    price: "$255,22,005",
    salePrice: "$256,22,009",
    quantity: 155,
  },
  {
    key: "3",
    company: "Bitcino",
    price: "$255,22,005",
    salePrice: "$256,22,009",
    quantity: 55,
  },
  {
    key: "4",
    company: "Euchner",
    price: "$255,22,005",
    salePrice: "$256,22,009",
    quantity: 96,
  },
  {
    key: "5",
    company: "Beckhoff",
    price: "$255,22,005",
    salePrice: "$256,22,009",
    quantity: 80,
  },
];

// Table columns
const columns: ColumnsType<SalesData> = [
  {
    title: "Company Name",
    dataIndex: "company",
    key: "company",
    className: "text-black font-medium",
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    className: "text-black",
  },
  {
    title: "Sale Price",
    dataIndex: "salePrice",
    key: "salePrice",
    className: "text-black",
  },
  {
    title: "Quantity",
    dataIndex: "quantity",
    key: "quantity",
    className: "text-black",
  },
];

const SalesInformation: React.FC = () => {
  return (
    <div className="bg-[#f9f9f9] p-6 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-roboto font-semibold">Sales Information</h2>
        <Button className="bg-[#1f2937] text-white px-4 py-1 rounded-md hover:bg-[#111827] font-roboto">
          View All
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={data}
        pagination={{
          pageSize: 5,
          showSizeChanger: false,
          className: "text-center",
          itemRender: (_, type, originalElement) => {
            if (type === "prev") return <span className="px-2">&#8592;</span>;
            if (type === "next") return <span className="px-2">&#8594;</span>;
            return originalElement;
          },
        }}
        bordered={false}
        rowClassName={() => "bg-white"}
        className="rounded-xl font-roboto overflow-hidden custom-table"
      />
    </div>
  );
};

export default SalesInformation;
