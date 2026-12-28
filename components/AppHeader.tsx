"use client";

import React from "react";
import { Button, Flex, Input, Layout, Typography } from "antd";
import { SettingOutlined } from "@ant-design/icons";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import NotificationsPopover from "@/components/NotificationsPopover";
import SettingsDrawer from "@/components/SettingsDrawer";
import UserMenu from "@/components/UserMenu";

const { Header } = Layout;
const { Search } = Input;
const { Title } = Typography;

export default function AppHeader() {
  const { setSettingsOpen } = useAppPreferences();

  return (
    <>
      <Header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Title level={3} style={{ margin: 0, color: "#2288ff", flexShrink: 0 }}>
          Wallet
        </Title>

        <Search
          size="large"
          style={{ width: 500, maxWidth: "100%" }}
          enterButton="Search"
          placeholder="Search anything..."
        />

        <Flex align="center" gap={8} style={{ flexShrink: 0 }}>
          <Button
            type="text"
            shape="circle"
            icon={<SettingOutlined />}
            aria-label="Settings"
            onClick={() => setSettingsOpen(true)}
            style={{ color: "#fff" }}
          />
          <NotificationsPopover />
          <UserMenu />
        </Flex>
      </Header>

      <SettingsDrawer />
    </>
  );
}
