# Luana'olu'olu — EC Shop

> デザート・冷凍食品ショップの EC サイトと管理画面（1 人で開発）

![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![MySQL](<https://img.shields.io/badge/MySQL%20(MariaDB)-4479A1?style=for-the-badge&logo=mysql&logoColor=white>)
![LINE](https://img.shields.io/badge/LINE%20API-00C300?style=for-the-badge&logo=line&logoColor=white)

## Project Overview

**Luana'olu'olu** is the online shop of a dessert and frozen-food brand. I built it from scratch as the only developer, to replace the hosted EC service the shop used before ("click"), and moved the old customers, products and order history into the new system. About 300 customers order through it.

Customers sign in with LINE, register a profile, and can order after an admin approves the account. They pay when the order is delivered (cash or PayPay). Staff run the shop from an admin panel, and both sides get LINE messages when something changes.

## Key Features

- **LINE Login only**: no passwords for customers; first login leads to a profile form, then admin approval.
- **Shop**: categories, search, recommended items, product variants with stock, favorites, restock requests.
- **Safe checkout**: one database transaction with stock checks, an idempotency key against double orders, and a stamp-card coupon.
- **Admin panel**: products, categories, customers (approval, delivery course), orders (status, delivery date, cancel requests).
- **LINE messages** to customers and admins, sent after the change is saved; a LINE error never fails an order.
- **Data migration**: CSV import scripts for customers, products and orders from the old shop.

## Documentation

1. [System Architecture](./docs/architecture.md)
2. [Database Schema (ER Diagram)](./docs/er-diagram.md)
3. [Key Request Flows](./docs/api-flow.md)
4. [Functional Map](./docs/functional-map.md)
5. [Feature List](./docs/features.md)
