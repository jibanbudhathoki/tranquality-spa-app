---
name: member-auth
description: Reference for customer login and account APIs on the IMS member API (/v8/api/Login) - register + OTP, getLogin, GetMemberDetails, ChangePassword, loyalty points (/v8/api/Points/v1 GetDivisionWisePoint, GetPoints), CheckMemberExistsByMobile, GetCustomerForWebSite - and how the site wraps them (tq_session cookie, /api/auth/*, /api/points). Use when changing src/server/member-service.ts, src/server/customer.ts, src/server/points.ts, src/server/session.ts, src/app/api/auth/*, src/app/api/points, src/api/auth.api.ts, src/hooks/use-auth.ts, src/schemas/auth.schema.ts, src/types/auth.types.ts, or the login/signup/profile/account pages.
---

# IMS member auth API

Customer login moved here from the Tranquility CMS on 2026-11-20. The CMS (`cms-api` skill) is now content only; bookings/cart are the Appointment Service (`appointment-api` skill), which accepts the token issued here.

Source: `~/Downloads/Tranquility Web Site.postman_collection.json`, folder **Customer** (last updated 2026-11-25). Re-list it when new endpoints are mentioned:
```bash
python3 -I -c 'import json,os;c=json.load(open(os.path.expanduser("~/Downloads/Tranquility Web Site.postman_collection.json")));[print(i["name"],i["request"]["method"],i["request"]["url"]["raw"]) for i in c["item"][0]["item"]]'
```

## Connection
| Env | Value | Notes |
|---|---|---|
| `MEMBER_API_URL` | `https://imsnepal.com:875/v8/api/Login` | Base for all `/Login/*` calls |
| `MEMBER_API_KEY` | secret | Sent as header `apikey`. **Different** from `APPOINTMENT_API_KEY` and `CMS_API_KEY` |
| `IMS_COMPANY_ID` | `66efa…tspa` | `?companyid=` on register/OTP, `companyid` in the login body |
| `POINTS_API_URL` | optional | Defaults to `MEMBER_API_URL` with `/Login` → `/Points/v1` |

Clients (server-only, `src/server/member-service.ts`): `memberFetch` and `pointsFetch`, built on `createApiClient` (`src/server/http.ts`; options `json`, `token` → `Authorization: Bearer`, `cache`). `getCompanyId()` throws if the env is missing.

## Response format
Every response: `{ status: "ok" | "error", result, RefNo, Location, Ex, result2, message }` (only `status`/`result` matter).
- Errors are **HTTP 400** with `result` = human message (e.g. `"Invalid username or password."`). `checked()` also treats a 200 with `status: "error"` as an `ApiError(result, 400)`.
- An expired/invalid token gives 401 → `/api/auth/session` clears the cookie and returns `{ user: null }`.
- Messages from IMS are safe to show the user; `errorResponse()` (`src/server/route-helpers.ts`) forwards 4xx messages and hides 5xx.

## Endpoints
| Method | Path | Auth | Body / query | Result |
|---|---|---|---|---|
| POST | `/registerMember?companyid=` | apikey | JSON `fname, lname, email, mob, sex ("Male"), dob ("1990-11-20"), pwd, mode: "add"` | `"Member checked successfully. Please proceed for OTP validation."` Sends an OTP (SMS or email, unconfirmed). Member **not created yet**. Calling again resends. Existing mobile → 400 `"Operation failed: Mobile Number is already exist."` |
| POST | `/OtpValidation?companyid=` | apikey | JSON `otp, mobile, email, deviceToken, companyid: "", mode: "add", memId: ""` | `"Member register successfully."` (creates the member). Repeat → 400 `"Operation failed: Member is already exist."` |
| POST | `/getLogin` | apikey | JSON `mobile, Password` (**capital P**), `mode: "LOGIN", companyid` | `result{ memid, token: "Bearer eyJ…" }` — strip `Bearer `. 24h JWT, issuer `IMS Software`, claims `unique_name` = memid, `mobile`, `role`. Wrong creds → 400 `"Invalid username or password."` Account without password → "Please use 'Forgot Password'" |
| GET | `/GetMemberDetails` | apikey + Bearer | — | `result{ memid, fname, lname, email, mob, sex ("male"), dob ("1/1/0001" = unset, else "M/D/YYYY" or ISO), add{zone, dist, street, tole, hno}, QRCodePath (= mobile), identificationid, cardType, scheme ("schemeA", "SchemeN" = none), schemeDetails, cardExpireDate (ISO), cardValue }` |
| POST | `/ChangePassword` | apikey + Bearer | JSON `oldPassword, newPassword` | No example response. Postman sends the key as `ApiKey` with a value matching neither configured key; the site sends `MEMBER_API_KEY` (header names are case-insensitive) |
| GET | `/v8/api/Points/v1/GetDivisionWisePoint` | apikey + Bearer | — | Points per division. Only documented response: 400 `"No records found"` (= no points) |
| GET | `/v8/api/Points/v1/GetPoints` | apikey + Bearer | — | Points ledger. **No example yet** |
| GET | `/CheckMemberExistsByMobile?companyid=&mobile=` | apikey | — | `{ status, result: true/false, member }` with the **full member record incl. current OTP**. **Never call from a browser-facing route.** Not used |
| GET | `{APPOINTMENT_API_URL}/GetCustomerForWebSite?id=` | Appointment `ApiKey` | `id` = memid (`M336`) or 10-digit mobile | Appointment Service, not this API (see `appointment-api`). Not used for auth |

Not available in IMS (as of 2026-12-02): logout, profile update, forgot/reset password, login by email.

## How the site wraps it
| Browser calls | Server function (`src/server/customer.ts`) | IMS calls |
|---|---|---|
| `POST /api/auth/login` `{phone, password}` | `loginCustomer` → `setSessionToken` → `getCustomerProfile` | getLogin, GetMemberDetails |
| `POST /api/auth/register` (signup form; also "resend code") | `startRegistration` | registerMember |
| `POST /api/auth/register/verify` `{phone, email, password, otp}` | `completeRegistration` (OTP then auto-login) | OtpValidation, getLogin, GetMemberDetails |
| `GET /api/auth/session` | `getCustomerProfile` | GetMemberDetails (+ membership tiers) |
| `POST /api/auth/change-password` | `changeCustomerPassword` | ChangePassword |
| `GET /api/points` | `getMemberPoints` (`src/server/points.ts`) | GetDivisionWisePoint + GetPoints in parallel |
| `POST /api/auth/logout` | `clearSession` | none (token just expires) |
| `PUT /api/auth/profile` | — | none: returns **501** "contact the spa" |

- **Session**: the token lives only in the httpOnly cookie `tq_session` (24h, `sameSite=lax`, `secure` in prod) via `src/server/session.ts`. Browser JS never sees it. `setSessionToken`/`clearSession` also drop the pending payment cookies (`tq_membership_payment`, `tq_giftcard_payment`).
- **Reusing the token**: `requireSessionToken()` sends it as Bearer to the Appointment Service (cart, appointments, time slots, `UpgradeMembershipTier`, `PurchaseGiftCard`). `getSessionMemberId()` gives the memid where IMS wants a `customerId`.
- **Mapping**: `mapMember()` → `UserSession { memberId, firstName, lastName, fullName, email, phone, gender, dob (yyyy-MM-dd), membership? }`. `sex` is title-cased when sending ("Male"), lower-cased on read. `resolveMembership()` matches `scheme` against `getMembershipTiers()` by id then name; unknown → no membership; `cardExpireDate` → `membership.expiresOn`.
- **Points mapping** is heuristic (fields picked by regex) because no real response is documented; it logs `[points] <endpoint> fields: …` once. Tighten the mapper when real data shows up. "No records found" → zero points / empty ledger.
- **Client**: `src/api/auth.api.ts` + `src/hooks/use-auth.ts` (`useSession`, `useLogin`, `useRegister`, `useVerifyRegistration`, `useLogout`, `useChangePassword`, `useUpdateProfile`). Login/logout/verify reset cart, pending carts and upcoming-appointment queries because the customer changed. `useSession()` is exposed as `user` by `SpaProvider`.
- **Validation** (`src/schemas/auth.schema.ts`): phone = 10 digits (login is by mobile only); new passwords need 8+ chars with upper, lower, digit, symbol (IMS accepts weaker, so login only checks non-empty); OTP 4–8 alphanumerics; `gender`/`dob` optional on signup.
- **Forgot password**: `/account/forgot-password` tells members to contact the spa. The CMS `/forgot-password` can't reset IMS passwords, so don't wire it up.

## Unknown, don't assume
- Whether `registerMember` requires `sex`/`dob`, and whether the OTP goes by SMS or email.
- `ChangePassword`, `GetDivisionWisePoint` (success) and `GetPoints` response shapes.
- Which `scheme` values map to which tiers beyond `schemeA`; logged once as `[member] GetMemberDetails scheme:`.
- New-member `memid` format differs (`G-APP-261120-13272` from getLogin vs `M336` for older members).

## Adding a new member endpoint
1. Add a function in `src/server/customer.ts` (or `points.ts`) using `memberFetch`/`pointsFetch` with `cache: 'no-store'`, and `token` from `getSessionToken()`/`requireSessionToken()` for member-scoped calls.
2. Expose it through a route in `src/app/api/...` using `parseBody(request, zodSchema)` and `errorResponse(err, fallback)`. Never return raw IMS objects that might hold OTPs or passwords.
3. Add the client call in `src/api/auth.api.ts`, a hook in `src/hooks/use-auth.ts`, and update this skill's tables.
