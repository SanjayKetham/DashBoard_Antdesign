"use client";

import React from "react";
import { Flex, Typography } from "antd";

const { Title, Text } = Typography;

export default function PageHeader({ title, subtitle, extra }) {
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
