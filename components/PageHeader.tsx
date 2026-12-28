"use client";

import React, { type ReactNode } from "react";
import { Flex, Typography } from "antd";

const { Title, Text } = Typography;

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  extra?: ReactNode;
}

export default function PageHeader({ title, subtitle, extra }: PageHeaderProps) {
  return (
    <Flex
      justify="space-between"
      align="center"
      style={{ marginBottom: 16 }}
      wrap="wrap"
      gap={12}
    >
      <div>
        <Title level={3} style={{ margin: 0 }}>
          {title}
        </Title>
        {subtitle && <Text type="secondary">{subtitle}</Text>}
      </div>
      {extra && <div>{extra}</div>}
    </Flex>
  );
}
