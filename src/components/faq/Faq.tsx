'use client';

import { Collapse } from 'antd';
import { PlusOutlined, MinusOutlined } from '@ant-design/icons';
import { useState } from 'react';
import type { CollapseProps } from 'antd';
import type { FC } from 'react';

// Group FAQ by category
const faqCategories = [
  {
    title: 'Getting Started',
    faqs: [
      { key: '1', label: 'How do I access the pricing portal?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '2', label: 'Do I need an account to request quotes?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '3', label: 'What information do I need to provide for registration?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '4', label: 'How long does account approval take?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
    ],
  },
  {
    title: 'Using The Portal',
    faqs: [
      { key: '5', label: 'How do I search for part numbers?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '6', label: 'What do the color indicators mean (green, orange, red)?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit lorem   lorem slosdf sdafisdfjslfnlk' },
      { key: '7', label: 'How do I request a quote?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '8', label: 'How do I save quotes for later review?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '9', label: 'Can I add items to my cart directly?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
    ],
  },
  {
    title: 'Pricing and Quotes',
    faqs: [
      { key: '10', label: 'Are prices inclusive of VAT?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '11', label: 'How long are quotes valid?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '12', label: 'Can I get volume discounts?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '13', label: 'How do I convert a quote to an order?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
    ],
  },
  {
    title: 'Orders and Delivery',
    faqs: [
      { key: '14', label: 'How do I track my order status?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '15', label: 'What shipping options are available?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '16', label: 'How are shipping costs calculated?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
      { key: '17', label: 'Can I collect my order?', content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...' },
    ],
  },
];

const FAQPage: FC = () => {
  const [activeKey, setActiveKey] = useState<string | string[]>('1');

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

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {faqCategories.map((category) => {
          const items: CollapseProps['items'] = category.faqs.map((item) => ({
            key: item.key,
            label: (
              <span className="text-[18px] md:text-lg font-medium text-black font-roboto">
                {item.label}
              </span>
            ),
            children: (
              <p className="text-gray-600 text-sm md:text-sm leading-relaxed">{item.content}</p>
            ),
            extra:
              activeKey === item.key ? (
                <MinusOutlined className="text-black text-lg" />
              ) : (
                <PlusOutlined className="text-black text-lg" />
              ),
          }));

          return (
            <div
              key={category.title}
              className="border border-gray-300 rounded-lg shadow-sm p-5 bg-white"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-4">{category.title}</h2>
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
          );
        })}
      </div>
    </div>
  );
};

export default FAQPage;
