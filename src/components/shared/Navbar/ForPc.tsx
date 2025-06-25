"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Space, Typography } from "antd";
import logo from "../../../assets/logo/logoo.png"
import {
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  ShoppingCartOutlined,
  CloudOutlined,
} from "@ant-design/icons";
import { FaWhatsapp } from "react-icons/fa";
import Container from "../Container";

const { Text } = Typography;

const navLinks = [
  { name: "Price-List", href: "/price-list" },
  { name: "Saved Offer/Pos", href: "/saved-offers" },
  { name: "Order", href: "/order" },
];

export default function ForPc() {
  const pathname = usePathname();

  return (
    <Container className="hidden lg:block">
      <nav className="w-full">
        {/* Top section - white background */}
        <div className="bg-white px-6 py-3 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {/* Logo Image */}
            <div className="flex items-center">
              <img src={logo.src} alt="Foxline Logo" className="h-10 w-auto" />
            </div>

            {/* Contact information */}
            <Space size="large" className="text-sm ">
              <Text strong className="text-[#4D148C]">Contact Your Agent:</Text>

              <Space size="small">
                <UserOutlined className="text-[#4D148C]" />
                <Text className=" text-[#4D148C]">Paul Dordea</Text>
              </Space>

              <Space size="small">
                <PhoneOutlined className="text-[#4D148C]" />
                <a href="tel:0788255255" className="text-[#4D148C] hover:underline">
                  0788 255 255
                </a>
              </Space>

              <Space size="small">
                <FaWhatsapp className="text-[#4D148C]" />
                <a
                  href="https://wa.me/40788255255"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4D148C] hover:underline"
                >
                  0788 255 255
                </a>
              </Space>

              <Space size="small">
                <MailOutlined className="text-[#4D148C]" />
                <a
                  href="mailto:paul.dordea@foxline.ro"
                  className="text-[#4D148C] hover:underline"
                >
                  paul.dordea@foxline.ro
                </a>
              </Space>
            </Space>
          </div>
        </div>

        {/* Bottom section - purple background */}
        <div className="bg-[#4D148C] px-6 py-4 rounded-lg">
          <div className="flex items-center justify-between">
            {/* FoxCloud logo and navigation */}
            <div className="flex items-center space-x-8">
              <Space size="small" align="center">
                <Text className="text-white text-xl font-semibold">FoxCloud</Text>
                <CloudOutlined className="text-white text-lg" />
                <span className="text-white text-sm bg-purple-600 px-2 py-1 rounded">B2B</span>
              </Space>

              {/* Navigation links */}
              <Space size="large">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`text-white hover:text-purple-200 transition-colors ${
                        isActive ? "underline font-semibold" : ""
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </Space>
            </div>

            {/* Right side buttons */}
            <Space size="middle">
              <Button
                type="default"
                icon={<UserOutlined />}
                className="bg-white text-purple-700 border-white hover:bg-purple-50 hover:text-purple-800 hover:border-purple-100"
              >
                My Profile
              </Button>

              <Button
                type="default"
                icon={<ShoppingCartOutlined />}
                className="bg-white text-purple-700 border-white hover:bg-purple-50 hover:text-purple-800 hover:border-purple-100"
              >
                Add to Cart
              </Button>
            </Space>
          </div>
        </div>
      </nav>
    </Container>
  );
}