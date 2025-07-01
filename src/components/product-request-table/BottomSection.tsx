import { ProductRow } from '@/types';
import { PlusOutlined } from '@ant-design/icons';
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
    }))
    setDataSource([...dataSource, ...newRows])
  }
    return (
       <div
        style={{
          paddingTop: "16px",
         
          borderTop: "1px solid #d9d9d9",
        }}
      >
        <Space>
          <Button className='bg-[#222934] text-white p-4 !hover:bg-[#222934] hover:text-black  rounded-md'
           
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(1)}
          >
            1 Row
          </Button>
          <Button className='bg-[#222934] text-white p-4 !hover:bg-[#222934]  rounded-md'
          
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(10)}
          >
            10 Rows
          </Button>
          <Button className='bg-[#222934] text-white p-4 !hover:bg-[#222934]  rounded-md'
            
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(50)}
          >
            50 Rows
          </Button>
        </Space>
      </div>
    );
};

export default BottomSection;