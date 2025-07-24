import React, { useState } from 'react';
import { union } from '@/assets';
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Col, Row, Space, Typography } from 'antd';
import Image from 'next/image';

import { BsFillChatSquareQuoteFill, BsSend } from 'react-icons/bs';
import { MdAddCircleOutline } from 'react-icons/md';
import RFQModal from './RFQ-Modal';
import { ProductRow } from '@/types';
const { Title, Text } = Typography;

import { FaRegTrashAlt } from 'react-icons/fa';

type TopBarProps = {
  dataSource: ProductRow[];
  setDataSource: React.Dispatch<React.SetStateAction<ProductRow[]>>;
};

const TopBar: React.FC<TopBarProps> = ({ dataSource, setDataSource }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
console.log(dataSource);
  return (
    <div>
      <div
        style={{


          borderRadius: '8px',

        }}
      >
        <Title level={4} style={{ margin: 0, color: '#00698C', background: "#D4E0F6", marginBottom: '12px' }} className="font-roboto p-3 rounded-xl ">
         Total: 1,282 EUR | Pricing Excludes Shipping Cost: 2,200 EUR | Order Total: 3,482 EUR (Exc. Vat)
        </Title>

        <p
          className="flex gap-2 items-center font-roboto text-base border border-black"
          style={{ padding: '12px 24px', borderRadius: '8px', marginBottom: 16,color:"#222934" }}
        >
          <Image src={union} alt="union" width={50} height={50} className="w-4" />
          Pricing excludes shipping. Delivery options and costs will be provided upon order confirmation
        </p>

        <div style={{ padding: '16px 24px', borderBottom: '1px solid #d9d9d9' }}>
          <Row gutter={[8, 8]} justify="space-between" align="bottom" wrap>
            <Col xs={24} sm={24} md={16}>
              <Row gutter={[16, 8]} wrap>
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    justifyContent: 'flex-justify',
                    
                  }}
                >
                  <Col>
                    <Space direction="vertical" size={4}>
                      <Text style={{ color: '#222934', fontSize: 16 }} strong className="font-roboto">
                        Download Quotation
                      </Text>
                      {/* Buttons in a horizontal row */}
                      <Space size={8}>
                        <Button size="small" icon={<DownloadOutlined />} className="font-roboto font-medium bg-[#222934] text-white text-[16px] py-4">
                          .XLS
                        </Button>
                        <Button size="small" icon={<DownloadOutlined />} className="font-roboto font-medium  text-black text-[16px] py-4">
                          .PDF
                        </Button>
                      </Space>
                    </Space>
                  </Col>


                  <Col>
                    <Space direction="vertical" size={4}>
                      <Text style={{ color: '#222934', fontSize: 16 }} strong className="font-roboto">
                        Select Currency
                      </Text>
                      <Button.Group size="small">
                        <Button
                          className="font-roboto font-medium bg-[#222934] text-white text-[16px] py-4"
                          style={{
                            background: '#222934',
                            borderColor: '#00698C',
                            fontSize: '12px',
                            color: '#fff',
                          }}
                          type="primary"
                        >
                          GBP
                        </Button>
                        <Button className="font-roboto font-medium  text-black text-[16px] py-4">EUR</Button>
                        <Button className="font-roboto font-medium  text-black text-[16px] py-4">USD</Button>
                      </Button.Group>
                    </Space>
                  </Col>

                  <Col>
                
                    <div style={{ display: 'flex', gap: '20px', marginTop: 24 }}>
                      
                     <div>
                       <Button
                        onClick={() => setIsModalOpen(true)}
                        className="!text-[16px] w-[168px] font-roboto p-2 px-4 h-[41px] !hover:bg-[#e3e6eb]"
                        type="primary"
                        icon={<BsSend />}
                        style={{
                          background: '#222934',
                          borderColor: '#434343',
                          color: '#ffffff',
                        }}
                      >
                        Request Quote
                      </Button>

                      <RFQModal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />
                     </div>

                      <Button
                        className="!text-[17px] font-roboto p-2 px-4 h-[41px]"
                        type="primary"
                        icon={<MdAddCircleOutline />}
                        style={{
                          background: '#FFD83C',
                          fontWeight: '500',
                          color: '#222934',
                        }}
                      >
                        Add to Cart
                      </Button>
                      <Button
                        className="!text-[17px] font-roboto p-2 px-4 h-[41px] border border-black mr-10"
                        type="primary"
                        icon={<BsFillChatSquareQuoteFill />}
                        style={{
                          background: '#ffff',
                          fontWeight: '500',
                          color: '#222934',
                        }}
                      >
                       Save Quote
                      </Button>
                    </div>
                  </Col>
                </div>
              </Row>
            </Col>

            <Col
              xs={24}
              sm={24}
              md={8}
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: '16px',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              
            <div>

              {/* <h1 className='text-[16px] text-[#222934] font-roboto font-medium'>Short By</h1> */}

              <div className='flex gap-4'>
                  {/* <Button
                type="text"
                className="font-roboto"
                style={{
                  color: '#ffff',
                  background:'#222934',
                  fontSize: '16px',
                  fontWeight: 'medium',
                  padding: '4px 20px',
                  height: 'auto',
                  border: '1px solid #00698C',
                }}
              >
                Price
               
              </Button>
                  <Button
                type="text"
                className="font-roboto font-medium"
                style={{
                  color: '#222934',
                  fontSize: '16px',
                  fontWeight: 'medium',
                  padding: '4px 8px',
                  height: 'auto',
                  border: '1px solid #00698C',
                }}
              >
                Lead Time
               
              </Button> */}
              {/* 2nd  */}
               <Button
                danger
                type="text"
                className="font-roboto font-medium"
                onClick={() => {
                  setDataSource((prev) =>
                    prev.map((row) => ({
                      ...row,
                      productName: '',
                      brand: '',
                      quantity: '',
                      price: '',
                      eta: '',
                      total: '',
                      hsCode: '',
                      coo: '',
                      weight: '',
                      isProductValid: undefined,
                    }))
                  );
                }}
                style={{
                  padding: '4px 8px',
                  height: 'auto',
                  border: '1px solid red',
                  fontFamily: 'Roboto',
                  fontSize: '16px',
                  fontWeight: 'semibold',
                  color: '#DB4734',
                }}
              >
                Clear All Rows
                <span className='!text-[15px]'> <FaRegTrashAlt className='text-[#DB4734] text-[17px]' /></span>
              </Button>
              </div>
            </div>

             
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
