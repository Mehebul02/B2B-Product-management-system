"use client";

import React, { useState } from "react";
import { Input, Button, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";

const { Search } = Input;

interface Supplier {
  key: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  markupMargin: string;
  currency: string;
}

// Sample data
const supplierData: Supplier[] = [
  {
    key: "1",
    name: "Tech Solutions Inc.",
    email: "contact@techsolutions.com",
    status: "Active",
    markupMargin: "15%",
    currency: "USD",
  },
  {
    key: "2",
    name: "Global Retailers Ltd.",
    email: "info@globalretailers.com",
    status: "Inactive",
    markupMargin: "10%",
    currency: "EUR",
  },
  {
    key: "3",
    name: "Innovative Designs Co.",
    email: "support@innovativesdesigns.com",
    status: "Active",
    markupMargin: "20%",
    currency: "GBP",
  },
  {
    key: "4",
    name: "Eco-Friendly Products LLC",
    email: "sales@ecofriendlyproducts.com",
    status: "Active",
    markupMargin: "12%",
    currency: "CAD",
  },
  {
    key: "5",
    name: "Luxury Goods Corp.",
    email: "service@luxurygoods.com",
    status: "Inactive",
    markupMargin: "18%",
    currency: "AUD",
  },
];

// Table columns
const columns: ColumnsType<Supplier> = [
  {
    title: "Supplier Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status: 'Active' | 'Inactive') => (
      <Tag color={status === 'Active' ? 'green' : 'red'}>
        {status}
      </Tag>
    ),
  },
  {
    title: "Markup Margin",
    dataIndex: "markupMargin",
    key: "markupMargin",
  },
  {
    title: "Currency",
    dataIndex: "currency",
    key: "currency",
  },
  {
    title: "Actions",
    key: "actions",
    render: () => (
      <Button type="link" className="text-blue-500">
        Edit
      </Button>
    ),
  },
];

const SupplierList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = supplierData.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-2 rounded-xl">
      <div className="flex justify-between items-center mb-4 gap-2 flex-wrap">
        <Search
          placeholder="Search suppliers"
          allowClear
          onSearch={(value) => setSearchTerm(value)}
          className="max-w-sm w-full"
          size="middle"
        />
        <Button className="border border-gray-300 px-5 py-1 rounded-md">
          Add Supplier
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={filteredData}
        pagination={{
          pageSize: 5,
          showSizeChanger: false,
          itemRender: (_, type, originalElement) => {
            if (type === "prev") return <span className="px-2">&#8592;</span>;
            if (type === "next") return <span className="px-2">&#8594;</span>;
            return originalElement;
          },
        }}
        bordered={false}
        rowClassName={() => "bg-white"}
        className="rounded-xl overflow-hidden custom-table-header"
      />
    </div>
  );
};

export default SupplierList;