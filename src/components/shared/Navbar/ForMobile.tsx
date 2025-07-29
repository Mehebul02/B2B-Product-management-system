"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Typography, Drawer, Badge } from "antd";
import {
  UserOutlined,
  PhoneOutlined,
  MailOutlined,
  ShoppingCartOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import logo from "@/assets/logo/MM Engineering Services logo EDIT 2.png";
import union from "@/assets/logo/Union.png";
import { IoClose, IoMenu } from "react-icons/io5";

const { Text } = Typography;

const navLinks = [
  { name: "Product Catalogue", href: "/" },
  { name: "Saved Quotes", href: "/saveOrder" },
  { name: "Order History", href: "/myOrder" },
  { name: "Contact Us", href: "/contactUs" },
];

export default function ForMobile() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
const [cartCount, setCartCount] = useState(0);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };
 // localStorage theke initial value load koro
  useEffect(() => {
    const storedCount = localStorage.getItem("clickCount");
    setCartCount(storedCount ? parseInt(storedCount, 10) : 0);

    // Listener add koro event er jonno
    const handleCartUpdated = () => {
      const updatedCount = localStorage.getItem("clickCount");
      setCartCount(updatedCount ? parseInt(updatedCount, 10) : 0);
    };

    window.addEventListener("cartUpdated", handleCartUpdated);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdated);
    };
  }, []);
  return (
    <div className="lg:hidden w-full fixed top-0 left-0 z-50 bg-white shadow-sm">
      {/* Top section - white background */}
      <div className="bg-white px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {/* Logo Image */}
          <Link href="/" className="flex items-center">
            <Image
              src={logo}
              alt="MM Logo"
              width={120}
              height={40}
              className="object-contain"
              priority
            />
          </Link>

          {/* Right side buttons */}
          <div className="flex items-center gap-3">
            <Link href="/add-to-cart">
              <Badge count={cartCount} offset={[5, 0]}>
<Button
                icon={<ShoppingCartOutlined className="text-lg" />}
                className="bg-yellow-400 text-black hover:bg-gray-100 hover:text-gray-900 font-medium px-3 h-9 flex items-center justify-center"
                style={{
                  borderRadius: "6px",
                  boxShadow: "none",
                  minWidth: "40px",
                }}
              />
              </Badge>
              
            </Link>

            {/* Menu button */}
            <button
              onClick={showDrawer}
              className="p-1 focus:outline-none"
              aria-label="Open menu"
            >
              <IoMenu size={25} className="text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Drawer for mobile menu */}
      <Drawer
        title={
          <div className="flex items-center gap-2">
            <Text className="text-white text-lg font-bold tracking-wide">
              MMCONNECT
            </Text>
            <Image
              className="w-4 h-4"
              src={union}
              alt="MM Logo"
              width={16}
              height={16}
            />
            <span className="text-[#F8F8F8] text-xs py-1 rounded font-bold">
              B2B
            </span>
          </div>
        }
        placement="right"
        width="85%"
        open={open}
        onClose={onClose}
        closeIcon={false}
        styles={{
          header: {
            background: "#222934",
            padding: "16px",
            borderBottom: "1px solid #374151",
          },
          body: {
            background: "#222934",
            padding: 0,
            display: "flex",
            flexDirection: "column",
            height: "calc(100% - 55px)",
          },
        }}
        extra={
          <button
            onClick={onClose}
            className="focus:outline-none"
            aria-label="Close menu"
          >
            <IoClose className="text-white hover:text-red-500" size={25} />
          </button>
        }
      >
        <div className="flex-1 overflow-y-auto">
          {/* Navigation links */}
          <div className="px-4 py-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={onClose}
                className={`block py-3 px-2 text-white font-medium rounded transition-colors font-roboto ${
                  pathname === link.href ? "bg-gray-700 font-bold" : "hover:bg-gray-700"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Contact information */}
          <div className="px-4 py-4 border-t border-gray-700 font-roboto">
            <Text strong className="text-white block mb-3 font-roboto text-xl">Contact Via:</Text>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <PhoneOutlined className="text-white" />
                <a href="tel:+441274288777" className="text-white hover:underline">
                  +44 1274 288777
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MailOutlined className="text-white" />
                <a
                  href="mailto:sales@mmengservices.co.uk"
                  className="text-white hover:underline"
                >
                  sales@mmengservices.co.uk
                </a>
              </div>
              <div className="flex items-center gap-2">
                <FaWhatsapp className="text-green-400" />
                <a
                  href="https://wa.me/441274288777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:underline"
                >
                  +44 1274 288777
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* User section */}
        <div className="px-4 py-4 border-t border-gray-700 font-roboto">
          <div className="flex flex-col items-center mb-3">
            <UserOutlined className="text-xl text-white" />
            <div className="text-white text-sm mt-1">Username</div>
          </div>

          <div className="space-y-2">
            <Link
              href="/myProfile"
              onClick={onClose}
              className="block w-full text-left p-2 text-white hover:bg-gray-700 rounded transition-colors"
            >
              <div className="flex items-center gap-2 font-roboto">
                <UserOutlined />
               Manage Account
              </div>
            </Link>
            <button
              className="block w-full text-left p-2 text-white hover:bg-gray-700 rounded transition-colors font-roboto"
              onClick={() => {
                // logout logic
                onClose();
              }}
            >
              <div className="flex items-center gap-2">
                <LogoutOutlined />
                Logout
              </div>
            </button>
          </div>
        </div>
      </Drawer>
    </div>
  );
}
