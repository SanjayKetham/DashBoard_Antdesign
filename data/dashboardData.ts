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
  lender: string;
  principal: string;
  principalValue: number;
  remaining: string;
  remainingValue: number;
  rate: string;
  rateValue: number;
  emiValue: number;
  nextDue: string;
  progress: number;
  status: "On Track" | "Paid Off";
}

export const loansSummary = {
  totalBorrowed: 49500,
  remainingBalance: 22100,
  nextEmiDue: 540,
  nextEmiDate: "/ Jan 5",
  activeLoans: 4,
};

export const loansData: LoanItem[] = [
  {
    key: "1",
    name: "Studio Equipment Loan",
    lender: "Creator Credit Union",
    principal: "$5,000",
    principalValue: 5000,
    remaining: "$1,500",
    remainingValue: 1500,
    rate: "6.5%",
    rateValue: 6.5,
    emiValue: 220,
    nextDue: "Jan 5",
    progress: 70,
    status: "On Track",
  },
  {
    key: "2",
    name: "Auto Loan",
    lender: "Summit Auto Finance",
    principal: "$18,000",
    principalValue: 18000,
    remaining: "$9,900",
    remainingValue: 9900,
    rate: "5.2%",
    rateValue: 5.2,
    emiValue: 320,
    nextDue: "Jan 12",
    progress: 45,
    status: "On Track",
  },
  {
    key: "3",
    name: "Personal Credit Line",
    lender: "Metro Bank",
    principal: "$3,000",
    principalValue: 3000,
    remaining: "$0",
    remainingValue: 0,
    rate: "8.0%",
    rateValue: 8.0,
    emiValue: 0,
    nextDue: "—",
    progress: 100,
    status: "Paid Off",
  },
  {
    key: "4",
    name: "Home Office Renovation",
    lender: "Harbor Federal",
    principal: "$12,000",
    principalValue: 12000,
    remaining: "$7,200",
    remainingValue: 7200,
    rate: "6.9%",
    rateValue: 6.9,
    emiValue: 290,
    nextDue: "Jan 18",
    progress: 40,
    status: "On Track",
  },
  {
    key: "5",
    name: "Workstation Laptop Financing",
    lender: "TechPay Plan",
    principal: "$3,500",
    principalValue: 3500,
    remaining: "$1,400",
    remainingValue: 1400,
    rate: "0.0%",
    rateValue: 0,
    emiValue: 145,
    nextDue: "Jan 22",
    progress: 60,
    status: "On Track",
  },
  {
    key: "6",
    name: "Camera Gear Installment",
    lender: "LensFinance",
    principal: "$4,000",
    principalValue: 4000,
    remaining: "$0",
    remainingValue: 0,
    rate: "4.5%",
    rateValue: 4.5,
    emiValue: 0,
    nextDue: "—",
    progress: 100,
    status: "Paid Off",
  },
  {
    key: "7",
    name: "Online Course Loan",
    lender: "EduBridge",
    principal: "$4,000",
    principalValue: 4000,
    remaining: "$2,100",
    remainingValue: 2100,
    rate: "5.8%",
    rateValue: 5.8,
    emiValue: 165,
    nextDue: "Jan 27",
    progress: 48,
    status: "On Track",
  },
];

// Expenses Page
export type ExpenseCategoryKey =
  | "Housing"
  | "Food"
  | "Subscriptions"
  | "Travel";

export interface ExpenseCategoryItem {
  key: ExpenseCategoryKey;
  name: string;
  spent: number;
  budget: number;
  color: string;
}

export interface ExpenseItem {
  key: string;
  item: string;
  category: ExpenseCategoryKey;
  date: string;
  isoDate: string;
  amount: string;
  amountValue: number;
}

export const expensesSummary = {
  totalSpent: 1520,
  budgetRemaining: 530,
  topCategory: "Housing",
};

export const expenseCategoriesData: ExpenseCategoryItem[] = [
  { key: "Housing", name: "Housing & Utilities", spent: 995, budget: 1200, color: "#1677ff" },
  { key: "Food", name: "Food & Dining", spent: 340.6, budget: 550, color: "#52c41a" },
  { key: "Subscriptions", name: "Subscriptions", spent: 118.99, budget: 180, color: "#faad14" },
  { key: "Travel", name: "Travel", spent: 334.5, budget: 500, color: "#722ed1" },
];

