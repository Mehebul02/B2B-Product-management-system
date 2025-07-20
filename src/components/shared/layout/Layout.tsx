/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { ReactNode, useState } from "react";

import { usePathname } from "next/navigation";

import logo from "@/assets/logo/MM Engineering Services logo EDIT 2.png";
import { MenuOutlined, UserOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";
import { Avatar, Layout, Menu, Space, theme } from "antd";
import Image from "next/image";
import Link from "next/link";
import "./custom-Sidebar.css"
import Notification from "../Notification";
const { Header, Content, Sider } = Layout;

export type MenuItem = Required<MenuProps>["items"][number];

export function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[]
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

interface AdminLayoutProps {
  children: ReactNode;
  menu: MenuItem[];
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, menu }) => {
  const [open, setOpen] = useState<boolean>(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const pathname = usePathname();
  console.log(pathname);

  const [selectedKey, setSelectedKey] = useState("/dashboard");

  const handleClick = ({ key }: any) => {
    setSelectedKey(key);
  };

  return (
    <Layout style={{ height: "100vh" }}>
      <Sider
        width={220}
        className={`!bg-[#FFFFFF] !text-white !overflow-y-auto !fixed lg:!static h-full z-50 ${open ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
        theme="dark"
        collapsed={false}
      >
        <Link
          href={"/"}
          className="flex justify-center items-center py-3 border-b border-[#ffffff1a]"
        >
          <Image className="w-[130px]" src={logo} alt="logo" />
        </Link>

        <Menu
          mode="inline"
          selectedKeys={[selectedKey]}
          onClick={handleClick}
          items={menu}
          style={{
            backgroundColor: "#FFFFFF",
            fontWeight: "500",
          }}
          inlineIndent={16}
          rootClassName="custom-sidebar"
        />
      </Sider>

      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingRight: "24px",
            paddingLeft: "24px",
          }}
        >
          <div className="flex items-center justify-between w-full">
            <h2 className="text-xl hidden lg:block  sm:text-2xl lg:text-3xl font-semibold w-full ">
             Welcome Back, John Doe!
            </h2>
            <div className="flex items-center gap-4">
              {/* Notification */}
              <Notification/>
              <Space direction="vertical" size={16}>
                <Space wrap size={16}>
                  <Avatar size={45} icon={<UserOutlined />} />
                </Space>
              </Space>
            </div>
          </div>

          <MenuOutlined
            onClick={() => setOpen(!open)}
            className="lg:!hidden text-2xl"
          />
        </Header>
        <Content
          className="!overflow-y-auto !overflow-x-hidden"
          onClick={() => setOpen(false)}
          style={{ padding: "24px", height: "100%" }}
        >
          {children}
        </Content>
        {/* <Footer
          style={{
            textAlign: "start",
            background: "white",
            padding: "16px 24px",
          }}
        >
          @Copy Dubai Art Events all rights reserve.
        </Footer> */}
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
