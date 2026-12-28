"use client";

import React from "react";
import { ArrowDownOutlined, ArrowUpOutlined } from "@ant-design/icons";
import { Button, Card, Col, Empty, Flex, Row, Typography } from "antd";
import { earningCardsData, type EarningCardItem } from "@/data/dashboardData";

const { Paragraph, Title } = Typography;

interface EarningCardsProps {
  cards?: EarningCardItem[];
  onResetFilters?: () => void;
}

export default function EarningCards({
  cards = earningCardsData,
  onResetFilters,
}: EarningCardsProps) {
  if (cards.length === 0) {
    return (
      <Card variant="borderless" style={{ marginBottom: 16 }}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No platform cards match the selected filters"
        >
          {onResetFilters && (
            <Button type="link" onClick={onResetFilters}>
              Clear filters
            </Button>
          )}
        </Empty>
      </Card>
    );
  }

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
      {cards.map((card) => (
        <Col key={card.title} xs={24} sm={12} lg={6}>
          <Card variant="borderless">
            <Paragraph type="secondary" style={{ margin: 0 }}>
              {card.title}
            </Paragraph>

            <Flex justify="space-between" align="center">
              <Title level={4} style={{ marginBottom: 0 }}>
                {card.amount}
              </Title>

              {card.trend === "up" ? (
                <ArrowUpOutlined style={{ color: "green", fontSize: 24 }} />
              ) : (
                <ArrowDownOutlined style={{ color: "red", fontSize: 24 }} />
              )}
            </Flex>
          </Card>
        </Col>
      ))}
    </Row>
  );
}
