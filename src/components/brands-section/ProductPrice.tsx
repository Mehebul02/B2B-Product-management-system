import React from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // ✅ correct import
import { Button } from "antd";
import { DownloadOutlined } from "@ant-design/icons";

const products = [
  { id: 1, name: "Product A", price: 150, quantity: 2 },
  { id: 2, name: "Product B", price: 300, quantity: 1 },
  { id: 3, name: "Product C", price: 100, quantity: 5 },
];

const PdfDownloadButton = () => {
  const generatePDF = () => {
    const doc = new jsPDF();

    doc.text("Product List", 14, 20);

    const headers = [["ID", "Name", "Price", "Quantity", "Total"]];
    const rows = products.map(p => [
      p.id.toString(),
      p.name,
      p.price.toString(),
      p.quantity.toString(),
      (p.price * p.quantity).toString(),
    ]);

    // ✅ use autoTable as a function and pass `doc` as first argument
    autoTable(doc, {
      head: headers,
      body: rows,
      startY: 30,
    });

    doc.save("product-list.pdf");
  };

  return       <Button
                        onClick={generatePDF}
                        type="primary"
                        size="small"
                        icon={<DownloadOutlined />}
                        className="w-[100px] h-[28px] pt-[10px] pb-[10px] pl-[36px] pr-[36px] text-[12px] !bg-gray-900 mt-2 !border-gray-900 !text-white text-xs rounded-md shadow-[#0000001A] font-roboto"
                        // disabled={!brand.pdfUrl}
                      >
                        Price List
                      </Button> ;
};

export default PdfDownloadButton;
