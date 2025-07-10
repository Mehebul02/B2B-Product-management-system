'use client';

import { Collapse } from 'antd';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import { useState } from 'react';
import type { CollapseProps } from 'antd';
import type { FC } from 'react';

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
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor',
  },
  {
    key: '3',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor',
  },
  {
    key: '4',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor',
  },
  {
    key: '5',
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit?',
    content:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor',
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

const FAQPage: FC = () => {
  const [activeKey, setActiveKey] = useState<string | string[]>('1');

  const items: CollapseProps['items'] = faqData.map((item) => ({
    key: item.key,
    label: (
      <span className="text-[20px] md:text-lg font-medium text-black font-roboto">
        {item.label}
      </span>
    ),
    children: item.content ? (
      <p className="text-gray-600 text-sm md:text-sm leading-relaxed">{item.content}</p>
    ) : null,
    extra:
      activeKey === item.key ? (
        <MinusOutlined className="text-black text-lg" />
      ) : (
        <PlusOutlined className="text-black text-lg" />
      ),
  }));

  return (
    <div className="min-h-screen bg-white py-14 px-4 md:px-8">
      <div className="text-center mb-10">
        <h1 className="text-[32px] md:text-[26px] font-bold text-black font-roboto">
          Frequently Asked Questions
        </h1>
        <p className="text-gray-600 text-[13px] md:text-[14px] max-w-[540px] mx-auto font-roboto leading-6 mt-2">
          Welcome to our FAQ page! Here you’ll find answers to common questions
          about our B2B portal, ordering process, pricing, and more. If you can’t
          find what you’re looking for, please contact our support team.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Collapse
          accordion
          ghost
          activeKey={activeKey}
          onChange={(key) => setActiveKey(key)}
          expandIconPosition="end"
          items={items}
          className="[&_.ant-collapse-header]:!px-0 [&_.ant-collapse-content]:!px-0"
        />
      </div>
    </div>
  );
};

export default FAQPage;
