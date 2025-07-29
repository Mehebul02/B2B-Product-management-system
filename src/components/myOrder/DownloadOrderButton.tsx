"use client"

import { Button, Tooltip } from "antd"
import { FilePdfOutlined } from "@ant-design/icons"
import type { DataType } from "./MyOrder"

interface DownloadOrderButtonProps {
  record: DataType
}

export default function DownloadOrderButton({ record }: DownloadOrderButtonProps) {
  const handleDownload = () => {
    // Create the file content
    const content = `Order Details\n\n` +
      `Order ID: ${record.id}\n` +
      `PO Reference: ${record.poNumber}\n` +
      `Date: ${record.date}\n` +
      `Status: ${record.status}\n` +
      `Total: ${record.total} ${record.currency}\n` +
      `Location: ${record.location}`

    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `order_${record.id}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Tooltip title="Download">
      <Button
        type="text"
        icon={<FilePdfOutlined />}
        className="text-green-600 hover:text-green-800 p-1"
        onClick={handleDownload}
      />
    </Tooltip>
  )
}