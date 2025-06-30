"use client"

import { useState } from "react"
import { Download, FileText, Send, ShoppingCart, X, Plus } from "lucide-react"
import { useState } from "react"
import { DownloadOutlined, FileTextOutlined, SendOutlined, ShoppingCartOutlined, CloseOutlined, PlusOutlined } from "@ant-design/icons"
import { Button, Select, Input, Table, Space } from "antd"

interface QuotationRow {
  id: number
  brand: string
  productName: string
  quantity: number | string
  price: string
  eta: string
  total: string
  hsCode: string
  coo: string
  weight: string
  hasError?: boolean
}

export default function QuotationTable() {
  const [rows, setRows] = useState<QuotationRow[]>([
    {
      id: 1,
      brand: "Allen-Bradly",
      productName: "Product-Name/Part",
      quantity: 24,
      price: "$500",
      eta: "15 Days",
      total: "780.222",
      hsCode: "5882265265",
      coo: "Coo",
      weight: "440522 KG",
    },
    {
      id: 2,
      brand: "Allen-Bradly",
      productName: "Product-Name/Part",
      quantity: 0,
      price: "No Price",
      eta: "No Days",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
      hasError: true,
    },
    ...Array.from({ length: 18 }, (_, i) => ({
      id: i + 3,
      brand: "Allen-Bradly",
      productName: "",
      quantity: "",
      price: "",
      eta: "",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
    })),
  ])

  const addRows = (count: number) => {
    const newRows = Array.from({ length: count }, (_, i) => ({
      id: rows.length + i + 1,
      brand: "Allen-Bradly",
      productName: "",
      quantity: "",
      price: "",
      eta: "",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
    }))
    setRows([...rows, ...newRows])
  }

  const deleteRow = (id: number) => {
    setRows(rows.filter((row) => row.id !== id))
  }

  return (
    <div className="w-full bg-white">
      {/* Header Section */}
      <div className="bg-blue-100 px-6 py-3 border-b">
        <span className="text-lg font-medium text-blue-900">Total: 882.** EUR</span>
      </div>

      {/* Controls Bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b gap-4">
        <div className="flex items-center gap-6">
          {/* Download Section */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Download Quotation</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="h-8 px-3 text-xs bg-white border-gray-300">
                <Download className="w-3 h-3 mr-1" />
                XLS
              </Button>
              <Button variant="outline" size="sm" className="h-8 px-3 text-xs bg-white border-gray-300">
                <FileText className="w-3 h-3 mr-1" />
                PDF
              </Button>
            </div>
          </div>

          {/* Currency Section */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">Select Currency</span>
            <div className="flex gap-1">
              <Button size="sm" className="h-8 px-3 text-xs bg-gray-800 text-white">
                EUR
              </Button>
              <Button variant="outline" size="sm" className="h-8 px-3 text-xs bg-white border-gray-300">
                GBP
              </Button>
              <Button variant="outline" size="sm" className="h-8 px-3 text-xs bg-white border-gray-300">
                USD
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <Button className="bg-gray-800 hover:bg-gray-900 text-white h-9 px-4 text-sm">
            <Send className="w-4 h-4 mr-2" />
            Request Quote
          </Button>
          <Button className="bg-yellow-500 hover:bg-yellow-600 text-black h-9 px-4 text-sm font-medium">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>

        <div className="flex items-center gap-4">
          <Select defaultValue="price">
            <SelectTrigger className="w-36 h-9 text-sm border-gray-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price">Sort by Price</SelectItem>
              <SelectItem value="name">Sort by Name</SelectItem>
              <SelectItem value="date">Sort by Date</SelectItem>
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            className="text-red-500 hover:text-red-700 border-red-300 h-9 px-4 text-sm bg-transparent"
          >
            Clear All Row
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-700 text-white">
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-12">#</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-32">Brands</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-48">Product-Name/Part</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-24">Quantity</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-24">Price</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-24">ETA</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-24">Total</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-32">HS Code</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-16">COO</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-32">Weight</th>
              <th className="border border-gray-300 px-3 py-3 text-left text-sm font-medium w-16">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className={`${row.hasError ? "bg-red-50" : "bg-white"} hover:bg-gray-50`}>
                <td className="border border-gray-300 px-3 py-2 text-sm">{row.id}</td>
                <td className="border border-gray-300 px-3 py-2">
                  <Select defaultValue={row.brand}>
                    <SelectTrigger className="w-full h-8 text-xs border-none shadow-none">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Allen-Bradly">Allen-Bradly</SelectItem>
                      <SelectItem value="Siemens">Siemens</SelectItem>
                      <SelectItem value="Schneider">Schneider</SelectItem>
                    </SelectContent>
                  </Select>
                </td>
                <td className="border border-gray-300 px-3 py-2">
                  {row.productName ? (
                    <Select defaultValue={row.productName}>
                      <SelectTrigger
                        className={`w-full h-8 text-xs border-none shadow-none ${row.hasError ? "bg-red-100" : ""}`}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Product-Name/Part">Product-Name/Part</SelectItem>
                        <SelectItem value="Other Product">Other Product</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Select>
                      <SelectTrigger className="w-full h-8 text-xs border-none shadow-none">
                        <SelectValue placeholder="Select product" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Product-Name/Part">Product-Name/Part</SelectItem>
                        <SelectItem value="Other Product">Other Product</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </td>
                <td className="border border-gray-300 px-3 py-2">
                  <Input
                    value={row.quantity}
                    className="w-full h-8 text-xs border-none shadow-none text-center"
                    placeholder="0"
                  />
                </td>
                <td className="border border-gray-300 px-3 py-2">
                  <span className={`text-xs ${row.hasError ? "text-red-600" : ""}`}>{row.price}</span>
                </td>
                <td className="border border-gray-300 px-3 py-2">
                  {row.eta ? (
                    <div className="flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${row.hasError ? "bg-red-500" : "bg-green-500"}`}></div>
                      <Select defaultValue={row.eta}>
                        <SelectTrigger className="w-full h-8 text-xs border-none shadow-none">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15 Days">15 Days</SelectItem>
                          <SelectItem value="No Days">No Days</SelectItem>
                          <SelectItem value="30 Days">30 Days</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  ) : (
                    <span className="text-xs text-gray-400">-</span>
                  )}
                </td>
                <td className="border border-gray-300 px-3 py-2 text-xs">{row.total}</td>
                <td className="border border-gray-300 px-3 py-2 text-xs">{row.hsCode}</td>
                <td className="border border-gray-300 px-3 py-2 text-xs">{row.coo}</td>
                <td className="border border-gray-300 px-3 py-2 text-xs">{row.weight}</td>
                <td className="border border-gray-300 px-3 py-2 text-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 text-red-500 hover:text-red-700 hover:bg-red-50"
                    onClick={() => deleteRow(row.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Controls */}
      <div className="flex gap-3 p-4 bg-gray-50 border-t">
        <Button
          variant="outline"
          size="sm"
          className="bg-gray-700 text-white border-gray-700 hover:bg-gray-800"
          onClick={() => addRows(1)}
        >
          <Plus className="w-4 h-4 mr-1" />1 Rows
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="bg-gray-700 text-white border-gray-700 hover:bg-gray-800"
          onClick={() => addRows(10)}
        >
          <Plus className="w-4 h-4 mr-1" />
          10 Row
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="bg-gray-700 text-white border-gray-700 hover:bg-gray-800"
          onClick={() => addRows(50)}
        >
          <Plus className="w-4 h-4 mr-1" />
          50 Row
        </Button>
      </div>
    </div>
  )
}
