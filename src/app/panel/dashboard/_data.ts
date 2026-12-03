import IconWallet from "@/assets/icons/icon-wallet.svg";
import IconPaypal from "@/assets/icons/icon-paypal2.svg";
import IconCreditCard from "@/assets/icons/icon-credit-card.svg";
import Cart from "@/assets/icons/cart.svg";
import Svg1 from "@/assets/icons/SVG-1.svg";
import Svg2 from "@/assets/icons/SVG-2.svg";
import Svg3 from "@/assets/icons/SVG-3.svg";

export type DashboardCard = {
  id: number;
  Icon: React.ElementType;
  value: string;
  title: string;
  percentage: string;
  status: "profit" | "loss";
  iconColor?: string;
};
interface PaymentGatewaysType {
  id: number;
  title: string;
  text: string;
  price: string;
  Icon: string;
  color: string;
}

type SaleStatus =
  | "pending"
  | "refund"
  | "abandoned"
  | "new"
  | "successful"
  | "rejected"
  | "requested";

type Sale = {
  id: number;
  product_name: string;
  customer_name: string;
  total: string;
  created_at: string;
  status: SaleStatus;
};

export const PaymentGateways: PaymentGatewaysType[] = [
  {
    id: 1,
    title: "PayPal",
    text: "Big Brands",
    price: "+$6,235",
    color: `bg-5d87ff/15`,
    Icon: IconPaypal,
  },
  {
    id: 2,
    title: "Binance Wallet",
    text: "Bill payment",
    price: "+$345",
    color: `bg-13deb9/15`,
    Icon: IconWallet,
  },
  {
    id: 3,
    title: "Credit card",
    text: "Money reversed",
    price: "+$2,235",
    color: `bg-ffae1f/15`,
    Icon: IconCreditCard,
  },
  {
    id: 4,
    title: "TRC - 20 Wallet",
    text: "Trust Wallet",
    price: "+$2,235",
    color: `bg-ffae1f/15`,
    Icon: IconCreditCard,
  },
  {
    id: 5,
    title: "Web Money",
    text: "WMZ Wallet",
    price: "+$2,235",
    color: `bg-ffae1f/15`,
    Icon: IconCreditCard,
  },
];

export const sales: Sale[] = [
  {
    id: 1,
    product_name: "Espresso",
    customer_name: "Albert Flores",
    total: "$4.50",
    created_at: "2 min ago",
    status: "pending",
  },
  {
    id: 2,
    product_name: "Cappuccino",
    customer_name: "Olivia Smith",
    total: "$5.80",
    created_at: "8 min ago",
    status: "successful",
  },
  {
    id: 3,
    product_name: "Caramel Macchiato",
    customer_name: "James Wilson",
    total: "$6.50",
    created_at: "15 min ago",
    status: "new",
  },
  {
    id: 4,
    product_name: "Iced Americano",
    customer_name: "Sophia Martinez",
    total: "$4.90",
    created_at: "24 min ago",
    status: "refund",
  },
  {
    id: 5,
    product_name: "Vanilla Latte",
    customer_name: "William Brown",
    total: "$6.20",
    created_at: "35 min ago",
    status: "successful",
  },
  {
    id: 6,
    product_name: "Mocha",
    customer_name: "Emma Davis",
    total: "$6.80",
    created_at: "42 min ago",
    status: "rejected",
  },
  {
    id: 7,
    product_name: "Cold Brew",
    customer_name: "Noah Anderson",
    total: "$5.50",
    created_at: "1 hour ago",
    status: "requested",
  },
];

export const dashboardCards: DashboardCard[] = [
  {
    id: 1,
    Icon: Cart,
    value: "4.710",
    title: "Completed orders",
    percentage: "33",
    status: "profit",
    iconColor: "[&_path]:stroke-blue-600",
  },
  {
    id: 2,
    Icon: Svg1,
    value: "3",
    title: "Pending Orders",
    percentage: "2",
    status: "loss",
  },
  {
    id: 3,
    Icon: Svg2,
    value: "256",
    title: "Total Products",
    percentage: "12",
    status: "profit",
  },
  {
    id: 4,
    Icon: Svg3,
    value: "152$",
    title: "Sales",
    percentage: "22",
    status: "profit",
  },
];
