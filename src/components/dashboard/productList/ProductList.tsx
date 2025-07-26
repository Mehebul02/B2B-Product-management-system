"use client";

import React, { useState } from "react";
import { Input, Table, Image } from "antd";
import type { ColumnsType } from "antd/es/table";
import "../../shared/layout/custom-Sidebar.css"
import img1 from '../../../assets/home/image.png'
const { Search } = Input;

import type { StaticImageData } from "next/image";

interface Product {
  key: string;
  logo: string | StaticImageData;
  brandName: string;
  name: string;
  price: string;
  quantity: number;
}

// Sample data
const productData: Product[] = [
  {
    key: "1",
    logo: img1,
    brandName: "Sick",
    name: "Eco-Friendly Bamboo Toothbrushes",
    price: "$4.99",
    quantity: 150,
  },
  {
    key: "2",
    logo: "/logos/dsv.png",
      brandName: "Sick",
    name: "Organic Cotton T-shirts",
    price: "$19.99",
    quantity: 200,
  },
  {
    key: "3",
    logo: "/logos/canada.png",
      brandName: "Sick",
    name: "Recycled Paper Notebooks",
    price: "$2.49",
    quantity: 300,
  },
  {
    key: "4",
    logo: "/logos/dhl.png",
      brandName: "Sick",
    name: "Stainless Steel Water Bottles",
    price: "$9.99",
    quantity: 100,
  },
  {
    key: "5",
    logo: "/logos/gls.png",
      brandName: "Sick",
    name: "Reusable Shopping Bags",
    price: "$1.99",
    quantity: 500,
  },
];

// Table columns
const columns: ColumnsType<Product> = [
  {
    title: "Product",
    dataIndex: "logo",
    key: "logo",
    render: (logo: string) => (
      <Image src={logo} alt="logo" width={30} preview={false} />
    ),
  },
  {
    title: "Brand Name",
    dataIndex: "brandName",
    key: "brandName",
  },
  {
    title: "Product Name",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
  },
  {
    title: "Quantity",
    dataIndex: "quantity",
    key: "quantity",
  },
];

const ProductList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = productData.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-2 rounded-xl">
      <div className="flex justify-between items-center mb-4 gap-2 flex-wrap">
        <Search
          placeholder="Search products"
          allowClear
          onSearch={(value) => setSearchTerm(value)}
          className="max-w-sm w-full"
          size="middle"
        />
        {/* <Button className="border border-gray-300 px-5 py-1 rounded-md">
          Add Product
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

export default ProductList;
