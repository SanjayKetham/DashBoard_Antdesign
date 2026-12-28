"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { App, ConfigProvider, theme } from "antd";
import {
  defaultUserProfile,
  initialNotificationsData,
  type EarningRange,
  type NotificationCategory,
  type NotificationItem,
  type UserProfile,
} from "@/data/dashboardData";

export type ThemeMode = "light" | "dark";
export type CurrencyCode = "USD" | "EUR" | "INR";

export interface NotificationPreferences {
  payouts: boolean;
  reminders: boolean;
  budgetWarnings: boolean;
}

export interface AppPreferences {
  themeMode: ThemeMode;
  compact: boolean;
  currency: CurrencyCode;
  defaultRange: EarningRange;
  notificationPrefs: NotificationPreferences;
  profile: UserProfile;
}

interface PersistedState {
  preferences: AppPreferences;
  notifications: NotificationItem[];
}

const STORAGE_KEY = "ant-dashboard-state-v1";
const STORAGE_EVENT = "ant-dashboard-state-change";

const DEFAULT_PREFERENCES: AppPreferences = {
  themeMode: "light",
  compact: false,
  currency: "USD",
  defaultRange: "28d",
  notificationPrefs: {
    payouts: true,
    reminders: true,
    budgetWarnings: true,
  },
  profile: defaultUserProfile,
};

const DEFAULT_PERSISTED_STATE: PersistedState = {
  preferences: DEFAULT_PREFERENCES,
  notifications: initialNotificationsData,
};

let cachedRaw: string | null = null;
let cachedState: PersistedState = DEFAULT_PERSISTED_STATE;

