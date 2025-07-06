"use client";

import React, { useState } from "react";
import { Card, Typography, Select } from "antd";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const { Title, Text } = Typography;
const { Option } = Select;

// Define types
interface SalesData {
  name: string;
  sales: number;
}

type TimePeriod = "this-week" | "this-month" | "this-year";

// Data map for different periods
const dataMap: Record<TimePeriod, SalesData[]> = {
  "this-week": [
    { name: "Sick", sales: 1348 },
    { name: "Beckhoff", sales: 648 },
    { name: "DHL", sales: 548 },
    { name: "BITICINO", sales: 2248 },
    { name: "Foxline", sales: 2948 },
    { name: "PANASONIC", sales: 1948 },
    { name: "FoxlineSRL", sales: 248 },
    { name: "ABB", sales: 748 },
  ],
  "this-month": [
    { name: "Sick", sales: 4548 },
    { name: "Beckhoff", sales: 1148 },
    { name: "DHL", sales: 948 },
    { name: "BITICINO", sales: 4248 },
    { name: "Foxline", sales: 8948 },
    { name: "PANASONIC", sales: 3948 },
    { name: "FoxlineSRL", sales: 5948 },
    { name: "ABB", sales: 948 },
  ],
  "this-year": [
    { name: "Sick", sales: 15448 },
    { name: "Beckhoff", sales: 71148 },
    { name: "DHL", sales: 5948 },
    { name: "BITICINO", sales: 84248 },
    { name: "Foxline", sales: 98948 },
    { name: "PANASONIC", sales: 53948 },
    { name: "FoxlineSRL", sales: 65948 },
    { name: "ABB", sales: 3948 },
  ],
};

// Bar colors
const COLORS: string[] = [
  "#b38bfa",
  "#ffc078",
  "#8ce0ff",
  "#ffa3c2",
  "#ff7875",
  "#95de64",
  "#ffe58f",
  "#5cdbd3",
];

const SalesChart: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>("this-month");

  const data = dataMap[selectedPeriod];
  const totalSales = data.reduce((sum, item) => sum + item.sales, 0).toLocaleString();

  return (
    <Card 
      title={<Text strong className="font-roboto">Sales By Category</Text>}
      extra={
        <Select<TimePeriod>
          value={selectedPeriod}
          onChange={setSelectedPeriod}
          size="small"
          style={{ width: 120 }}
        >
          <Option value="this-week">This Week</Option>
          <Option value="this-month">This Month</Option>
          <Option value="this-year">This Year</Option>
        </Select>
      }
      style={{ borderRadius: 12 }}
    >
      <Title level={2}>${totalSales}</Title>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip formatter={(value: number) => `$${value}`} />
          <Bar dataKey="sales" radius={[10, 10, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default SalesChart;
