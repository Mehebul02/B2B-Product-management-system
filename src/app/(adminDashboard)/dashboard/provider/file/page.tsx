/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { Input, Button, Table, Switch, Pagination } from "antd"
import { SearchOutlined, UploadOutlined, DeleteOutlined } from "@ant-design/icons"
import { useRef, useState } from "react"

interface FileData {
  key: string
  fileName: string
  type: string
  date: string
  published: boolean
}

export default function FileManagementPage() {
  const [searchText, setSearchText] = useState("")

  const initialFiles: FileData[] = [
    { key: "1", fileName: "Example", type: "CSV", date: "02/07/2025", published: true },
    { key: "2", fileName: "Example", type: "CSV", date: "02/07/2025", published: false },
    { key: "3", fileName: "Example", type: "CSV", date: "02/07/2025", published: true },
    { key: "4", fileName: "Example", type: "CSV", date: "02/07/2025", published: false },
    { key: "5", fileName: "Example", type: "CSV", date: "02/07/2025", published: false },
  ]

  const [files, setFiles] = useState<FileData[]>(initialFiles)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handlePublishToggle = (key: string, checked: boolean) => {
    setFiles((prevFiles) =>
      prevFiles.map((file) => (file.key === key ? { ...file, published: checked } : file))
    )
  }

  const handleDeleteFile = (key: string) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.key !== key))
  }

  const handleUploadFile = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const newFile: FileData = {
        key: String(Date.now()),
        fileName: file.name,
        type: file.name.split(".").pop()?.toUpperCase() || "Unknown",
        date: new Date().toLocaleDateString(),
        published: false,
      }
      setFiles((prev) => [...prev, newFile])
      e.target.value = "" // clear file input
    }
  }

  const columns = [
    {
      title: <span className="text-white">File Name</span>,
      dataIndex: "fileName",
      key: "fileName",
      className: "text-gray-900 text-center",
    },
    {
      title: <span className="text-white">Type</span>,
      dataIndex: "type",
      key: "type",
      className: "text-gray-900 text-center",
    },
    {
      title: <span className="text-white">Date</span>,
      dataIndex: "date",
      key: "date",
       className: "text-gray-900 text-center",
    },
    {
      title: <span className="text-white">Published</span>,
      dataIndex: "published",
      key: "published",
      render: (published: boolean, record: FileData) => (
        <Switch 
          checked={published}
          onChange={(checked) => handlePublishToggle(record.key, checked)}
          className="bg-gray-300 flex items-center !justify-center max-w-7xl mx-auto "
          style={{
            backgroundColor: published ? "#1f2937" : "#d1d5db",
          }}
        />
      ),
    },
    {
      title: <span className="text-white">Action</span>,
      key: "action",
      render: (_: any, record: FileData) => (
        <Button
          type="text"
          icon={<DeleteOutlined className="text-red-500 text-lg" />}
          onClick={() => handleDeleteFile(record.key)}
          className="p-0 h-auto border-none shadow-none hover:bg-transparent flex items-center !justify-center max-w-7xl mx-auto "
        />
      ),
    },
  ]

  const filteredFiles = files.filter((file) =>
    file.fileName.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <div className="min-h-screen">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
      />

      <div className="max-w-8xl mx-auto bg-white rounded-lg">
        {/* Header Section */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <Input
            placeholder="Search Supplier"
            prefix={<SearchOutlined className="text-gray-400" />}
            className="w-80 h-10 rounded-lg border-gray-300"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #d1d5db",
            }}
          />
          <Button
            type="primary"
            icon={<UploadOutlined />}
            onClick={handleUploadFile}
            className="h-10 rounded-lg font-medium px-6"
            style={{
              backgroundColor: "#fbbf24",
              borderColor: "#fbbf24",
              color: "#1f2937",
              fontWeight: 500,
            }}
          >
            Upload File
          </Button>
        </div>

        {/* Table Section */}
        <div className="p-0">
          <Table
            columns={columns}
            dataSource={filteredFiles}
            pagination={false}
            className="file-management-table"
            rowClassName="hover:bg-gray-50"
            bordered={false}
            style={{ border: "none" }}
            components={{
              header: {
                wrapper: (props: any) => (
                  <thead {...props} className="bg-gray-800 text-white text-sm font-medium " />
                ),
              },
              body: {
                row: (props: any) => (
                  <tr {...props} className="border-b border-gray-100 last:border-b-0" />
                ),
              },
            }}
          />
        </div>

        {/* Pagination */}
        <div className="flex justify-center py-6 border-t border-gray-100">
          <Pagination
            current={1}
            total={filteredFiles.length}
            pageSize={10}
            showSizeChanger={false}
            className="file-management-pagination"
          />
        </div>
      </div>
    </div>
  )
}
