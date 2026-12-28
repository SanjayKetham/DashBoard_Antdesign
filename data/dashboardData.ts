import yt1 from "@/public/yt1.webp";
import yt2 from "@/public/yt2.webp";
import yt3 from "@/public/yt3.webp";

// Home - Earning Cards
export type EarningPlatform =
  | "Youtube"
  | "Facebook"
  | "Website"
  | "Buy me a coffee";

export type EarningRange = "7d" | "28d" | "90d" | "ytd";

export interface EarningCardItem {
  title: EarningPlatform;
  amount: string;
  trend: "up" | "down";
}

export const earningCardsData: EarningCardItem[] = [
  { title: "Youtube", amount: "$1,234.65", trend: "up" },
  { title: "Facebook", amount: "$224.5", trend: "down" },
  { title: "Website", amount: "$674.43", trend: "up" },
  { title: "Buy me a coffee", amount: "$453.67", trend: "down" },
];

export const earningCardsByRange: Record<EarningRange, EarningCardItem[]> = {
  "7d": [
    { title: "Youtube", amount: "$342.10", trend: "up" },
    { title: "Facebook", amount: "$58.20", trend: "up" },
    { title: "Website", amount: "$189.40", trend: "up" },
    { title: "Buy me a coffee", amount: "$95.00", trend: "down" },
  ],
  "28d": earningCardsData,
  "90d": [
    { title: "Youtube", amount: "$3,890.25", trend: "up" },
    { title: "Facebook", amount: "$712.80", trend: "down" },
    { title: "Website", amount: "$2,104.60", trend: "up" },
    { title: "Buy me a coffee", amount: "$1,320.15", trend: "up" },
  ],
  ytd: [
    { title: "Youtube", amount: "$14,620.80", trend: "up" },
    { title: "Facebook", amount: "$2,840.10", trend: "down" },
    { title: "Website", amount: "$8,415.90", trend: "up" },
    { title: "Buy me a coffee", amount: "$4,980.40", trend: "up" },
  ],
};

// Home - Top Earnings Lists (Youtube & Website)
export interface TopEarningItem {
  id: string;
  title: string;
  percent: number;
  image: string;
  height: number;
}

export const youtubeTopEarnings: TopEarningItem[] = [
  {
    id: "yt-1",
    title: "Dashboard using HTML AND CSS",
    percent: 70,
    image: yt1.src,
    height: 40,
  },
  {
    id: "yt-2",
    title: "Create a Modern Dashboard UI with HTML, CSS and JavaScript",
    percent: 90,
    image: yt2.src,
    height: 40,
  },
  {
    id: "yt-3",
    title: "How to Create a Modern Dashboard UI with HTML, CSS and JavaScript",
    percent: 60,
    image: yt3.src,
    height: 40,
  },
];

export const websiteTopEarnings: TopEarningItem[] = [
  {
    id: "web-1",
    title: "Next.js 13 Dashboard using Ant Design and Tailwind CSS",
    percent: 70,
    image: yt1.src,
    height: 40,
  },
  {
    id: "web-2",
    title: "Next.js 13 Dashboard using Ant Design and Tailwind CSS",
    percent: 90,
    image: yt2.src,
    height: 50,
  },
  {
    id: "web-3",
    title: "Building personal dashboard using Next.js 13, Ant Design and Tailwind",
    percent: 60,
    image: yt3.src,
    height: 50,
  },
];

// Home - Last 28 Days Chart
export interface DailyEarningItem {
  data: string;
  value: number;
}

export const lastEarningsData: DailyEarningItem[] = [
  { data: "1", value: 38 },
  { data: "2", value: 52 },
  { data: "3", value: 61 },
  { data: "4", value: 145 },
  { data: "5", value: 48 },
  { data: "6", value: 38 },
  { data: "7", value: 38 },
  { data: "8", value: 48 },
  { data: "9", value: 110 },
  { data: "10", value: 120 },
  { data: "11", value: 130 },
  { data: "12", value: 38 },
  { data: "13", value: 200 },
  { data: "14", value: 100 },
  { data: "15", value: 38 },
  { data: "16", value: 140 },
  { data: "17", value: 70 },
  { data: "18", value: 38 },
  { data: "19", value: 38 },
  { data: "20", value: 100 },
  { data: "21", value: 38 },
  { data: "22", value: 60 },
  { data: "23", value: 50 },
  { data: "24", value: 38 },
  { data: "25", value: 23 },
];

const PLATFORM_WEIGHTS: Record<EarningPlatform, number> = {
  Youtube: 0.48,
  Facebook: 0.09,
  Website: 0.26,
  "Buy me a coffee": 0.17,
};

const RANGE_CONFIG: Record<EarningRange, { count: number; scale: number }> = {
  "7d": { count: 7, scale: 1 },
  "28d": { count: 25, scale: 1 },
  "90d": { count: 25, scale: 2.8 },
  ytd: { count: 25, scale: 4.2 },
};

/**
 * Returns chart points filtered by date range and selected platforms.
 * Defaults to the exact `lastEarningsData` values for `28d` with all platforms.
 */
