"use client";

import React, { useState } from "react";
import { Input, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";

const { Search } = Input;

interface Order {
  key: string;
  orderId: string;
  customer: string;
  date: string;
  total: string;
  status: "Shipped" | "Processing" | "Delivered";
}

// Sample data
const orderData: Order[] = [
  {
    key: "1",
    orderId: "ORD12345",
    customer: "Tech Solutions Inc.",
    date: "2023-08-15",
    total: "$5,000",
    status: "Shipped",
  },
  {
    key: "2",
    orderId: "ORD12346",
    customer: "Global Innovations Ltd.",
    date: "2023-08-16",
    total: "$10,000",
    status: "Processing",
  },
  {
    key: "3",
    orderId: "ORD12347",
    customer: "Future Systems Corp.",
    date: "2023-08-17",
    total: "$2,500",
    status: "Delivered",
  },
  {
    key: "4",
    orderId: "ORD12348",
    customer: "Apex Industries",
    date: "2023-08-18",
    total: "$7,500",
    status: "Shipped",
  },
  {
    key: "5",
    orderId: "ORD12349",
    customer: "Pinnacle Enterprises",
    date: "2023-08-19",
    total: "$12,000",
    status: "Processing",
  },
  {
    key: "6",
    orderId: "ORD12350",
    customer: "Summit Technologies",
    date: "2023-08-20",
    total: "$3,000",
    status: "Delivered",
  },
  {
    key: "7",
    orderId: "ORD12351",
    customer: "Horizon Dynamics",
    date: "2023-08-21",
    total: "$6,000",
    status: "Shipped",
  },
  {
    key: "8",
    orderId: "ORD12352",
    customer: "Zenith Solutions",
    date: "2023-08-22",
    total: "$9,000",
    status: "Processing",
  },
  {
    key: "9",
    orderId: "ORD12353",
    customer: "Vanguard Systems",
    date: "2023-08-23",
    total: "$4,500",
    status: "Delivered",
  },
  {
    key: "10",
    orderId: "ORD12354",
    customer: "Nexus Innovations",
    date: "2023-08-24",
    total: "$11,000",
    status: "Shipped",
  },
];

// Table columns
const columns: ColumnsType<Order> = [
  {
    title: "Order ID",
    dataIndex: "orderId",
    key: "orderId",
  },
  {
    title: "Customer",
    dataIndex: "customer",
    key: "customer",
  },
  {
    title: "Date",
    dataIndex: "date",
    key: "date",
  },
  {
    title: "Total",
    dataIndex: "total",
    key: "total",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: Order["status"]) => {
      let color = "";
      switch (status) {
        case "Shipped":
          color = "blue";
          break;
        case "Processing":
          color = "orange";
          break;
        case "Delivered":
          color = "green";
          break;
        default:
          color = "gray";
      }
      return (
        <Tag color={color} key={status}>
          {status}
        </Tag>
      );
    },
  },
];

const OrdersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = orderData.filter(
    (item) =>
      item.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 rounded-xl">
      <div className="flex justify-between items-center mb-6 gap-4 flex-wrap">
        <h1 className="text-2xl font-bold">Orders</h1>
        <Search
          placeholder="Search orders"
          allowClear
          enterButton
          size="large"
          onSearch={(value) => setSearchTerm(value)}
          className="max-w-md w-full"
        />
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        pagination={{
          pageSize: 10,
          showSizeChanger: false,
          itemRender: (_, type, originalElement) => {
            if (type === "prev") return <span className="px-2">&#8592;</span>;
            if (type === "next") return <span className="px-2">&#8594;</span>;
            return originalElement;
          },
        }}
        bordered={false}
        rowClassName={() => "hover:bg-gray-50"}
        className="rounded-xl overflow-hidden custom-table-header"
      />
    </div>
  );
};

export default OrdersPage;