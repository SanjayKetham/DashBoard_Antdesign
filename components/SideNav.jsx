"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layout, Menu } from "antd";
import {
  BankOutlined,
  DollarOutlined,
  FileTextOutlined,
  LineChartOutlined,
  ShoppingCartOutlined,
  WalletOutlined,
} from "@ant-design/icons";

const { Sider } = Layout;

const ROUTE_KEYS = {
  "/": "1",
  "/wallet": "2",
  "/loans": "3",
  "/expenses": "4",
  "/trading": "5",
  "/reports": "6",
};

const items = [
  {
    key: "1",
    icon: <DollarOutlined />,
    label: <Link href="/">Earnings</Link>,
  },
  {
    key: "2",
    icon: <WalletOutlined />,
    label: <Link href="/wallet">Wallet</Link>,
  },
  {
    key: "3",
    icon: <BankOutlined />,
    label: <Link href="/loans">Loans</Link>,
  },
  {
    key: "4",
    icon: <ShoppingCartOutlined />,
    label: <Link href="/expenses">Expenses</Link>,
  },
  {
    key: "5",
    icon: <LineChartOutlined />,
    label: <Link href="/trading">Trading</Link>,
  },
  {
    key: "6",
    icon: <FileTextOutlined />,
    label: <Link href="/reports">Reports</Link>,
  },
];

export default function SideNav() {
  const pathname = usePathname();
  const selectedKey = ROUTE_KEYS[pathname] ? [ROUTE_KEYS[pathname]] : [];

  return (
    <Sider
      width={200}
      theme="light"
      style={{
        position: "sticky",
        top: 64,
        height: "calc(100vh - 64px)",
        borderRight: "1px solid #f0f0f0",
      }}
    >
      <Menu mode="inline" items={items} selectedKeys={selectedKey} />
    </Sider>
  );
}