export const recentExpensesData: ExpenseItem[] = [
  {
    key: "1",
    item: "Electricity & Gas Bill",
    category: "Housing",
    date: "Dec 26",
    isoDate: "2026-12-26",
    amount: "$92.00",
    amountValue: 92.0,
  },
  {
    key: "2",
    item: "Coffee & Lunch Meeting",
    category: "Food",
    date: "Dec 24",
    isoDate: "2026-12-24",
    amount: "$38.20",
    amountValue: 38.2,
  },
  {
    key: "3",
    item: "Adobe Creative Cloud",
    category: "Subscriptions",
    date: "Dec 22",
    isoDate: "2026-12-22",
    amount: "$54.99",
    amountValue: 54.99,
  },
  {
    key: "4",
    item: "Airport Rideshare",
    category: "Travel",
    date: "Dec 21",
    isoDate: "2026-12-21",
    amount: "$46.50",
    amountValue: 46.5,
  },
  {
    key: "5",
    item: "Figma & Cloud Tools",
    category: "Subscriptions",
    date: "Dec 18",
    isoDate: "2026-12-18",
    amount: "$45.00",
    amountValue: 45.0,
  },
  {
    key: "6",
    item: "Grocery Market",
    category: "Food",
    date: "Dec 14",
    isoDate: "2026-12-14",
    amount: "$112.40",
    amountValue: 112.4,
  },
  {
    key: "7",
    item: "Fiber Internet",
    category: "Housing",
    date: "Dec 10",
    isoDate: "2026-12-10",
    amount: "$53.00",
    amountValue: 53.0,
  },
  {
    key: "8",
    item: "Apartment Rent",
    category: "Housing",
    date: "Dec 01",
    isoDate: "2026-12-01",
    amount: "$850.00",
    amountValue: 850.0,
  },
  {
    key: "9",
    item: "Weekend Train Ticket",
    category: "Travel",
    date: "Nov 22",
    isoDate: "2026-11-22",
    amount: "$128.00",
    amountValue: 128.0,
  },
  {
    key: "10",
    item: "Team Dinner",
    category: "Food",
    date: "Nov 15",
    isoDate: "2026-11-15",
    amount: "$190.00",
    amountValue: 190.0,
  },
  {
    key: "11",
    item: "Music & Storage Plan",
    category: "Subscriptions",
    date: "Nov 08",
    isoDate: "2026-11-08",
    amount: "$19.00",
    amountValue: 19.0,
  },
  {
    key: "12",
    item: "Hotel Booking Deposit",
    category: "Travel",
    date: "Oct 18",
    isoDate: "2026-10-18",
    amount: "$160.00",
    amountValue: 160.0,
  },
];

// Trading Page
export type TradingSector = "Technology" | "Consumer" | "ETF" | "Finance";

export interface TradingPositionItem {
  key: string;
  symbol: string;
  name: string;
  sector: TradingSector;
  shares: number;
  price: string;
  priceValue: number;
  change: string;
  changePercent: number;
  value: string;
  marketValue: number;
  dayPnlValue: number;
}

export const tradingSummary = {
  portfolioValue: 16913.3,
  todaysPnl: 237.45,
  totalReturn: 14.6,
  openPositions: 8,
};

export const tradingPositionsData: TradingPositionItem[] = [
  {
    key: "1",
    symbol: "AAPL",
    name: "Apple Inc.",
    sector: "Technology",
    shares: 12,
    price: "$228.40",
    priceValue: 228.4,
    change: "+1.8%",
    changePercent: 1.8,
    value: "$2,740.80",
    marketValue: 2740.8,
    dayPnlValue: 48.45,
  },
  {
    key: "2",
    symbol: "NVDA",
    name: "NVIDIA Corp.",
    sector: "Technology",
    shares: 15,
    price: "$138.20",
    priceValue: 138.2,
    change: "+3.2%",
    changePercent: 3.2,
    value: "$2,073.00",
    marketValue: 2073.0,
    dayPnlValue: 64.28,
  },
  {
    key: "3",
    symbol: "MSFT",
    name: "Microsoft Corp.",
    sector: "Technology",
    shares: 6,
    price: "$436.10",
    priceValue: 436.1,
    change: "-0.4%",
    changePercent: -0.4,
    value: "$2,616.60",
    marketValue: 2616.6,
    dayPnlValue: -10.51,
  },
  {
    key: "4",
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    sector: "Technology",
    shares: 10,
    price: "$192.50",
    priceValue: 192.5,
    change: "+2.1%",
    changePercent: 2.1,
    value: "$1,925.00",
    marketValue: 1925.0,
    dayPnlValue: 39.59,
  },
  {
    key: "5",
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    sector: "Consumer",
    shares: 8,
    price: "$224.30",
    priceValue: 224.3,
    change: "+1.4%",
    changePercent: 1.4,
    value: "$1,794.40",
    marketValue: 1794.4,
    dayPnlValue: 24.78,
  },
  {
    key: "6",
    symbol: "TSLA",
    name: "Tesla Inc.",
    sector: "Consumer",
    shares: 5,
    price: "$342.10",
    priceValue: 342.1,
    change: "-2.3%",
    changePercent: -2.3,
    value: "$1,710.50",
    marketValue: 1710.5,
    dayPnlValue: -40.27,
  },
  {
    key: "7",
    symbol: "VOO",
    name: "Vanguard S&P 500 ETF",
    sector: "ETF",
    shares: 5,
    price: "$548.20",
    priceValue: 548.2,
    change: "+0.9%",
    changePercent: 0.9,
    value: "$2,741.00",
    marketValue: 2741.0,
    dayPnlValue: 24.45,
  },
  {
    key: "8",
    symbol: "JPM",
    name: "JPMorgan Chase",
    sector: "Finance",
    shares: 6,
    price: "$218.67",
    priceValue: 218.67,
    change: "-0.7%",
    changePercent: -0.7,
    value: "$1,312.00",
    marketValue: 1312.0,
    dayPnlValue: -9.25,
  },
];

