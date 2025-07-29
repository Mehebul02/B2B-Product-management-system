"use client"

import { Button, Tooltip } from "antd"
import { PrinterOutlined } from "@ant-design/icons"
import type { DataType } from "./MyOrder"

interface PrintOrderButtonProps {
  record: DataType
}

export default function PrintOrderButton({ record }: PrintOrderButtonProps) {
  const handlePrint = () => {
    const printWindow = window.open('', '', 'width=800,height=600')
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Order ${record.id}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              h1 { color: #1e40af; }
              .header { background-color: #222934; color: white; padding: 10px; margin-bottom: 20px; }
              .info { margin-bottom: 10px; }
              .status-tag {
                display: inline-block;
                padding: 4px 12px;
                border-radius: 6px;
                font-weight: 500;
                font-size: 12px;
              }
              @media print {
                body { padding: 0; }
                .no-print { display: none; }
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Order Details</h1>
            </div>
            <div class="info"><strong>Order ID:</strong> ${record.id}</div>
            <div class="info"><strong>PO Reference:</strong> ${record.poNumber}</div>
            <div class="info"><strong>Date:</strong> ${record.date}</div>
            <div class="info"><strong>Status:</strong> 
              <span class="status-tag" style="
                background-color: ${record.status === 'New' ? '#dbeafe' : 
                  record.status === 'Processing' ? '#fef3c7' : '#d1fae5'};
                color: ${record.status === 'New' ? '#3b82f6' : 
                  record.status === 'Processing' ? '#f59e0b' : '#10b981'};
                border: 1px solid ${record.status === 'New' ? '#3b82f620' : 
                  record.status === 'Processing' ? '#f59e0b20' : '#10b98120'};
              ">
                ${record.status}
              </span>
            </div>
            <div class="info"><strong>Total:</strong> ${record.total} ${record.currency}</div>
            <div class="info"><strong>Location:</strong> ${record.location}</div>
            <div class="no-print" style="margin-top: 20px;">
              <button onclick="window.print()" style="padding: 6px 12px; margin-right: 8px;">Print</button>
              <button onclick="window.close()" style="padding: 6px 12px;">Close</button>
            </div>
            <script>
              window.onload = function() {
                setTimeout(function() {
                  window.print();
                }, 200);
              }
            </script>
          </body>
        </html>
      `)
      printWindow.document.close()
    }
  }

  return (
    <Tooltip title="Print">
      <Button
        type="text"
        icon={<PrinterOutlined />}
        className="text-blue-600 hover:text-blue-800 p-1"
        onClick={handlePrint}
      />
    </Tooltip>
  )
}