# Functional Map

![Functional Map](../../../public/luana-images/functional_map.png)

Source: [functional.mmd](./functional.mmd)

## Customer Shop (SvelteKit)

- **LINE Login**: first login opens the profile form; ordering starts after an admin approves the account.
- **Catalog**: categories, search, recommended items, product details (allergy info, how to eat), variants with stock.
- **Favorites** (♡) and **restock requests** for sold-out items.
- **Cart and checkout**: desired delivery date (closed days are blocked), cash or PayPay on delivery.
- **My orders**: order history, cancel requests.
- **Stamp card**: stamps from delivered orders turn into a discount coupon.
- Installable as a PWA.

## Admin Panel

- **Products and categories**: create, edit, hide, variants, stock, image upload.
- **Customers**: approve accounts, set the delivery course number.
- **Orders**: change status, change the delivery date, accept or refuse cancel requests, sort by desired date.
- **Restock requests**: see which sold-out items customers want most.

## LINE Messages

- **To customers**: account approved, order placed, confirmed, delivered, cancelled, delivery date changed, cancel request refused.
- **To admins**: new or changed customer, new order, cancel request.

## Data Migration

- CSV import of customers, categories, products, product images, orders and order details from the old shop.
