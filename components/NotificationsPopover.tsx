"use client";

import React, { useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  Badge,
  Button,
  Empty,
  Flex,
  Popover,
  Tabs,
  Typography,
  theme,
} from "antd";
import {
  BellOutlined,
  CalendarOutlined,
  CloseOutlined,
  DollarOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import type {
  NotificationCategory,
  NotificationItem,
} from "@/data/dashboardData";

const { Text } = Typography;

type NotificationTab = "all" | "unread";

function getCategoryIcon(category: NotificationCategory): ReactNode {
  if (category === "payout") {
    return <DollarOutlined style={{ color: "#52c41a" }} />;
  }
  if (category === "budget") {
    return <WarningOutlined style={{ color: "#fa8c16" }} />;
  }
  return <CalendarOutlined style={{ color: "#1677ff" }} />;
}

export default function NotificationsPopover() {
  const router = useRouter();
  const { token } = theme.useToken();
  const {
    visibleNotifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
    dismissNotification,
    clearNotifications,
    restoreNotifications,
  } = useAppPreferences();

  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<NotificationTab>("all");

  const filtered = useMemo(() => {
    if (activeTab === "unread") {
      return visibleNotifications.filter((item) => !item.read);
    }
    return visibleNotifications;
  }, [activeTab, visibleNotifications]);

  const handleItemClick = (item: NotificationItem) => {
    markNotificationRead(item.id);
    setOpen(false);
    router.push(item.href);
  };

  const renderList = () => {
    if (filtered.length === 0) {
      return (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            activeTab === "unread"
              ? "You are all caught up"
              : "No notifications"
          }
          style={{ padding: "20px 0" }}
        >
          {visibleNotifications.length === 0 && (
            <Button type="link" size="small" onClick={restoreNotifications}>
              Restore demo alerts
            </Button>
          )}
        </Empty>
      );
    }

    return (
      <div style={{ maxHeight: 320, overflowY: "auto" }}>
        {filtered.map((item) => (
          <Flex
            key={item.id}
            align="flex-start"
            gap={10}
            onClick={() => handleItemClick(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleItemClick(item);
              }
            }}
            style={{
              padding: "10px 8px",
              borderRadius: token.borderRadiusSM,
              cursor: "pointer",
              borderBottom: `1px solid ${token.colorBorderSecondary}`,
              backgroundColor: item.read
                ? "transparent"
                : token.colorFillQuaternary,
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                backgroundColor: token.colorBgLayout,
              }}
            >
              {getCategoryIcon(item.category)}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <Flex align="center" justify="space-between" gap={6}>
                <Text
                  strong={!item.read}
                  style={{ fontSize: 13 }}
                  ellipsis={{ tooltip: item.title }}
                >
                  {item.title}
                </Text>
                {!item.read && (
                  <span
                    aria-label="Unread"
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      backgroundColor: token.colorPrimary,
                      flexShrink: 0,
                    }}
                  />
                )}
              </Flex>
              <Text
                type="secondary"
                style={{ display: "block", fontSize: 12 }}
              >
                {item.description}
              </Text>
              <Text type="secondary" style={{ fontSize: 11 }}>
                {item.time}
              </Text>
            </div>

            <Button
              type="text"
              size="small"
              icon={<CloseOutlined style={{ fontSize: 11 }} />}
              aria-label={`Dismiss ${item.title}`}
              onClick={(e) => {
                e.stopPropagation();
                dismissNotification(item.id);
              }}
            />
          </Flex>
        ))}
      </div>
    );
  };

  const content = (
    <div style={{ width: 340 }}>
      <Flex
        justify="space-between"
        align="center"
        style={{ marginBottom: 4 }}
      >
        <Text strong>Notifications</Text>
        <Flex gap={4}>
          {unreadCount > 0 && (
            <Button
              type="link"
              size="small"
              onClick={markAllNotificationsRead}
              style={{ paddingInline: 4 }}
            >
              Mark all read
            </Button>
          )}
          {visibleNotifications.length > 0 && (
            <Button
              type="text"
              size="small"
              onClick={clearNotifications}
              style={{ paddingInline: 4 }}
            >
              Clear
            </Button>
          )}
        </Flex>
      </Flex>

      <Tabs
        size="small"
        activeKey={activeTab}
        onChange={(key) => setActiveTab(key as NotificationTab)}
        items={[
          { key: "all", label: `All (${visibleNotifications.length})` },
          { key: "unread", label: `Unread (${unreadCount})` },
        ]}
        style={{ marginBottom: 0 }}
      />

      {renderList()}
    </div>
  );

  return (
    <Popover
      content={content}
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={setOpen}
    >
      <Badge count={unreadCount} size="small" offset={[-4, 4]}>
        <Button
          type="text"
          shape="circle"
          icon={<BellOutlined />}
          aria-label="Notifications"
          style={{ color: "#fff" }}
        />
      </Badge>
    </Popover>
  );
}
