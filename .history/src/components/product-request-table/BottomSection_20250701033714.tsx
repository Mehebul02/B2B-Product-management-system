import { PlusOutlined } from '@ant-design/icons';
import { Button, Space } from 'antd';
import React from 'react';

const BottomSection = () => {
    
    return (
       <div
        style={{
          padding: "16px 24px",
          background: "#fafafa",
          borderTop: "1px solid #d9d9d9",
        }}
      >
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(1)}
          >
            1 Row
          </Button>
          <Button
            type="primary"
            size="small"
            icon={<PlusOutlined />}
            onClick={() => addRows(10)}
          >
            10 Rows
          </Button>
          <Button
            type="primary"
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