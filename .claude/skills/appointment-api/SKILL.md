---
name: appointment-api
description: Reference for the Tranquility Appointment Service + IMS Web POS backend (outlets, services, time slots, appointments, cart, payment, POS pricing/membership discount). Use whenever writing or changing code in src/api, src/hooks, src/constants/endpoint.ts, src/types or src/schemas that talks to bookings, outlets/branches, services, time slots, cart, checkout/payment, products, pricing or membership discounts.
---

# Tranquility Appointment Service + IMS Web POS

Source: "Tranquility Web Site API — Developer Guide" (Oct 13, 2026, @Suraj), derived from the Postman collection *Tranquility Web Site*.

This is **provider 1** of 2. Customer login / identity (the endpoint that issues the customer JWT) belongs to a **separate provider** and is NOT documented here.

> The collection stores no example responses. **Response shapes and the error format are unknown**, so confirm them against the running API before you write response types. Don't make them up. If a type has to be guessed, mark it with `// TODO: confirm response shape`.

## Backends

| Backend | Base URL | Serves |
|---|---|---|
| Appointment Service (`url`) | `https://imsnepal.com:875/v8/api/appointmentservice` (local: `https://localhost:44305`) | Customer, Branch, Service, Appointment, Cart, `GetProduct` |
| IMS Web POS (`posUrl`) | test `http://10098test.imswebpos.com/`, prod `http://tranquilitycentral.inv.imswebpos.com/` | POS item details, membership discount, salesman, POS `/jwt` login |

## Auth and headers

- **Every Appointment Service call**: `ApiKey: <api-key>`, plus `x-customer-id: <customer code>` where it's customer-scoped.
- **Cart (all except `createCart`)**: `Authorization: Bearer <customer JWT>`. The JWT is issued by `IMS Software` with claims `unique_name` = customer code (e.g. `M339`), `mobile` and `role`, and lasts 24h. The login/OTP endpoint is on the *other provider*.
- **POS calls**: `Authorization: Bearer <pos_token>`, `Referer: <tenant host>` (POS resolves the tenant from Referer) and `X-Internal-Request: <internal-key>`. Get `pos_token` from `POST {posUrl}/jwt` with `{ "username", "password" }`. It returns `{ "token": "Bearer eyJ…" }`, so strip the `Bearer ` prefix. Issuer: `IMSErpTokenServer`.
- `GetProduct` sits on the Appointment Service, but the collection sends it with the POS token and Referer. Whether it really needs them is still an open question.

### Secrets: these must stay server-side (in this Next.js app)
- **Never** send the POS username/password, `pos_token`, `X-Internal-Request` or (preferably) `ApiKey` to the browser. Call POS and ApiKey-bearing endpoints from Next route handlers or server code, and read keys from non-`NEXT_PUBLIC_` env vars.
- The only token the browser should hold is the customer JWT.

## Endpoints

Copy the paths **exactly**. The casing is inconsistent and the server may be case-sensitive.