export function getFilteredEarningsSeries(
  range: EarningRange,
  platforms: EarningPlatform[]
): DailyEarningItem[] {
  const { count, scale } = RANGE_CONFIG[range];
  const slice = lastEarningsData.slice(-count);

  const activeWeight =
    platforms.length === 0
      ? 1
      : platforms.reduce((sum, p) => sum + (PLATFORM_WEIGHTS[p] ?? 0), 0);

  return slice.map((point, idx) => ({
    data: range === "7d" ? `Day ${idx + 1}` : point.data,
    value: Math.round(point.value * scale * activeWeight),
  }));
}

// Wallet Page
export interface LinkedAccountItem {
  name: string;
  accountNumber: string;
  status: string;
  isPrimary?: boolean;
}

export type WalletRange = "7d" | "30d" | "90d" | "all";

export interface WalletTransactionItem {
  key: string;
  title: string;
  date: string;
  isoDate: string;
  account: string;
  type: "Credit" | "Debit";
  amount: string;
  amountValue: number;
}

export const walletRangeReferenceDate = "2026-12-28";

export const walletSummary = {
  availableBalance: 12480.5,
  monthlyIncome: 3240.0,
  monthlySpending: 1120.4,
  savingsGoalPercent: 72,
};

export const linkedAccountsData: LinkedAccountItem[] = [
  { name: "Main Checking", accountNumber: "**** 4821", status: "Primary", isPrimary: true },
  { name: "High-Yield Savings", accountNumber: "**** 9014", status: "Active" },
];

export const walletTransactionsData: WalletTransactionItem[] = [
  {
    key: "1",
    title: "YouTube AdSense Payout",
    date: "Dec 26",
    isoDate: "2026-12-26",
    account: "Main Checking",
    type: "Credit",
    amount: "+$1,234.65",
    amountValue: 1234.65,
  },
  {
    key: "2",
    title: "Cloud Hosting",
    date: "Dec 24",
    isoDate: "2026-12-24",
    account: "Main Checking",
    type: "Debit",
    amount: "-$48.00",
    amountValue: 48.0,
  },
  {
    key: "3",
    title: "Savings Interest Credit",
    date: "Dec 22",
    isoDate: "2026-12-22",
    account: "High-Yield Savings",
    type: "Credit",
    amount: "+$42.15",
    amountValue: 42.15,
  },
  {
    key: "4",
    title: "Website Sponsorship",
    date: "Dec 18",
    isoDate: "2026-12-18",
    account: "Main Checking",
    type: "Credit",
    amount: "+$674.43",
    amountValue: 674.43,
  },
  {
    key: "5",
    title: "Software Subscription",
    date: "Dec 15",
    isoDate: "2026-12-15",
    account: "Main Checking",
    type: "Debit",
    amount: "-$29.00",
    amountValue: 29.0,
  },
  {
    key: "6",
    title: "Transfer to Savings",
    date: "Dec 10",
    isoDate: "2026-12-10",
    account: "High-Yield Savings",
    type: "Credit",
    amount: "+$500.00",
    amountValue: 500.0,
  },
  {
    key: "7",
    title: "Studio Microphone",
    date: "Dec 04",
    isoDate: "2026-12-04",
    account: "Main Checking",
    type: "Debit",
    amount: "-$199.00",
    amountValue: 199.0,
  },
  {
    key: "8",
    title: "Buy Me a Coffee Payout",
    date: "Nov 22",
    isoDate: "2026-11-22",
    account: "Main Checking",
    type: "Credit",
    amount: "+$453.67",
    amountValue: 453.67,
  },
  {
    key: "9",
    title: "Emergency Fund Withdrawal",
    date: "Nov 14",
    isoDate: "2026-11-14",
    account: "High-Yield Savings",
    type: "Debit",
    amount: "-$250.00",
    amountValue: 250.0,
  },
  {
    key: "10",
    title: "Facebook Creator Bonus",
    date: "Nov 05",
    isoDate: "2026-11-05",
    account: "Main Checking",
    type: "Credit",
    amount: "+$224.50",
    amountValue: 224.5,
  },
  {
    key: "11",
    title: "Domain Renewal",
    date: "Oct 19",
    isoDate: "2026-10-19",
    account: "Main Checking",
    type: "Debit",
    amount: "-$18.99",
    amountValue: 18.99,
  },
  {
    key: "12",
    title: "Annual Savings Bonus",
    date: "Oct 08",
    isoDate: "2026-10-08",
    account: "High-Yield Savings",
    type: "Credit",
    amount: "+$320.00",
    amountValue: 320.0,
  },
];

// Loans Page
export interface LoanItem {
  key: string;
  name: string;
  principal: string;
  remaining: string;
  rate: string;
  progress: number;
  status: "On Track" | "Paid Off";
}

export const loansSummary = {
  totalBorrowed: 26000,
  remainingBalance: 11400,
  nextEmiDue: 540,
  nextEmiDate: "/ Jan 5",
  activeLoans: 2,
};

