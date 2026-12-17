# ☕ Coffee Shop

A responsive coffee shop e-commerce app with a Supabase backend and an admin panel for managing products. Built with Next.js, TypeScript and Tailwind CSS.

> 🚧 This project is under active development. More features are coming soon.

🔗 **[Live Demo](https://ma-coffee-shop.netlify.app/)**

![Coffee Shop home page](./public/images/readme/HomePage.png)

## ✨ Features

- Sign up, log in and log out with Supabase Auth
- Role-protected admin panel
- Add, edit and delete products, with image uploads and a rich text description
- Product list and product pages with related products from the same category
- Responsive layout with smooth animations

## 🚧 In Progress

- Cart and payment pages (UI only for now)
- Shop filters
- Real data for the admin dashboard

## 🛠️ Tech Stack

| Area          | Tools                                                         |
| ------------- | ------------------------------------------------------------- |
| Framework     | Next.js 16 (App Router, Server Actions), React 19, TypeScript |
| Styling & UI  | Tailwind CSS 4, shadcn/ui, Motion, Swiper                     |
| Backend       | Supabase (Auth, Database, Storage)                            |
| State & Forms | Redux Toolkit, React Hook Form, Zod                           |
| Editor        | Tiptap                                                        |

## 🚀 Getting Started

You need Node.js 20.9+ and a [Supabase](https://supabase.com) project.

```bash
git clone https://github.com/MehtiAbdullahi/Coffee_Shop.git
cd Coffee_Shop
npm install
```

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

The app expects these in your Supabase project:

- A `coffee_shop_products` table
- A `profiles` table with `id`, `username` and `role` (set `role` to `admin` to open `/panel`)
- A public storage bucket named `coffee-shop-images`

Then start the dev server and open http://localhost:3000:

```bash
npm run dev
```

## 👨‍💻 Developer

**Mehti Abdullahi** — [@MehtiAbdullahi](https://github.com/MehtiAbdullahi)
