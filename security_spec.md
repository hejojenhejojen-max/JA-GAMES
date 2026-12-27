# JA Games — Security Specification (Phase 0)

## 1. Data Invariants
1. Only verified administrators (`email_verified == true` and bootstrapped email `hejojenhejojen@gmail.com` or active `/admins/{uid}` record) may create, update, or delete `/games/{gameId}` and `/storeConfig/{configId}`.
2. Catalog games and store configuration are publicly readable (`get` and `list`) so visitors can browse JA Games before signing in.
3. User profiles (`/users/{userId}`) and isolated PII (`/users/{userId}/private/{docId}`) are readable and writable exclusively by the owning `userId` or a verified admin.
4. Persistent cart items (`/users/{userId}/cart/{gameId}`) require `request.auth.uid == userId`, `ownerId == request.auth.uid`, valid `quantity` (`1..99`), valid `price` (`> 0`), and `updatedAt == request.time`.
5. Orders (`/orders/{orderId}`) require `ownerId == request.auth.uid`, initial `status == 'pendente'`, `totalQty >= 1 && totalQty <= 500`, `totalValue > 0`, and server timestamps.
6. Regular users cannot change an order's `status`, `totalValue`, `ownerId`, or delete orders. Once an order reaches terminal status (`entregue` or `cancelado`), non-admins cannot update it.
7. Order line items (`/orders/{orderId}/items/{itemId}`) must belong to an existing parent order whose `ownerId == request.auth.uid` (or created in the same batch via `existsAfter` / `getAfter`).
8. All document IDs must pass `isValidId()` (`^[a-zA-Z0-9_\\-]+$`, length `<= 128`).
9. Every string field enforces strict `size()` boundaries; arrays (`categories`) enforce `size() >= 1 && size() <= 5` and first-element type validation.
10. No shadow fields allowed on `create` (`hasAll` + `hasOnly`) or `update` (`affectedKeys().hasOnly(...)`).

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated game creation**: `POST /games/hacked-game` with no auth.
2. **Non-admin game price tamper**: Authenticated customer attempts `UPDATE /games/alan-wake-2` setting `{ price: 0.01 }`.
3. **Spoofed admin email (unverified)**: User with `email: "hejojenhejojen@gmail.com"`, `email_verified: false` writes `/storeConfig/catalog`.
4. **Shadow field on user profile**: User creates `/users/{uid}` with extra field `{ role: "admin" }`.
5. **Cross-user PII read**: User A calls `GET /users/{userB}/private/profile`.
6. **Cross-user cart injection**: User A creates `/users/{userB}/cart/alan-wake-2`.
7. **Invalid cart quantity**: User A writes `/users/{uid}/cart/alan-wake-2` with `{ quantity: -5 }` or `{ quantity: 9999 }`.
8. **Forged order status**: User A creates `/orders/ord1` with `{ status: "entregue" }`.
9. **Unauthorized order status escalation**: User A updates own `/orders/ord1` changing `status` to `"confirmado"`.
10. **Blanket order list scraping**: User A lists `/orders` without `where("ownerId", "==", uid)`.
11. **Oversized ID poisoning**: User creates `/orders/<150-char-string>` or `/games/bad$id`.
12. **Client timestamp forgery**: User creates `/orders/ord2` with `createdAt: 2020-01-01T00:00:00Z` instead of `request.time`.