// Reports Page
export interface MonthlyReportItem {
  key: string;
  year: "2026" | "2025";
  month: string;
  monthIndex: number;
  income: string;
  incomeValue: number;
  expenses: string;
  expensesValue: number;
  net: string;
  netValue: number;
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
  { key: "2026-12", year: "2026", month: "December 2026", monthIndex: 12, income: "$3,240.00", incomeValue: 3240, expenses: "$1,520.00", expensesValue: 1520, net: "$1,720.00", netValue: 1720, status: "Current" },
  { key: "2026-11", year: "2026", month: "November 2026", monthIndex: 11, income: "$2,980.00", incomeValue: 2980, expenses: "$1,410.00", expensesValue: 1410, net: "$1,570.00", netValue: 1570, status: "Closed" },
  { key: "2026-10", year: "2026", month: "October 2026", monthIndex: 10, income: "$3,410.00", incomeValue: 3410, expenses: "$1,680.00", expensesValue: 1680, net: "$1,730.00", netValue: 1730, status: "Closed" },
  { key: "2026-09", year: "2026", month: "September 2026", monthIndex: 9, income: "$3,120.00", incomeValue: 3120, expenses: "$1,490.00", expensesValue: 1490, net: "$1,630.00", netValue: 1630, status: "Closed" },
  { key: "2026-08", year: "2026", month: "August 2026", monthIndex: 8, income: "$2,890.00", incomeValue: 2890, expenses: "$1,540.00", expensesValue: 1540, net: "$1,350.00", netValue: 1350, status: "Closed" },
  { key: "2026-07", year: "2026", month: "July 2026", monthIndex: 7, income: "$3,560.00", incomeValue: 3560, expenses: "$1,720.00", expensesValue: 1720, net: "$1,840.00", netValue: 1840, status: "Closed" },
  { key: "2026-06", year: "2026", month: "June 2026", monthIndex: 6, income: "$3,050.00", incomeValue: 3050, expenses: "$1,390.00", expensesValue: 1390, net: "$1,660.00", netValue: 1660, status: "Closed" },
  { key: "2026-05", year: "2026", month: "May 2026", monthIndex: 5, income: "$2,760.00", incomeValue: 2760, expenses: "$1,460.00", expensesValue: 1460, net: "$1,300.00", netValue: 1300, status: "Closed" },
  { key: "2026-04", year: "2026", month: "April 2026", monthIndex: 4, income: "$3,180.00", incomeValue: 3180, expenses: "$1,510.00", expensesValue: 1510, net: "$1,670.00", netValue: 1670, status: "Closed" },
  { key: "2026-03", year: "2026", month: "March 2026", monthIndex: 3, income: "$2,940.00", incomeValue: 2940, expenses: "$1,380.00", expensesValue: 1380, net: "$1,560.00", netValue: 1560, status: "Closed" },
  { key: "2026-02", year: "2026", month: "February 2026", monthIndex: 2, income: "$2,680.00", incomeValue: 2680, expenses: "$1,290.00", expensesValue: 1290, net: "$1,390.00", netValue: 1390, status: "Closed" },
  { key: "2026-01", year: "2026", month: "January 2026", monthIndex: 1, income: "$2,810.00", incomeValue: 2810, expenses: "$1,440.00", expensesValue: 1440, net: "$1,370.00", netValue: 1370, status: "Closed" },
  { key: "2025-12", year: "2025", month: "December 2025", monthIndex: 12, income: "$2,920.00", incomeValue: 2920, expenses: "$1,610.00", expensesValue: 1610, net: "$1,310.00", netValue: 1310, status: "Closed" },
  { key: "2025-11", year: "2025", month: "November 2025", monthIndex: 11, income: "$2,640.00", incomeValue: 2640, expenses: "$1,480.00", expensesValue: 1480, net: "$1,160.00", netValue: 1160, status: "Closed" },
  { key: "2025-10", year: "2025", month: "October 2025", monthIndex: 10, income: "$2,780.00", incomeValue: 2780, expenses: "$1,520.00", expensesValue: 1520, net: "$1,260.00", netValue: 1260, status: "Closed" },
  { key: "2025-09", year: "2025", month: "September 2025", monthIndex: 9, income: "$2,510.00", incomeValue: 2510, expenses: "$1,390.00", expensesValue: 1390, net: "$1,120.00", netValue: 1120, status: "Closed" },
  { key: "2025-08", year: "2025", month: "August 2025", monthIndex: 8, income: "$2,430.00", incomeValue: 2430, expenses: "$1,420.00", expensesValue: 1420, net: "$1,010.00", netValue: 1010, status: "Closed" },
  { key: "2025-07", year: "2025", month: "July 2025", monthIndex: 7, income: "$2,590.00", incomeValue: 2590, expenses: "$1,470.00", expensesValue: 1470, net: "$1,120.00", netValue: 1120, status: "Closed" },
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
