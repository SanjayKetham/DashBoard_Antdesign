"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  App,
  Avatar,
  Dropdown,
  Flex,
  Form,
  Input,
  Modal,
  Tag,
  Typography,
  theme,
  type MenuProps,
} from "antd";
import {
  FileTextOutlined,
  LoginOutlined,
  LogoutOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import { AVATAR_COLOR_OPTIONS, type UserProfile } from "@/data/dashboardData";

const { Text } = Typography;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function UserMenu() {
  const router = useRouter();
  const { message, modal } = App.useApp();
  const { token } = theme.useToken();
  const {
    preferences,
    updateProfile,
    setSettingsOpen,
    profileModalOpen,
    setProfileModalOpen,
    isSignedIn,
    signOut,
    signIn,
  } = useAppPreferences();

  const [form] = Form.useForm<UserProfile>();
  const [draftColor, setDraftColor] = useState(preferences.profile.avatarColor);
  const [draftName, setDraftName] = useState(preferences.profile.name);

  const openProfileModal = () => {
    setDraftColor(preferences.profile.avatarColor);
    setDraftName(preferences.profile.name);
    form.setFieldsValue(preferences.profile);
    setProfileModalOpen(true);
  };

  const handleSaveProfile = async () => {
    const values = await form.validateFields();
    updateProfile({ ...values, avatarColor: draftColor });
    setProfileModalOpen(false);
    message.success("Profile updated");
  };

  const handleSignOut = () => {
    modal.confirm({
      title: "Sign out?",
      content: "This is a demo session. Your local preferences will stay saved.",
      okText: "Sign out",
      okButtonProps: { danger: true },
      onOk: () => {
        signOut();
        message.info("Signed out");
      },
    });
  };

  const handleSignIn = () => {
    signIn();
    message.success(`Signed in as ${preferences.profile.name}`);
  };

  const initials = getInitials(preferences.profile.name);

  const menuItems: MenuProps["items"] = isSignedIn
    ? [
        {
          key: "user-summary",
          disabled: true,
          style: { cursor: "default", opacity: 1 },
          label: (
            <Flex vertical style={{ minWidth: 180, paddingBlock: 2 }}>
              <Flex align="center" justify="space-between" gap={8}>
                <Text strong>{preferences.profile.name}</Text>
                <Tag color="blue" style={{ margin: 0 }}>
                  {preferences.profile.role}
                </Tag>
              </Flex>
              <Text type="secondary" style={{ fontSize: 12 }}>
                {preferences.profile.email}
              </Text>
            </Flex>
          ),
        },
        { type: "divider" },
        {
          key: "profile",
          icon: <UserOutlined />,
          label: "Profile & Account",
        },
        {
          key: "settings",
          icon: <SettingOutlined />,
          label: "Settings",
        },
        {
          key: "reports",
          icon: <FileTextOutlined />,
          label: "Reports",
        },
        { type: "divider" },
        {
          key: "sign-out",
          icon: <LogoutOutlined />,
          label: "Sign out",
          danger: true,
        },
      ]
    : [
        {
          key: "signed-out",
          disabled: true,
          style: { cursor: "default" },
          label: <Text type="secondary">Not signed in</Text>,
        },
        { type: "divider" },
        {
          key: "sign-in",
          icon: <LoginOutlined />,
          label: "Sign in",
        },
      ];

  const handleMenuClick: MenuProps["onClick"] = ({ key }) => {
    if (key === "profile") openProfileModal();
    else if (key === "settings") setSettingsOpen(true);
    else if (key === "reports") router.push("/reports");
    else if (key === "sign-out") handleSignOut();
    else if (key === "sign-in") handleSignIn();
  };

  return (
    <>
      <Dropdown
        trigger={["click"]}
        placement="bottomRight"
        menu={{ items: menuItems, onClick: handleMenuClick }}
      >
        <button
          type="button"
          aria-label="User menu"
          style={{
            background: "none",
            border: "none",
            padding: 0,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          <Avatar
            style={{
              backgroundColor: isSignedIn
                ? preferences.profile.avatarColor
                : "#8c8c8c",
            }}
            icon={!isSignedIn || !initials ? <UserOutlined /> : undefined}
          >
            {isSignedIn && initials ? initials : null}
          </Avatar>
        </button>
      </Dropdown>

      <Modal
        title="Profile & Account"
        open={profileModalOpen}
        onOk={handleSaveProfile}
        onCancel={() => setProfileModalOpen(false)}
        okText="Save changes"
        destroyOnHidden
      >
        <Flex align="center" gap={16} style={{ marginBottom: 20 }}>
          <Avatar
            size={56}
            style={{ backgroundColor: draftColor, fontSize: 20 }}
            icon={!getInitials(draftName) ? <UserOutlined /> : undefined}
          >
            {getInitials(draftName) || null}
          </Avatar>
          <div>
            <Text strong style={{ display: "block", marginBottom: 6 }}>
              Avatar color
            </Text>
            <Flex gap={8}>
              {AVATAR_COLOR_OPTIONS.map((color) => {
                const selected = color === draftColor;
                return (
                  <button
                    key={color}
                    type="button"
                    aria-label={`Choose avatar color ${color}`}
                    onClick={() => setDraftColor(color)}
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      backgroundColor: color,
                      cursor: "pointer",
                      border: selected
                        ? `2px solid ${token.colorText}`
                        : "2px solid transparent",
                      boxShadow: selected
                        ? `0 0 0 2px ${token.colorBgElevated} inset`
                        : "none",
                    }}
                  />
                );
              })}
            </Flex>
          </div>
        </Flex>

        <Form<UserProfile>
          form={form}
          layout="vertical"
          initialValues={preferences.profile}
          onValuesChange={(_, allValues) => {
            if (typeof allValues.name === "string") {
              setDraftName(allValues.name);
            }
          }}
        >
          <Form.Item
            name="name"
            label="Display name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input placeholder="Your name" />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>
          <Form.Item
            name="role"
            label="Role"
            rules={[{ required: true, message: "Please enter your role" }]}
          >
            <Input placeholder="Creator" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}
