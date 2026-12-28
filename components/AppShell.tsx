"use client";

import { Layout } from "antd";
import type { ReactNode } from "react";
import AppHeader from "@/components/AppHeader";
import AppPreferencesProvider from "@/components/AppPreferencesProvider";
import SideNav from "@/components/SideNav";

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <AppPreferencesProvider>
      <Layout style={{ minHeight: "100vh" }}>
        <AppHeader />
        <Layout hasSider>
          <SideNav />
          <Layout style={{ minHeight: "calc(100vh - 64px)", padding: 16 }}>
            <Layout.Content>{children}</Layout.Content>
          </Layout>
        </Layout>
      </Layout>
    </AppPreferencesProvider>
  );
}
