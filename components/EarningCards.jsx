
"use client";

import React from "react";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import { Card, Col, Row, Flex, Typography } from "antd";

const { Paragraph, Title } = Typography;

export default function EarningCards() {
  return (
    <Row gutter={16}>

      <Col span={6}>
        <Card variant="borderless">
          <Paragraph type="secondary" style={{ margin: 0 }}>
            Youtube
          </Paragraph>

          <Flex justify="space-between" align="center">
            <Title level={4} style={{ marginBottom: 0 }}>
              $1,234.65
            </Title>

            <ArrowUpOutlined
              style={{ color: "green", fontSize: 24 }}
            />
          </Flex>
        </Card>
      </Col>

      <Col span={6} marginbottom={16}>
        <Card variant="borderless">
          <Paragraph type="secondary" style={{ margin: 0 }}>
            Facebook
          </Paragraph>

          <Flex justify="space-between" align="center">
            <Title level={4} style={{ marginBottom: 0 }}>
              $224.5
            </Title>

            <ArrowDownOutlined
              style={{ color: "red", fontSize: 24 }}
            />
          </Flex>
        </Card>
      </Col>

      <Col span={6}>
        <Card variant="borderless">
          <Paragraph type="secondary" style={{ margin: 0 }}>
            Website
          </Paragraph>

          <Flex justify="space-between" align="center">
            <Title level={4} style={{ marginBottom: 0 }}>
              $674.43
            </Title>

            <ArrowUpOutlined
              style={{ color: "green", fontSize: 24 }}
            />

           
          </Flex>
        </Card>
      </Col>

       <Col span={6}>
        <Card variant="borderless">
          <Paragraph type="secondary" style={{ margin: 0 }}>
            Buy me a coffee
          </Paragraph>

          <Flex justify="space-between" align="center">
            <Title level={4} style={{ marginBottom: 0 }}>
              $453.67
            </Title>

            <ArrowDownOutlined
              style={{ color: "red", fontSize: 24 }}
            />
          </Flex>
        </Card>
      </Col>
    </Row>
  );
}