function parsePersistedState(raw: string | null): PersistedState {
  if (!raw) return DEFAULT_PERSISTED_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const prefs = parsed.preferences;
    return {
      preferences: {
        themeMode: prefs?.themeMode === "dark" ? "dark" : "light",
        compact: Boolean(prefs?.compact),
        currency:
          prefs?.currency === "EUR" || prefs?.currency === "INR"
            ? prefs.currency
            : "USD",
        defaultRange:
          prefs?.defaultRange === "7d" ||
          prefs?.defaultRange === "28d" ||
          prefs?.defaultRange === "90d" ||
          prefs?.defaultRange === "ytd"
            ? prefs.defaultRange
            : "28d",
        notificationPrefs: {
          ...DEFAULT_PREFERENCES.notificationPrefs,
          ...prefs?.notificationPrefs,
        },
        profile: {
          ...DEFAULT_PREFERENCES.profile,
          ...prefs?.profile,
        },
      },
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : initialNotificationsData,
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

function getClientSnapshot(): PersistedState {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedState = parsePersistedState(raw);
  }
  return cachedState;
}

function getServerSnapshot(): PersistedState {
  return DEFAULT_PERSISTED_STATE;
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(STORAGE_EVENT, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(STORAGE_EVENT, listener);
  };
}

function writePersistedState(next: PersistedState) {
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedState = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota/privacy mode failures; in-memory cache still updates.
  }
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

function isCategoryEnabled(
  category: NotificationCategory,
  prefs: NotificationPreferences
): boolean {
  if (category === "payout") return prefs.payouts;
  if (category === "reminder") return prefs.reminders;
  return prefs.budgetWarnings;
}

interface AppPreferencesContextValue {
  preferences: AppPreferences;
  updatePreferences: (updates: Partial<AppPreferences>) => void;
  updateNotificationPrefs: (updates: Partial<NotificationPreferences>) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  resetPreferences: () => void;
  notifications: NotificationItem[];
  visibleNotifications: NotificationItem[];
  unreadCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  dismissNotification: (id: string) => void;
  clearNotifications: () => void;
  restoreNotifications: () => void;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  profileModalOpen: boolean;
  setProfileModalOpen: (open: boolean) => void;
  isSignedIn: boolean;
  signOut: () => void;
  signIn: () => void;
}

const AppPreferencesContext =
  createContext<AppPreferencesContextValue | null>(null);

export default function AppPreferencesProvider({
  children,
}: {
  children: ReactNode;
}) {
  const state = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [isSignedIn, setIsSignedIn] = useState(true);

  const updatePreferences = useCallback((updates: Partial<AppPreferences>) => {
    const current = getClientSnapshot();
    writePersistedState({
      ...current,
      preferences: { ...current.preferences, ...updates },
    });
  }, []);

  const updateNotificationPrefs = useCallback(
    (updates: Partial<NotificationPreferences>) => {
      const current = getClientSnapshot();
      writePersistedState({
        ...current,
        preferences: {
          ...current.preferences,
          notificationPrefs: {
            ...current.preferences.notificationPrefs,
            ...updates,
          },
        },
      });
    },
    []
  );

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    const current = getClientSnapshot();
    writePersistedState({
      ...current,
      preferences: {
        ...current.preferences,
        profile: { ...current.preferences.profile, ...updates },
      },
    });
  }, []);

  const resetPreferences = useCallback(() => {
    const current = getClientSnapshot();
    writePersistedState({
      ...current,
      preferences: DEFAULT_PREFERENCES,
    });
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    const current = getClientSnapshot();
    writePersistedState({
      ...current,
      notifications: current.notifications.map((item) =>
        item.id === id ? { ...item, read: true } : item
      ),
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    const current = getClientSnapshot();
    writePersistedState({
      ...current,
      notifications: current.notifications.map((item) => ({
        ...item,
        read: true,
      })),
    });
  }, []);

  const dismissNotification = useCallback((id: string) => {
    const current = getClientSnapshot();
    writePersistedState({
      ...current,
      notifications: current.notifications.filter((item) => item.id !== id),
    });
  }, []);

  const clearNotifications = useCallback(() => {
    const current = getClientSnapshot();
    writePersistedState({
      ...current,
      notifications: [],
    });
  }, []);

  const restoreNotifications = useCallback(() => {
    const current = getClientSnapshot();
    writePersistedState({
      ...current,
      notifications: initialNotificationsData,
    });
  }, []);

  const signOut = useCallback(() => setIsSignedIn(false), []);
  const signIn = useCallback(() => setIsSignedIn(true), []);

  const visibleNotifications = useMemo(
    () =>
      state.notifications.filter((item) =>
        isCategoryEnabled(item.category, state.preferences.notificationPrefs)
      ),
    [state.notifications, state.preferences.notificationPrefs]
  );

  const unreadCount = useMemo(
    () => visibleNotifications.filter((item) => !item.read).length,
    [visibleNotifications]
  );

  const algorithms = useMemo(() => {
    const list = [
      state.preferences.themeMode === "dark"
        ? theme.darkAlgorithm
        : theme.defaultAlgorithm,
    ];
    if (state.preferences.compact) {
      list.push(theme.compactAlgorithm);
    }
    return list;
  }, [state.preferences.themeMode, state.preferences.compact]);

  const value = useMemo<AppPreferencesContextValue>(
    () => ({
      preferences: state.preferences,
      updatePreferences,
      updateNotificationPrefs,
      updateProfile,
      resetPreferences,
      notifications: state.notifications,
      visibleNotifications,
      unreadCount,
      markNotificationRead,
      markAllNotificationsRead,
      dismissNotification,
      clearNotifications,
      restoreNotifications,
      settingsOpen,
      setSettingsOpen,
      profileModalOpen,
      setProfileModalOpen,
      isSignedIn,
      signOut,
      signIn,
    }),
    [
      state.preferences,
      state.notifications,
      visibleNotifications,
      unreadCount,
      updatePreferences,
      updateNotificationPrefs,
      updateProfile,
      resetPreferences,
      markNotificationRead,
      markAllNotificationsRead,
      dismissNotification,
      clearNotifications,
      restoreNotifications,
      settingsOpen,
      profileModalOpen,
      isSignedIn,
      signOut,
      signIn,
    ]
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      <ConfigProvider theme={{ algorithm: algorithms }}>
        <App>{children}</App>
      </ConfigProvider>
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error(
      "useAppPreferences must be used within AppPreferencesProvider"
    );
  }
  return ctx;
}
