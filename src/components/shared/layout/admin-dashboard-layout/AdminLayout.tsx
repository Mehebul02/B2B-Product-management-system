"use client";

import AdminLayout from "@/components/shared/layout/Layout";

import Link from "next/link";
import { ReactNode } from "react";
import { LuLayoutDashboard } from "react-icons/lu";
import { getItem, MenuItem } from "../Layout";
import { MailOutlined, OrderedListOutlined, ProductFilled,  SettingOutlined, UserOutlined } from "@ant-design/icons";
import { FaUsers } from "react-icons/fa";

const navItems: MenuItem[] = [
  getItem(
    <Link href="/dashboard">Dashboard</Link>,
    "/dashboard",
    <LuLayoutDashboard />
  ),
  getItem(
    <Link href="/dashboard/product">Product</Link>,
    "/dashboard/product",
    <ProductFilled />
  ),
  getItem(
    <Link href="/dashboard/customer">Customers</Link>,
    "/dashboard/customer",
    <FaUsers />
  ),
  getItem(
    <Link href="/dashboard/order">Orders</Link>,
    "/dashboard/order",
    <OrderedListOutlined />
  ),
  getItem(
    <Link href="/dashboard/supplier">Supplier</Link>,
    "/dashboard/supplier",
    <UserOutlined />
  ),
  getItem(
    <Link href="/dashboard/request">Request Quotes</Link>,
    "/dashboard/request",
    <MailOutlined />
  ),
  getItem(
    <Link href="/dashboard/setting">Setting</Link>,
    "/dashboard/setting",
    <SettingOutlined/>
  ),
];

const SuperAdminLayout = ({ children }: { children: ReactNode }) => {
  return <AdminLayout menu={navItems}>{children}</AdminLayout>;
};

export default SuperAdminLayout;
