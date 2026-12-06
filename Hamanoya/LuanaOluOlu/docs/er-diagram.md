# Database Design — ER Diagram

![ER Diagram](../../../public/luana-images/er_diagram.png)

Source: [er_diagram.mmd](./er_diagram.mmd). The database is MariaDB (MySQL) on Xserver, managed with TypeORM migrations.

## Users

- **`users`**: customers and admins (`role`). Customers sign in with LINE (`line_user_id`). `is_active` stays false until an admin approves the account. `company_name`, `section` and `course_number` are used for delivery.
- `legacy_id` keeps the customer's ID from the old shop, so imported orders and stamps can be linked.

## Catalog

- **`categories`** → **`products`** → **`product_variants`**. A variant has its own price and stock (`stock_total`, `stock_remain`).
- `products.status`: `ON_SALE`, `SOLD_OUT`, `HIDDEN`. A product becomes sold out when its last variant runs out.
- **`favorites`** and **`product_requests`** (restock requests, with a count per customer) point to products.

## Cart and Orders

- **`cart_items`**: one line per customer and variant.
- **`orders`**: status `WAITING → CONFIRMED → DELIVERING → DONE` (or `CANCELLED`), payment method `COD` or `PAYPAY_ON_DELIVERY`, desired delivery date, cancel request fields.
  - `order_number` (`YYYYMMDD-NNNNNN`) and `idempotency_key` are unique.
- **`order_details`**: a snapshot of each line (product name, variant name, unit price), so old orders do not change when a product is edited or deleted.

## Stamp Cards

- **`stamp_cards`**: `COLLECTING → REWARDED → USED`. Stamps are not stored in a counter: they are the customer's DONE orders that have not expired, plus stamps migrated from the old shop.
- A full card becomes a coupon (`discount_amount`, `coupon_expires_at`); `used_order_id` records the order it was used on.
- A generated column with a unique index allows only one `COLLECTING` card per customer.
