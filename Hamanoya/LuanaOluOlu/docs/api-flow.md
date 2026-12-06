# Key Request Flows

## 1. LINE Login and Account Approval

```mermaid
sequenceDiagram
    participant C as Customer (browser)
    participant FE as SvelteKit
    participant BE as NestJS
    participant L as LINE Login
    participant DB as MariaDB

    C->>FE: Open the shop
    FE->>BE: GET /api/auth/me (cookie)
    BE-->>FE: not logged in
    FE-->>C: /login
    C->>BE: /api/auth/line
    BE-->>C: redirect to LINE
    C->>L: Log in, allow
    L-->>BE: callback with code
    BE->>L: exchange code, get profile
    BE->>DB: find or create user by line_user_id
    BE-->>C: set httpOnly customer_session, back to the shop
    FE-->>C: /register (first login) or /pending (not approved yet)
    Note over BE: When an admin approves the account,<br/>the customer gets a LINE message.
```

## 2. Checkout (one transaction)

```mermaid
sequenceDiagram
    participant C as Customer
    participant BE as NestJS CheckoutService
    participant DB as MariaDB
    participant L as LINE Messaging

    C->>BE: POST /api/orders (idempotency key)
    BE->>DB: order with this key exists? → return it
    BE->>DB: BEGIN, lock the cart lines
    BE->>DB: UPDATE variant SET stock_remain = stock_remain - qty WHERE stock_remain >= qty
    Note over BE,DB: If one line fails, ROLLBACK everything
    BE->>DB: INSERT order + order_details (snapshots)
    BE->>DB: claim coupon: UPDATE stamp_card ... WHERE used_order_id IS NULL
    BE->>DB: DELETE cart lines, COMMIT
    BE-->>C: order number
    BE--)L: message to the customer and admins (not awaited)
```

- A double tap or a lost response is safe: the second request finds the same order (unique key) or an empty cart, and gets the first order back.
- A random order number can collide with one from the same day; the service retries with a new number.

## 3. Order Status and Stamps

1. Admin moves an order `WAITING → CONFIRMED → DELIVERING → DONE` in the admin panel.
2. When it becomes `DONE`, the stamp goes on the customer's `COLLECTING` card, in the same transaction.
3. When the card has enough valid stamps, it becomes a coupon (`REWARDED`), and the customer is told by LINE.

## 4. Cancel Request

1. The customer asks to cancel (only while the order is still early in the flow).
2. The admins get a LINE message.
3. An admin cancels the order (stock goes back) or refuses the request; the customer gets a LINE message either way.

## 5. Data Migration from the Old Shop

CSV export of the old shop → `npm run import:users | import:categories | import:products | import:orders` → rows are loaded into a staging table and checked (required values, unique IDs) → saved with `legacy_id`. Rows that were already imported are refused, so nothing is imported twice.
