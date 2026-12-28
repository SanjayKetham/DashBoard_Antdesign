"use client";

import React, { useMemo, useState } from "react";
import {
  Card,
  Col,
  Empty,
  Image,
  Input,
  Progress,
  Row,
  Select,
  Space,
  Typography,
} from "antd";
import type { TopEarningItem } from "@/data/dashboardData";

const { Paragraph } = Typography;

type SortOption = "percent-desc" | "percent-asc" | "title-asc";

interface TopEarningsCardProps {
  title: string;
  items: TopEarningItem[];
  imageAlt: string;
}

/**
 * Shared card for platform top-earnings lists with local keyword search and sorting.
 */
export default function TopEarningsCard({
  title,
  items,
  imageAlt,
}: TopEarningsCardProps) {
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("percent-desc");

  const visibleItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = normalized
      ? items.filter((item) => item.title.toLowerCase().includes(normalized))
      : items;

    return [...filtered].sort((a, b) => {
      if (sortBy === "percent-asc") return a.percent - b.percent;
      if (sortBy === "title-asc") return a.title.localeCompare(b.title);
      return b.percent - a.percent;
    });
  }, [items, query, sortBy]);

  return (
    <Card
      title={title}
      variant="borderless"
      extra={
        <Space size={8} wrap>
          <Input.Search
            placeholder="Search title..."
            allowClear
            size="small"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ width: 160 }}
          />
          <Select<SortOption>
            size="small"
            value={sortBy}
            onChange={setSortBy}
            style={{ width: 120 }}
            options={[
              { value: "percent-desc", label: "Highest %" },
              { value: "percent-asc", label: "Lowest %" },
              { value: "title-asc", label: "Title A–Z" },
            ]}
          />
        </Space>
      }
    >
      {visibleItems.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No matching items"
        />
      ) : (
        <Row gutter={[8, 12]}>
          {visibleItems.map((item) => (
            <Col key={item.id} span={24}>
              <Row align="middle" gutter={8}>
                <Col span={6}>
                  <Image
                    src={item.image}
                    height={item.height}
                    width={100}
                    alt={imageAlt}
                    preview={false}
                  />
                </Col>

                <Col span={18}>
                  <Paragraph style={{ marginBottom: 0 }}>{item.title}</Paragraph>
                  <Progress percent={item.percent} size="small" />
                </Col>
              </Row>
            </Col>
          ))}
        </Row>
      )}
    </Card>
  );
}
