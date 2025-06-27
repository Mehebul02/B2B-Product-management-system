"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Typography } from "antd";
import {
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import logo from "@/assets/logo/MM Engineering Services logo EDIT 1.png";
import { Drawer, Space } from "antd";
import { IoClose, IoMenu } from "react-icons/io5";

const { Text } = Typography;

const navLinks = [
  { name: "Price-List", href: "/price-list" },
  { name: "Saved Order", href: "/saved-order" },
  { name: "My Order", href: "/my-order" },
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
            <Image
              src={logo}
              alt="MM Logo"
              width={100}
              height={40}
              className="object-contain"
            />
          </div>

          {/* Menu button */}
          <button onClick={showDrawer} className="p-1">
            <IoMenu size={25} className="text-[#383538]" />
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
                <Text strong className="text-[#383538] block mb-2">
                  Contact Via:
                </Text>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <PhoneOutlined className="text-[#383538]" />
                    <a href="tel:+441274288777" className="text-[#383538] hover:underline">
                      +44 1274 288777
                    </a>
                  </div>

                  <div className="flex items-center space-x-2">
                    <MailOutlined className="text-[#383538]" />
                    <a
                      href="mailto:sales@mmengservices.co.uk"
                      className="text-[#383538] hover:underline"
                    >
                      sales@mmengservices.co.uk
                    </a>
                  </div>

                  <div className="flex items-center space-x-2">
                    <FaWhatsapp className="text-green-600" />
                    <a
                      href="https://wa.me/441274288777"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#383538] hover:underline"
                    >
                      +44 1274 288777
                    </a>
                  </div>
                </div>
              </div>

              {/* Navigation links */}
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Text className="text-[#383538] text-lg font-semibold">MMCONNECT</Text>
                  <span className="text-white text-sm bg-[#383538] px-2 py-1 rounded">B2B</span>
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
                            ? "bg-[#383538] text-white" 
                            : "text-[#383538] hover:bg-gray-200"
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
                  className="bg-[#dc2626] text-white border-[#dc2626] hover:bg-[#b91c1c] hover:text-white hover:border-[#b91c1c]"
                >
                  My Profile
                </Button>

                <Button
                  block
                  type="default"
                  icon={<PlusOutlined />}
                  className="bg-white text-[#383538] border-gray-300 hover:bg-gray-100 hover:text-[#383538] hover:border-gray-400"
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