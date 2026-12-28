"use client";

import React from "react";
import {
  Button,
  Flex,
  Form,
  Input,
  InputNumber,
  Modal,
  Select,
  Typography,
} from "antd";
import { useAppPreferences } from "@/components/AppPreferencesProvider";
import {
  linkedAccountsData,
  walletRangeReferenceDate,
  type WalletTransactionItem,
} from "@/data/dashboardData";

const { Text } = Typography;

const PRESET_AMOUNTS = [100, 250, 500, 1000];

export interface AddFundsFormValues {
  amount: number;
  account: string;
  title: string;
  isoDate: string;
  note?: string;
}

interface AddFundsModalProps {
  open: boolean;
  defaultAccount: string;
  onCancel: () => void;
  onAdd: (transaction: WalletTransactionItem) => void;
}

function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  });
}

function formatUsd(value: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Modal form for recording a new Wallet deposit (Credit transaction).
 */
export default function AddFundsModal({
  open,
  defaultAccount,
  onCancel,
  onAdd,
}: AddFundsModalProps) {
  const { preferences } = useAppPreferences();
  const [form] = Form.useForm<AddFundsFormValues>();

  const handleSubmit = async () => {
    const values = await form.validateFields();
    const amountValue = Number(values.amount.toFixed(2));
    const description = values.note?.trim()
      ? `${values.title.trim()} — ${values.note.trim()}`
      : values.title.trim();

    const transaction: WalletTransactionItem = {
      key: `added-${Date.now()}`,
      title: description,
      date: formatDisplayDate(values.isoDate),
      isoDate: values.isoDate,
      account: values.account,
      type: "Credit",
      amount: `+$${formatUsd(amountValue)}`,
      amountValue,
    };

    onAdd(transaction);
    form.resetFields();
  };

  return (
    <Modal
      title="Add Funds"
      open={open}
      onOk={handleSubmit}
      onCancel={onCancel}
      okText="Add Funds"
      destroyOnHidden
      afterOpenChange={(visible) => {
        if (visible) {
          form.setFieldsValue({
            amount: undefined,
            account: defaultAccount,
            title: "",
            isoDate: walletRangeReferenceDate,
            note: "",
          });
        }
      }}
    >
      <Form<AddFundsFormValues>
        form={form}
        layout="vertical"
        initialValues={{
          account: defaultAccount,
          isoDate: walletRangeReferenceDate,
        }}
        style={{ marginTop: 12 }}
      >
        <Form.Item
          name="amount"
          label="Amount"
          rules={[
            { required: true, message: "Please enter an amount" },
            {
              type: "number",
              min: 0.01,
              message: "Amount must be greater than $0.00",
            },
          ]}
          style={{ marginBottom: 8 }}
        >
          <InputNumber
            prefix="$"
            placeholder="0.00"
            precision={2}
            min={0.01}
            style={{ width: "100%" }}
          />
        </Form.Item>

        <Flex align="center" gap={6} wrap style={{ marginBottom: 16 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>
            Quick add:
          </Text>
          {PRESET_AMOUNTS.map((preset) => (
            <Button
              key={preset}
              size="small"
              onClick={() => form.setFieldValue("amount", preset)}
            >
              +${preset.toLocaleString("en-US")}
            </Button>
          ))}
        </Flex>

        <Form.Item
          name="account"
          label="Destination Account"
          rules={[{ required: true, message: "Please select an account" }]}
        >
          <Select
            options={linkedAccountsData.map((acc) => ({
              label: `${acc.name} (${acc.accountNumber})`,
              value: acc.name,
            }))}
          />
        </Form.Item>

        <Form.Item
          name="title"
          label="Description / Source"
          rules={[
            { required: true, message: "Please enter a description or source" },
          ]}
        >
          <Input placeholder="e.g. YouTube AdSense Payout, Bank Deposit" />
        </Form.Item>

        <Form.Item
          name="isoDate"
          label="Date"
          rules={[{ required: true, message: "Please pick a date" }]}
        >
          <Input
            type="date"
            style={{ colorScheme: preferences.themeMode }}
          />
        </Form.Item>

        <Form.Item name="note" label="Note (optional)" style={{ marginBottom: 0 }}>
          <Input placeholder="Add an optional reference note" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
