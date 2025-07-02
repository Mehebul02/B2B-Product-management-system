"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Typography } from "antd";
import {
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import logo from "@/assets/logo/Mask group.png";
import Container from "../Container";

const { Text } = Typography;

const navLinks = [
  { name: "Price-List", href: "/" },
  { name: "Saved Order", href: "/saveOrder" },
  { name: "My Order", href: "/myOrder" },
  { name: "My Profile", href: "/myProfile" },
];

export default function ForPc() {
  const pathname = usePathname();

return (
  <div className="hidden lg:block w-full font-roboto">
    <nav className="w-full">
      {/* Top section - white background inside Container */}
      <Container>
        <div className="bg-white  py-4">
          <div className="flex items-center justify-between ">
            {/* Logo section */}
            <div className="flex items-center justify-center ">
             <Link href="/" >
              <Image
                src={logo}
                alt="MM Logo"
                width={150}
                height={150}
                className="object-contain align-middle"
              />
             </Link>
            </div>

            {/* Contact information */}
            <div className="flex items-center space-x-8 text-sm font-roboto">
              <Text className="text-gray-700 text-[20px] font-medium font-roboto">Contact Via:</Text>
              <div className="flex items-center space-x-2">
                <PhoneOutlined className="text-gray-600 text-base" />
                <a
                  href="tel:+441274288777"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  +44 1274 288777
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <MailOutlined className="text-gray-600 text-base" />
                <a
                  href="mailto:sales@mmengservices.co.uk"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  sales@mmengservices.co.uk
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <FaWhatsapp className="text-green-600 text-base" />
                <a
                  href="https://wa.me/441274288777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-green-600 font-medium"
                >
                  +44 1274 288777
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom section - full width */}
      <div className="bg-[#222934]  py-4">
        <div className="flex items-center justify-between max-w-[1600px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          {/* MMCONNECT branding and navigation */}
          <div className="flex items-center space-x-12">
            <div className="flex items-center space-x-3">
              <Text className="text-white text-xl font-bold tracking-wide">
                MMCONNECT
              </Text>
              <span className="text-white text-xs  px-2 py-1 rounded font-bold">
                B2B
              </span>
            </div>

            {/* Navigation links */}
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`text-white hover:text-gray-300 transition-colors font-medium ${
                      isActive ? "underline" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <Button
              icon={<ShoppingCartOutlined className="text-xl" />}
              className="bg-[#222934] text-white border-white hover:bg-gray-100 hover:text-gray-900 font-mediu  px-6 h-10 flex items-center"
              style={{
                borderRadius: "4px",
                boxShadow: "none",
              }}
            >
              Add to Cart
            </Button>
            <Button
              icon={<UserOutlined />}
              className="font-medium bg-white px-6 h-10 flex items-center text-black"
              style={{
                backgroundColor: "rgb(255, 255, 255)",
                borderRadius: "4px",
                boxShadow: "none",
              }}
            >
              My Profile
            </Button>
          </div>
        </div>
      </div>
    </nav>
  </div>
);

}
