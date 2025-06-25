"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Typography } from "antd";
import logo from "../../../assets/logo/logoo.png";
import {
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  ShoppingCartOutlined,
  CloudOutlined,
} from "@ant-design/icons";
import { FaWhatsapp } from "react-icons/fa";
import { Drawer, Space } from "antd";
import { IoClose, IoMenu } from "react-icons/io5";
import { Accordion, AccordionItem } from "@nextui-org/react";

const { Text } = Typography;

const navLinks = [
  { name: "Price-List", href: "/price-list" },
  { name: "Saved Offer/Pos", href: "/saved-offers" },
  { name: "Order", href: "/order" },
];

export default function ForMobile() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <div className="lg:hidden">
      {/* Top section - white background */}
      <div className="bg-white px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {/* Logo Image */}
          <div className="flex items-center">
            <img src={logo.src} alt="Foxline Logo" className="h-10 w-auto" />
          </div>

          {/* Menu button */}
          <button onClick={showDrawer} className="p-1">
            <IoMenu size={25} className="text-[#4D148C]" />
          </button>
        </div>
      </div>

      {/* Drawer for mobile menu */}
      <Drawer
        title="Menu"
        placement="right"
        width="85%"
        open={open}
        onClose={onClose}
        closeIcon={false}
        extra={
          <Space>
            <button onClick={onClose}>
              <IoClose className="hover:text-red-500" size={25} />
            </button>
          </Space>
        }
      >
        <div className="h-full flex flex-col justify-between items-start">
          <div className="w-full">
            <div onClick={onClose}>
              {/* Contact information */}
              <div className="mb-6">
                <Text strong className="text-[#4D148C] block mb-2">
                  Contact Your Agent:
                </Text>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <UserOutlined className="text-[#4D148C]" />
                    <Text className="text-[#4D148C]">Paul Dordea</Text>
                  </div>

                  <div className="flex items-center space-x-2">
                    <PhoneOutlined className="text-[#4D148C]" />
                    <a href="tel:0788255255" className="text-[#4D148C] hover:underline">
                      0788 255 255
                    </a>
                  </div>

                  <div className="flex items-center space-x-2">
                    <FaWhatsapp className="text-[#4D148C]" />
                    <a
                      href="https://wa.me/40788255255"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#4D148C] hover:underline"
                    >
                      0788 255 255
                    </a>
                  </div>

                  <div className="flex items-center space-x-2">
                    <MailOutlined className="text-[#4D148C]" />
                    <a
                      href="mailto:paul.dordea@foxline.ro"
                      className="text-[#4D148C] hover:underline"
                    >
                      paul.dordea@foxline.ro
                    </a>
                  </div>
                </div>
              </div>

              {/* Navigation links */}
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Text className="text-[#4D148C] text-lg font-semibold">FoxCloud</Text>
                  <CloudOutlined className="text-[#4D148C] text-lg" />
                  <span className="text-white text-sm bg-purple-600 px-2 py-1 rounded">B2B</span>
                </div>

                <div className="space-y-2">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        className={`block p-2 rounded transition-colors ${
                          isActive 
                            ? "bg-[#4D148C] text-white" 
                            : "text-[#4D148C] hover:bg-purple-100"
                        }`}
                      >
                        {link.name}
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Buttons */}
              <div className="space-y-3">
                <Button
                  block
                  type="default"
                  icon={<UserOutlined />}
                  className="bg-[#4D148C] text-white border-[#4D148C] hover:bg-purple-800 hover:text-white hover:border-purple-800"
                >
                  My Profile
                </Button>

                <Button
                  block
                  type="default"
                  icon={<ShoppingCartOutlined />}
                  className="bg-[#4D148C] text-white border-[#4D148C] hover:bg-purple-800 hover:text-white hover:border-purple-800"
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Drawer>
    </div>
  );
}