export const loansData: LoanItem[] = [
  { key: "1", name: "Studio Equipment Loan", principal: "$5,000", remaining: "$1,500", rate: "6.5%", progress: 70, status: "On Track" },
  { key: "2", name: "Auto Loan", principal: "$18,000", remaining: "$9,900", rate: "5.2%", progress: 45, status: "On Track" },
  { key: "3", name: "Personal Credit Line", principal: "$3,000", remaining: "$0", rate: "8.0%", progress: 100, status: "Paid Off" },
];

// Expenses Page
export interface ExpenseCategoryItem {
  name: string;
  spent: number;
  budget: number;
  color: string;
}

export interface ExpenseItem {
  key: string;
  item: string;
  category: string;
  date: string;
  amount: string;
}

export const expensesSummary = {
  totalSpent: 1520,
  budgetRemaining: 530,
  topCategory: "Housing",
};

export const expenseCategoriesData: ExpenseCategoryItem[] = [
  { name: "Housing & Utilities", spent: 850, budget: 1000, color: "#1677ff" },
  { name: "Food & Dining", spent: 340, budget: 500, color: "#52c41a" },
  { name: "Subscriptions", spent: 120, budget: 150, color: "#faad14" },
  { name: "Travel", spent: 210, budget: 400, color: "#722ed1" },
];

export const recentExpensesData: ExpenseItem[] = [
  { key: "1", item: "Apartment Rent", category: "Housing", date: "Dec 01", amount: "$850.00" },
  { key: "2", item: "Grocery Market", category: "Food", date: "Dec 14", amount: "$112.40" },
  { key: "3", item: "Figma & Cloud Tools", category: "Subscriptions", date: "Dec 18", amount: "$45.00" },
];

// Trading Page
export interface TradingPositionItem {
  key: string;
  symbol: string;
  name: string;
  shares: number;
  price: string;
  change: string;
  value: string;
}

export const tradingSummary = {
  portfolioValue: 7430.4,
  todaysPnl: 142.8,
  totalReturn: 14.6,
  openPositions: 3,
};

export const tradingPositionsData: TradingPositionItem[] = [
  { key: "1", symbol: "AAPL", name: "Apple Inc.", shares: 12, price: "$228.40", change: "+1.8%", value: "$2,740.80" },
  { key: "2", symbol: "NVDA", name: "NVIDIA Corp.", shares: 15, price: "$138.20", change: "+3.2%", value: "$2,073.00" },
  { key: "3", symbol: "MSFT", name: "Microsoft", shares: 6, price: "$436.10", change: "-0.4%", value: "$2,616.60" },
];

// Reports Page
export interface MonthlyReportItem {
  key: string;
  month: string;
  income: string;
  expenses: string;
  net: string;
  status: "Current" | "Closed";
}

export const reportsSummary = {
  q4NetSavings: 5020,
  savingsRate: 52.1,
  estimatedTaxReserve: 1255,
};

export const reportYearOptions = [
  { value: "2026", label: "2026" },
  { value: "2025", label: "2025" },
];

export const monthlyReportsData: MonthlyReportItem[] = [
  { key: "1", month: "December 2026", income: "$3,240.00", expenses: "$1,520.00", net: "$1,720.00", status: "Current" },
  { key: "2", month: "November 2026", income: "$2,980.00", expenses: "$1,410.00", net: "$1,570.00", status: "Closed" },
  { key: "3", month: "October 2026", income: "$3,410.00", expenses: "$1,680.00", net: "$1,730.00", status: "Closed" },
];

// Header - Notifications & User Profile
export type NotificationCategory = "payout" | "reminder" | "budget";

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  category: NotificationCategory;
  href: string;
  read: boolean;
}

export const initialNotificationsData: NotificationItem[] = [
  {
    id: "notif-1",
    title: "YouTube AdSense payout received",
    description: "+$1,234.65 credited to Main Checking.",
    time: "2h ago",
    category: "payout",
    href: "/wallet",
    read: false,
  },
  {
    id: "notif-2",
    title: "Studio Loan EMI due soon",
    description: "$540.00 payment scheduled for Jan 5.",
    time: "5h ago",
    category: "reminder",
    href: "/loans",
    read: false,
  },
  {
    id: "notif-3",
    title: "Housing budget at 85%",
    description: "$850 spent out of your $1,000 monthly limit.",
    time: "1d ago",
    category: "budget",
    href: "/expenses",
    read: false,
  },
  {
    id: "notif-4",
    title: "Website sponsorship settled",
    description: "+$674.43 recorded under Website earnings.",
    time: "3d ago",
    category: "payout",
    href: "/",
    read: true,
  },
  {
    id: "notif-5",
    title: "Monthly report ready",
    description: "December 2026 summary is available to review.",
    time: "5d ago",
    category: "reminder",
    href: "/reports",
    read: true,
  },
];

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  avatarColor: string;
}

export const AVATAR_COLOR_OPTIONS = [
  "#1677ff",
  "#52c41a",
  "#722ed1",
  "#fa8c16",
  "#eb2f96",
];

export const defaultUserProfile: UserProfile = {
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  role: "Creator",
  avatarColor: "#1677ff",
};
