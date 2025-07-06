"use client";

import React, { useState } from "react";
import { Input, Table } from "antd";
import type { ColumnsType } from "antd/es/table";

const { Search } = Input;

interface Customer {
  key: string;
  name: string;
  email: string;
  country: string;
  address: string;
  phone: string;
}

// Sample data
const customerData: Customer[] = [
  {
    key: "1",
    name: "Agib",
    email: "contact@techsolutions.com",
    country: "Bangladesh",
    address: "13/D RND Banasree, Dhaka",
    phone: "+126546544",
  },
  {
    key: "2",
    name: "Seam",
    email: "info@globalretailers.com",
    country: "Canada",
    address: "Province, Postal Code",
    phone: "+126546544",
  },
  {
    key: "3",
    name: "Mahmud",
    email: "support@innovativedesigns.com",
    country: "Germany",
    address: "Hauptstraße 25 10115 Berlin Germany",
    phone: "+126546544",
  },
  {
    key: "4",
    name: "Zisan",
    email: "sales@ecofriendlyproducts.com",
    country: "Australia",
    address: "101 Queen Street Melbourne, VIC 3000 Australia",
    phone: "+126546544",
  },
  {
    key: "5",
    name: "Anik",
    email: "service@luxurygoods.com",
    country: "USA",
    address: "1234 Elm Street Springfield, IL 62701 United States",
    phone: "+126546544",
  },
];

// Table columns
const columns: ColumnsType<Customer> = [
  {
    title: "Customer Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Email",
    dataIndex: "email",
    key: "email",
  },
  {
    title: "Country",
    dataIndex: "country",
    key: "country",
  },
  {
    title: "Address",
    dataIndex: "address",
    key: "address",
  },
  {
    title: "Phone Number",
    dataIndex: "phone",
    key: "phone",
  },
];

const CustomerList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = customerData.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-2 rounded-xl">
      <div className="flex justify-between items-center mb-4 gap-2 flex-wrap">
        <Search
          placeholder="Search customers"
          allowClear
          onSearch={(value) => setSearchTerm(value)}
          className="max-w-sm w-full"
          size="middle"
        />
        {/* <Button className="border border-gray-300 px-5 py-1 rounded-md">
          Add Customer
        </Button> */}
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

export default CustomerList;