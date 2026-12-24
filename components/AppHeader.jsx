"use client";

import React from "react";
import { Avatar, Button, Flex, Input, Layout, Typography } from "antd";
import { BellOutlined, SettingOutlined, UserOutlined } from "@ant-design/icons";

const { Header } = Layout;
const { Search } = Input;
const { Title } = Typography;


export default function AppHeader() {
  return (
    <Header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1,
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
        <Title level={3} style={{ margin: 0, color:"#2288ff" }}>
          Wallet
        </Title>
        <Search 
          size="large" 
          style={{width:500}} 
          enterButton="Search" 
          placeholder="Search anything..."
        />

        <Flex align="center" gap={8}>
          <Button 
            type="text"
            shape="circle"
            icon={<SettingOutlined/>}
            style={{ color: "#fff" }}
          />
          <Button 
            type="text"
            shape="circle"    
            icon={<BellOutlined/>}
            style={{ color: "#fff" }}
          />

          <Avatar icon={<UserOutlined/>} />

        </Flex>

    </Header>
  );
}