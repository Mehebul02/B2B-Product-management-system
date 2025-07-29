"use client"

import { Button } from "antd"
import { DownloadOutlined } from "@ant-design/icons"
import type { DataType } from "./SavedOrder"

interface DownloadButtonProps {
  record: DataType
}

export default function DownloadButton({ record }: DownloadButtonProps) {
  const handleDownload = () => {
    // Create the file content
    const content = `Quote Details\n\n` +
      `Our Quote Reference: ${record.ourQuoteReference}\n` +
      `Customer Reference: ${record.customerReference}\n` +
      `Requestor: ${record.requestorName}\n` +
      `Email: ${record.requestorEmail}\n` +
      `Quote Total: ${record.quoteTotal}\n` +
      `Date: ${record.date}\n` +
      `Status: ${record.status}`

    // Create blob and download
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `quote_${record.ourQuoteReference.replace(/\//g, '_')}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <Button
      type="link"
      icon={<DownloadOutlined />}
      size="small"
      className="text-gray-500 p-0 h-auto min-w-0 hover:text-gray-600 font-roboto"
      onClick={handleDownload}
    />
  )
}