'use client';

import { Input, Collapse } from 'antd';
import {  PlusOutlined, MinusOutlined } from '@ant-design/icons';
import { useState } from 'react';
import type { CollapseProps } from 'antd';

// const { Panel } = Collapse;

const faqData = [
  {
    key: '1',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor.',
  },
  {
    key: '2',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor',
  },
  {
    key: '3',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor',
  },
  {
    key: '4',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor',
  },
  {
    key: '5',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor',
  },
  {
    key: '6',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content: '',
  },
  {
    key: '7',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content: '',
  },
];

const FAQPage = () => {
  const [activeKey, setActiveKey] = useState<string | string[]>('1');
  const [searchText, setSearchText] = useState('');

  const onSearch = () => {
    console.log('Search:', searchText);
  };

  const items: CollapseProps['items'] = faqData.map((item) => ({
    key: item.key,
    label: (
      <span className="text-base font-semibold text-black">
        {item.label}
      </span>
    ),
    children: item.content ? (
      <p className="text-gray-500 text-sm">{item.content}</p>
    ) : null,
    extra:
      activeKey === item.key ? (
        <MinusOutlined className="text-xl text-black" />
      ) : (
        <PlusOutlined className="text-xl text-black" />
      ),
  }));

  return (
    <div className="min-h-screen py-20 px-4 md:px-20 bg-white">
      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-roboto font-bold text-black">Frequently Asked Questions</h1>
        <p className="text-sm md:text-base font-roboto text-gray-600 mt-2">
          Quick answers to your travel questions—so you can focus on the adventure
        </p>
      </div>

      <div className="flex justify-center mb-14">
        <div className="flex w-full md:w-[720px] rounded-full bg-[#1C1F2E] items-center px-6 py-2 shadow-md">
          <Input
            placeholder="Describe your issue..."
            className="bg-transparent text-white border-none focus:shadow-none focus:outline-none"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onPressEnter={onSearch}
          />
          <button
            className="bg-[#FFD02C] text-black font-semibold px-6 py-1.5 rounded-full ml-4 hover:opacity-90 transition"
            onClick={onSearch}
          >
            Search
          </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto">
        <Collapse
          accordion
          activeKey={activeKey}
          onChange={(key) => setActiveKey(key)}
          ghost
          expandIconPosition="end"
          items={items}
        />
      </div>
    </div>
  );
};

export default FAQPage;