| Area | Method | Path | Auth | Purpose |
|---|---|---|---|---|
| Customer | GET | `/GetCustomerForWebSite?id={codeOrMobile}` | ApiKey | Customer by code (`M339`) or 10-digit mobile |
| Branch | GET | `/getOutlet` | ApiKey | All outlets (ids `TSN`, `TSK`, `TSS`, `TSH`) |
| Service | GET | `/GetServiceListForApp` | ApiKey | Bookable services (numeric ids) |
| Service | GET | `/GetServiceOutlets?serviceId={int}` | ApiKey | Outlets offering a service, used to filter the outlet picker |
| Appointment | POST | `/getTimeSlotForService` | ApiKey | Free slots |
| Appointment | POST | `/SaveAppointment` | ApiKey | Book/edit one appointment directly (skips the cart) |
| Appointment | GET | `/GetUpcomingAppointments` | ApiKey + `x-customer-id` | Customer's future appointments |
| Product | GET | `/GetProduct` | Bearer (POS)? | Product list |
| POS | POST | `{posUrl}/getItemDetailsForTranquility` | Bearer (POS) | Item details/prices by MCODE |
| POS | POST | `{posUrl}/calculateMembershipSchemeDiscount` | Bearer (POS) | Membership discount |
| POS | POST | `{posUrl}/saveSalesman` | Bearer (POS) | Add/edit staff (admin-only, not for the website) |
| POS | POST | `{posUrl}/jwt` | none | POS login |
| Cart | POST | `/createCart` | none | Start a cart for outlet + date |
| Cart | POST | `/addItemToCart` | Bearer (customer) | Add a service at a slot |
| Cart | POST | `/updateCartItem` | Bearer (customer) | Change quantity (matched by `serviceId`) |
| Cart | GET | `/GetCart` | Bearer (customer) | Current open cart |
| Cart | GET | `/removeCartItem/{itemId}` | Bearer (customer) | Remove a line (`itemId` = cart line id, not service id) |
| Cart | GET | `/clearCart` | Bearer (customer) | Empty the open cart |
| Cart | POST | `/confirmCart` | Bearer (customer) | Empty body; cart becomes approval-pending |
| Cart | GET | `/getApprovalPendingCarts` | Bearer (customer) | Carts awaiting staff approval |
| Cart | GET | `/getApprovedCart?cartId={id}` | Bearer (customer) | Approved cart and amount to pay |
| Cart | POST | `/confirmPayment` | Bearer (customer) | Record payment |

