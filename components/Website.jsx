
"use client";

import React from "react";
import { Card, Image, Row, Col, Progress, Typography } from "antd";

import yt1 from "../public/yt1.webp";
import yt2 from "../public/yt2.webp";
import yt3 from "../public/yt3.webp";

const { Paragraph } = Typography;

export default function Website() {
  return (
    <div>
      <Card title="Top earnings from Youtube" style={{ marginTop: "16px" }} variant="borderless">
        <Row gutter={[3, 2]}>


          <Col span={24}>
            <Row align="middle" gutter={8}>
              <Col span={6}>
                <Image
                  src={yt1.src}
                  height={40}
                  width={100}
                  alt="YouTube video thumbnail"
                  preview={false}
                />
              </Col>

              <Col span={18}>
                <Paragraph style={{ marginBottom: 0 }}>
                  Next.js 13 Dashboard using Ant Design and Tailwind CSS
                </Paragraph>

                <Progress percent={70} size="small" />
              </Col>
            </Row>
          </Col>


          <Col span={24}>
            <Row align="middle" gutter={8}>
              <Col span={6}>
                <Image
                  src={yt2.src}
                  height={50}
                  width={100}
                  alt="YouTube video thumbnail"
                  preview={false}
                />
              </Col>

              <Col span={18}>
                <Paragraph style={{ marginBottom: 0 }}>
                  Next.js 13 Dashboard using Ant Design and Tailwind CSS
                </Paragraph>

                <Progress percent={90} size="small" />
              </Col>
            </Row>
          </Col>


          <Col span={24}>
            <Row align="middle" gutter={8}>
              <Col span={6}>
                <Image
                  src={yt3.src}
                  height={50}
                  width={100}
                  alt="YouTube video thumbnail"
                  preview={false}
                />
              </Col>

              <Col span={18}>
                <Paragraph style={{ marginBottom: 0 }}>
                    Building personal dashboard using Next.js 13, Ant Design and Tailwind
                </Paragraph>

                <Progress percent={60} size="small" />
              </Col>
            </Row>
          </Col>

        </Row>
      </Card>
    </div>
  );
}
