"use client"

import React from "react"
import { Card, Table } from "antd"

interface CustomerDetails {
  customerName: string
  phoneNumber: string
  email: string
  companyName: string
  companyAddress: string
}

interface OrderDetails {
  orderNumber: string
  poNumber: string
  orderDate: string
  paymentTerms: string
  deliveryDate: string
}

interface ShippingAddress {
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

interface Product {
  key: string
  productName: string
  description: string
  quantity: number
  unitPrice: number
  total: number
}

interface OrderDetailsPageProps {
  orderId: string
}

// 🔹 Static mock data based on orderId
const staticOrders: Record<string, {
  customerDetails: CustomerDetails
  orderDetails: OrderDetails
  shippingAddress: ShippingAddress
  products: Product[]
}> = {
  "ORD001": {
    customerDetails: {
      customerName: "Alice Johnson",
      phoneNumber: "123456789",
      email: "alice@example.com",
      companyName: "TechSoft Inc.",
      companyAddress: "123 Main St, San Francisco, CA"
    },
    orderDetails: {
      orderNumber: "ORD001",
      poNumber: "PO001",
      orderDate: "2024-07-15",
      paymentTerms: "Net 30",
      deliveryDate: "2024-07-22"
    },
    shippingAddress: {
      address: "123 Main St",
      city: "San Francisco",
      state: "CA",
      zipCode: "94101",
      country: "USA"
    },
    products: [
      {
        key: "1",
        productName: "Software License A",
        description: "License for productivity suite",
        quantity: 10,
        unitPrice: 100,
        total: 1000
      },
      {
        key: "2",
        productName: "Support Package",
        description: "1 Year support",
        quantity: 1,
        unitPrice: 200,
        total: 200
      }
    ]
  },
  "ORD002": {
    customerDetails: {
      customerName: "Bob Smith",
      phoneNumber: "987654321",
      email: "bob@example.com",
      companyName: "InnovaTech",
      companyAddress: "456 Elm St, Austin, TX"
    },
    orderDetails: {
      orderNumber: "ORD002",
      poNumber: "PO002",
      orderDate: "2024-07-10",
      paymentTerms: "Prepaid",
      deliveryDate: "2024-07-17"
    },
    shippingAddress: {
      address: "456 Elm St",
      city: "Austin",
      state: "TX",
      zipCode: "73301",
      country: "USA"
    },
    products: [
      {
        key: "1",
        productName: "Hardware Kit",
        description: "Basic hardware components",
        quantity: 5,
        unitPrice: 150,
        total: 750
      },
      {
        key: "2",
        productName: "Installation Service",
        description: "On-site setup",
        quantity: 1,
        unitPrice: 300,
        total: 300
      }
    ]
  }
}

export default function OrderDetailsPage({ orderId }: OrderDetailsPageProps) {
  const orderData = staticOrders[orderId?.toUpperCase() || ""];

console.log('order data',orderData);

  if (!orderData) {
    return <div className="p-6 text-red-500">Order ID  not found.</div>
  }

  const { customerDetails, orderDetails, shippingAddress, products } = orderData

  const columns = [
    { title: "Product Name", dataIndex: "productName", key: "productName" },
    { title: "Description", dataIndex: "description", key: "description" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Unit Price", dataIndex: "unitPrice", key: "unitPrice" },
    { title: "Total", dataIndex: "total", key: "total" }
  ]

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-4">Order Details for: {orderId}</h2>

      <Card title="Customer Details">
        <p><strong>Customer Name:</strong> {customerDetails.customerName}</p>
        <p><strong>Phone:</strong> {customerDetails.phoneNumber}</p>
        <p><strong>Email:</strong> {customerDetails.email}</p>
        <p><strong>Company:</strong> {customerDetails.companyName}</p>
        <p><strong>Address:</strong> {customerDetails.companyAddress}</p>
      </Card>

      <Card title="Order Information">
        <p><strong>Order Number:</strong> {orderDetails.orderNumber}</p>
        <p><strong>PO Number:</strong> {orderDetails.poNumber}</p>
        <p><strong>Order Date:</strong> {orderDetails.orderDate}</p>
        <p><strong>Payment Terms:</strong> {orderDetails.paymentTerms}</p>
        <p><strong>Delivery Date:</strong> {orderDetails.deliveryDate}</p>
      </Card>

      <Card title="Shipping Address">
        <p><strong>Address:</strong> {shippingAddress.address}</p>
        <p><strong>City:</strong> {shippingAddress.city}</p>
        <p><strong>State:</strong> {shippingAddress.state}</p>
        <p><strong>ZIP:</strong> {shippingAddress.zipCode}</p>
        <p><strong>Country:</strong> {shippingAddress.country}</p>
      </Card>

      <Card title="Product Details">
        <Table columns={columns} dataSource={products} pagination={false} />
      </Card>
    </div>
  )
}