Note that `removeCartItem` and `clearCart` change state but use **GET**. Keep GET (it's what the server expects). Don't "fix" them to DELETE on the client.

## Request bodies

```jsonc
// POST /getTimeSlotForService  (date is "dd MMM yyyy", uppercase month)
{ "customerId": "M339", "outletId": "TSK", "serviceId": 180, "appointmentDate": "13 AUG 2026" }

// POST /SaveAppointment
{ "appointmentDate": "2025-01-29", "appointmentTime": "12:00", "customerId": "M339",
  "guid": "w9z5una",   // client-generated, probably for idempotency
  "mode": "add",       // "edit" (unconfirmed) with an existing scheduleId
  "outletId": "TSN", "scheduleId": 0, "serviceId": 138 }

// POST /createCart
{ "outletId": "TSS", "appointmentDate": "2025-04-11" }

// POST /addItemToCart
{ "serviceId": 92, "quantity": 1, "appointmentTime": "13:00", "outletId": "TSS", "appointmentDate": "2026-10-13" }

// POST /updateCartItem
{ "serviceId": 92, "quantity": 5 }

// POST /confirmPayment   (traceId = gateway txn ref, amount in NPR)
{ "cartId": "a66c71c9334e3", "paymentMode": "eSewa", "traceId": "FP003", "amount": 4800 }

// POST {posUrl}/getItemDetailsForTranquility   (division = outlet code or null for all)
{ "division": null, "items": [ { "MCODE": "MCEN2037" }, { "MCODE": "M238" } ] }

// POST {posUrl}/calculateMembershipSchemeDiscount   (balance in NPR)
{ "memId": "TSLPA2090", "division": "TSH", "items": [ { "MCODE": "M101" } ], "balance": 15000 }
```

## Formats

| Item | Format | Example |
|---|---|---|
| Date (most endpoints) | `yyyy-MM-dd` | `2026-10-13` |
| Date (`getTimeSlotForService` only) | `dd MMM yyyy` | `13 AUG 2026` (date-fns: `format(d, 'dd MMM yyyy').toUpperCase()`) |
| Time | `HH:mm` 24h | `13:00` |
| Customer code | `M` + number | `M339` |
| Outlet / division | 3 letters, `TS` prefix | `TSN`, `TSK`, `TSS`, `TSH` |
| Service id | integer | `92` |
| MCODE | `M` / `MCEN` / `MTSK` + number | `MCEN2037` |
| Cart id | 13-char hex | `a66c71c9334e3` |
| Membership id | string | `TSLPA2090` |
| Amounts | number, NPR | `4800` |
| Mobile | 10 digits | `9841814319` |

JSON keys are camelCase, except the POS `MCODE`.

## Booking flow (main website path = cart)

1. Choose an outlet and service: `getOutlet`, `GetServiceListForApp`, `GetServiceOutlets`
2. Find a slot with `getTimeSlotForService`. The customer logs in (other provider) to get the JWT.
3. `createCart` (outlet + date)
4. `addItemToCart` / `updateCartItem` / `removeCartItem` / `GetCart`
5. `confirmCart`, after which the cart is approval-pending
6. **Outlet staff approve it manually, outside the API.** The site polls `getApprovalPendingCarts`.
7. `getApprovedCart?cartId=` gives the amount to pay
8. eSewa checkout, then `confirmPayment`. The booking then appears in `GetUpcomingAppointments`.

`SaveAppointment` is an alternative single-shot booking that skips the cart. Which path the site should use is still open.

## Open questions (don't assume, ask or leave a TODO)

- Response shapes and the error format for every endpoint
- Whether `getTimeSlotForService` accepts `yyyy-MM-dd`
- `SaveAppointment` vs the cart flow: when to use each
- How the customer is told a cart was approved (push/SMS/polling)
- What `guid` means, and whether edit mode is `"edit"`
- Whether `quantity > 1` means anything for a timed service
- Whether `GetProduct` really needs the POS token

## Verified against the live API (2026-10-14)

- **Errors** come back as HTTP 400 `{ "isSuccess": false, "status": "error", "result": "<message>" }` (sometimes `IsSuccess`). `src/server/http.ts` reads `result` as the message.
- **`GET /GetCustomerForWebSite?id=<mobile>`** returns `{ "id": "TSLPA1587", "name": "...", "mobile": "..." }`, or 400 `result: "Invalid Customer"` when there's no such customer. That `id` is the `x-customer-id` / `customerId` for booking calls. It is **not** the CMS login; it is matched by phone number.
  - The site looks it up after login, registration and every profile update (`tryLinkBookingCustomer`), and stores it in the httpOnly cookie `tq_customer`, HMAC-signed with `SESSION_SECRET` and bound to the session token (`src/server/session.ts`). Use `requireBookingCustomerId()` (`src/server/booking-customer.ts`) in any booking route: it returns 401 when logged out and 409 when the phone isn't in the booking system.
- **Cart, per the user (2026-10-14):** `createCart` and `addItemToCart` take `ApiKey` plus `x-customer-id`, with no Bearer token, which contradicts the developer guide. Without a customer id, `createCart` returns 400 "Invalid Customer". Success response shapes are still unknown.
- **Cart rules (business):** one open cart per customer, locked to one branch until it's confirmed or deleted. Items can be other services at that branch, and `quantity` is the number of guests (pax). The API doesn't expose remaining capacity.
- **`GET /GetCart`** (`ApiKey` + `x-customer-id`) returns `{ cartId: "c17cfcd4092dc", Customer: {...full customer record incl. medical history...}, items: [], outlet: { branchId, branchName, address, dbId }, outletId, appointmentDate: "2026-10-15T00:00:00Z", createdAt, updatedAt, status: 0, scheduleId: 0 }`. **Never forward `Customer` to the browser.** The item shape is still unknown (the sample was empty), as is the response when there's no cart (treated as 400/404 or no `cartId` → null).
- **Site implementation:** `GET /api/cart` maps the cart and fills each item's title, image, duration and price from the service list (`getCart` in `src/server/cart.ts`). `POST /api/cart/items` creates the cart when `newCart` is true (the client re-fetches the cart first), then adds the item; the time is converted from "01:00 PM" to "13:00". The client cart is a React Query query (`queryKeys.cart`) in `src/providers/cart-provider.tsx`, removed whenever the session user changes.
- **Update, remove and clear** (all `ApiKey` + `x-customer-id`): `POST /updateCartItem {serviceId, quantity}` (matched by serviceId), `GET /removeCartItem/{itemId}` (cart line id), and `GET /clearCart`. The site exposes them as `PATCH /api/cart/items`, `DELETE /api/cart/items/[itemId]` and `DELETE /api/cart`. When `DELETE /api/cart/items/[itemId]` removes the last line, it then calls `clearCart`, so an empty cart doesn't keep the customer locked to its branch and date (`removeCartItemAndClearIfEmpty`). The guest cap `MAX_GUESTS` lives in `src/constants/booking.ts`.
- **Cart item shape** (from `getApprovalPendingCarts`, presumably the same in `GetCart`): `{ serviceId, serviceName: "BALINESE 90'", imagePath, quantity, appointmentTime: "15:40", displayTime: "03:40 PM", unitPrice, totalPrice }`. There is **no line id**; the site uses `serviceId` as the item id, including for `removeCartItem/{itemId}`.
- **`POST /confirmCart`** (empty body) submits the open cart for staff approval. Its status becomes 1 and it no longer appears in `GetCart`. **`GET /getApprovalPendingCarts`** returns an array of carts in the GetCart format (status 1 = awaiting approval). The site exposes these as `POST /api/cart/confirm` and `GET /api/cart/pending`, shown on the `/account/bookings` page ("My Bookings").
- **Cart date lock:** while a cart exists, every item uses the cart's `appointmentDate`; the schedule step shows the locked date instead of the date strip.
- **`GET /GetUpcomingAppointments`** (`ApiKey` + `x-customer-id`) returns approved appointments: `{ isSuccess, status, result: [{ scheduleId, customer{id, name}, service{id, name}, outlet{...}, appoinmentTime: "06:00", appoinmentDate: "2026-10-15T00:00:00Z" }] }`. Note the API's **"appoinment"** spelling. One entry per service (no guest count or price). The site exposes it as `GET /api/appointments/upcoming` (`src/server/appointments.ts`), shown under "Upcoming Appointments" on `/account/bookings`, above "Awaiting Approval".
- **`GET /GetServiceListForApp?branchId=TSN`** (verified 2026-10-15) returns only that branch's services, in the same shape (e.g. TSN 119 of 266). An unknown branch, or one with no services, returns 400 `result: "No Services found."`, which the site treats as `[]`. The site calls it as `getServices(branchId)` (`src/server/services.ts`), exposes it as `GET /api/services?branchId=` and reads it with `useBranchServices` (`src/hooks/use-services.ts`) for the catalog and the home page's signature services. Cart and appointment lookups still use the full list, because those span branches.
- **`GET /getOutlet` location fields** (verified 2026-11-19, 18 outlets): `Lat`, `Lng`, `SearchName` (the Google Maps listing name, e.g. "Tranquility Spa - The Soaltee Kathmandu"), `GMapsUrl` (a maps.app.goo.gl place link), `ApplePlaceId`, `CustomerViewableOutlet` and sometimes `imageUrl`. Note the PascalCase keys.
  - 12 outlets have coordinates and `CustomerViewableOutlet: true`. The other 6 (Naxal, Hattigauda, Head Office, Sanepa, Central, Lemon Tree) have no location fields at all.
  - `imageUrl` is a 300×300 co-branded logo on white (Tranquility plus the hotel's logo), not a photo, so show it with `object-contain`.
  - `mapOutlet` maps these to `lat`, `lng`, `mapsUrl`, `venue` (`SearchName` without the "Tranquility Spa -" prefix) and `customerViewable` (the flag is true and the outlet has coordinates).
  - The home page spa finder (`FindSpaNearMeSection`) shows only `customerViewable` outlets on a keyless Google Maps embed (`mapEmbedUrl` in `src/lib/outlet-geo.ts`). The site-wide outlet list and booking still use every outlet.
