import { ProductRow } from '@/types';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import { Button, Space } from 'antd';
import React from 'react';

interface BottomSectionProps {
  dataSource: ProductRow[];
  setDataSource: React.Dispatch<React.SetStateAction<ProductRow[]>>;
}

const BottomSection: React.FC<BottomSectionProps> = ({ dataSource, setDataSource }) => {
  const addRows = (count: number) => {
    const newRows = Array.from({ length: count }, (_, i) => ({
      key: `${dataSource.length + i + 1}`,
      id: dataSource.length + i + 1,
      productName: "",
      brand: "",
      quantity: "",
      price: "",
      eta: "",
      total: "",
      hsCode: "",
      coo: "",
      weight: "",
      isProductValid: undefined,
      similarProducts: [],
    }));
    setDataSource([...dataSource, ...newRows]);
  };

  const removeRows = (count: number) => {
    setDataSource(dataSource.slice(0, Math.max(0, dataSource.length - count)));
  };

  // Utility to render a combined button
  const renderRowButton = (count: number, label: string) => (
    <Button
      size="small"
     className='bg-[#222934] text-white p-4 !hover:bg-[#222934]  rounded-md font-roboto'
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onClick={() => addRows(count)}
    >
      <span className="mr-1">
        <PlusOutlined />
      </span>
      {label}
      <span
        className="ml-1"
        onClick={(e) => {
          e.stopPropagation();
          removeRows(count);
        }}
        style={{
          marginLeft: '8px',
          cursor: 'pointer',
        }}
      >
        <MinusOutlined />
      </span>
    </Button>
  );

  return (
    <div style={{ paddingTop: "16px", borderTop: "1px solid #d9d9d9" }}>
      <Space wrap>
        {renderRowButton(1, "1 Rows")}
        {renderRowButton(10, "10 Row")}
        {renderRowButton(50, "50 Row")}
      </Space>
    </div>
  );
};

export default BottomSection;
