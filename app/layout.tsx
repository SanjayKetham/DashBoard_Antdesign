
import "./globals.css";
import { Inter } from "next/font/google";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Suspense, type ReactNode } from "react";

import AppShell from "@/components/AppShell";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Suspense>
          <AntdRegistry>
            <AppShell>{children}</AppShell>
          </AntdRegistry>
        </Suspense>
      </body>
    </html>
  );
}
