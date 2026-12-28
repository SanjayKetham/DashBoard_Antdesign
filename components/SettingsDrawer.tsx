"use client";

import React from "react";
import {
  App,
  Button,
  Divider,
  Drawer,
  Flex,
  Segmented,
  Select,
  Switch,
  Typography,
} from "antd";
import {
  useAppPreferences,
  type CurrencyCode,
  type ThemeMode,
} from "@/components/AppPreferencesProvider";
import type { EarningRange } from "@/data/dashboardData";

const { Text } = Typography;

export default function SettingsDrawer() {
  const { message } = App.useApp();
  const {
    preferences,
    updatePreferences,
    updateNotificationPrefs,
    resetPreferences,
    settingsOpen,
    setSettingsOpen,
  } = useAppPreferences();

  const handleReset = () => {
    resetPreferences();
    message.success("Settings reset to defaults");
  };

  return (
    <Drawer
      title="Settings"
      placement="right"
      size={360}
      open={settingsOpen}
      onClose={() => setSettingsOpen(false)}
      destroyOnHidden
      footer={
        <Flex justify="space-between" align="center">
          <Button onClick={handleReset}>Reset to defaults</Button>
          <Button type="primary" onClick={() => setSettingsOpen(false)}>
            Done
          </Button>
        </Flex>
      }
    >
      <Flex vertical gap={16}>
        <div>
          <Text strong style={{ display: "block", marginBottom: 12 }}>
            Appearance
          </Text>
          <Flex vertical gap={12}>
            <Flex justify="space-between" align="center">
              <Text>Theme</Text>
              <Segmented<ThemeMode>
                value={preferences.themeMode}
                onChange={(themeMode) => updatePreferences({ themeMode })}
                options={[
                  { label: "Light", value: "light" },
                  { label: "Dark", value: "dark" },
                ]}
              />
            </Flex>
            <Flex justify="space-between" align="center">
              <div>
                <Text style={{ display: "block" }}>Compact layout</Text>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Reduce spacing across controls and cards
                </Text>
              </div>
              <Switch
                checked={preferences.compact}
                onChange={(compact) => updatePreferences({ compact })}
              />
            </Flex>
          </Flex>
        </div>

        <Divider style={{ margin: 0 }} />

        <div>
          <Text strong style={{ display: "block", marginBottom: 12 }}>
            Display &amp; Defaults
          </Text>
          <Flex vertical gap={12}>
            <Flex justify="space-between" align="center">
              <Text>Currency</Text>
              <Select<CurrencyCode>
                value={preferences.currency}
                onChange={(currency) => updatePreferences({ currency })}
                style={{ width: 120 }}
                options={[
                  { label: "USD ($)", value: "USD" },
                  { label: "EUR (€)", value: "EUR" },
                  { label: "INR (₹)", value: "INR" },
                ]}
              />
            </Flex>
            <div>
              <Text style={{ display: "block", marginBottom: 8 }}>
                Default earnings range
              </Text>
              <Segmented<EarningRange>
                block
                value={preferences.defaultRange}
                onChange={(defaultRange) => updatePreferences({ defaultRange })}
                options={[
                  { label: "7D", value: "7d" },
                  { label: "28D", value: "28d" },
                  { label: "90D", value: "90d" },
                  { label: "YTD", value: "ytd" },
                ]}
              />
            </div>
          </Flex>
        </div>

        <Divider style={{ margin: 0 }} />

        <div>
          <Text strong style={{ display: "block", marginBottom: 12 }}>
            Notifications
          </Text>
          <Flex vertical gap={12}>
            <Flex justify="space-between" align="center">
              <div>
                <Text style={{ display: "block" }}>Payout alerts</Text>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  YouTube, Website, and sponsorship credits
                </Text>
              </div>
              <Switch
                checked={preferences.notificationPrefs.payouts}
                onChange={(payouts) => updateNotificationPrefs({ payouts })}
              />
            </Flex>
            <Flex justify="space-between" align="center">
              <div>
                <Text style={{ display: "block" }}>EMI &amp; report reminders</Text>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Upcoming due dates and monthly summaries
                </Text>
              </div>
              <Switch
                checked={preferences.notificationPrefs.reminders}
                onChange={(reminders) => updateNotificationPrefs({ reminders })}
              />
            </Flex>
            <Flex justify="space-between" align="center">
              <div>
                <Text style={{ display: "block" }}>Budget warnings</Text>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Alerts when spending nears category limits
                </Text>
              </div>
              <Switch
                checked={preferences.notificationPrefs.budgetWarnings}
                onChange={(budgetWarnings) =>
                  updateNotificationPrefs({ budgetWarnings })
                }
              />
            </Flex>
          </Flex>
        </div>
      </Flex>
    </Drawer>
  );
}
