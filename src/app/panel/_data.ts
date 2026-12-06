import ShoppingCart from "@/assets/icons/shopping-cart-02.svg";
import ShoppingBag from "@/assets/icons/shopping-bag.svg";
import Settings from "@/assets/icons/settings.svg";
import User from "@/assets/icons/user.svg";

interface linksType {
  id: number;
  text: string;
  href: string;
}

interface sidebarItemsType {
  id: number;
  Icon: string;
  href?: string;
  title: string;
  links?: linksType[];
}

export const sidebarItems: sidebarItemsType[] = [
  {
    id: 1,
    title: "Order",
    Icon: ShoppingBag,
    links: [
      {
        id: 1,
        text: "Transaction",
        href: "",
        // /panel/transaction
      },
      {
        id: 2,
        text: "New Order",
        href: "",
        // /panel/new-Order
      },
    ],
  },
  {
    id: 2,
    title: "Products",
    Icon: ShoppingCart,
    links: [
      {
        id: 1,
        text: "All Products",
        href: "/panel/all-products",
      },
      {
        id: 2,
        text: "Add Product",
        href: "/panel/add-product",
      },
    ],
  },
  {
    id: 3,
    title: "User",
    Icon: User,
    links: [
      {
        id: 1,
        text: "User List",
        href: "",
        // /panel/user-list
      },
      {
        id: 2,
        text: "Add New User",
        href: "",
        // /panel/add-new-user
      },
    ],
  },
  {
    id: 4,
    title: "Setting",
    Icon: Settings,
    href: "",
    // /panel/setting
  },
];
