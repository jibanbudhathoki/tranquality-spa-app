---
name: cms-api
description: Reference for the Tranquility CMS API (customer register/login/logout, forgot/reset password, profile, and site content like FAQs, testimonials, banners, partners, careers). Use when changing src/server/customer.ts, src/server/cms-service.ts, src/app/api/auth/*, src/hooks/use-auth.ts, the account pages, or wiring CMS content into the site.
---

# Tranquility CMS API

This is provider 2 of 2. Provider 1 is the Appointment Service, covered by the `appointment-api` skill. Source: `Tranquility Cms API.postman_collection_nov_18`; behaviour checked against the live API on 2026-11-19.

## Connection
- Env: `CMS_API_URL`, `CMS_API_KEY` (server-only). The key is **different** from `APPOINTMENT_API_KEY`.
- Header: `API-Key: <key>` (the appointment API uses `ApiKey`) and `Accept: application/json`.
- Client: `cmsFetch` in `src/server/cms-service.ts`, built with `createApiClient` from `src/server/http.ts`. It supports `json`, `form` (multipart) and `token` (Bearer).

## Response format (Laravel)
- Success: `{ "data": ... }`.
- Validation: **422** `{ message: "The given data was invalid.", errors: { field: ["msg"] } }`. Some endpoints send `errors.field` as a **plain string**, e.g. forgot-password.
- No or invalid token: **401** `{ message: "Unauthenticated." }`.
- Server bugs return 500 with a full debug trace (APP_DEBUG is on), so never forward raw 5xx bodies to the browser. `errorResponse()` in `src/server/route-helpers.ts` handles this.

## Endpoints
| Method | Path | Auth | Body |
|---|---|---|---|
| POST | `/register` | key | JSON `first_name, last_name, email, phone_number, password, password_confirmation` |
| POST | `/login` | key | JSON `username` (email or phone), `password`, returning `data.access_token` |
| POST | `/logout` | Bearer | — |
| POST | `/forgot-password` | key | form `email` (actually email **or phone**) |
| POST | `/reset-password` | key | form `email`, `token` (the code), `password`, `password_confirmation` |
| GET | `/profile` | Bearer | — |
| POST | `/profile` | Bearer | form `_method=PUT`, `first_name, last_name, email, phone_number, gender` (1 male, 2 female, 3 other), `dob` (yyyy-MM-dd) |
| GET | `/insights`, `/insights/{slug}` | key | `{slug, title, image_url, published_at}`; detail adds `intro`, `sections[{heading, body}]` |
| GET | `/careers`, `/careers/{slug}` | key | `{id, slug, title, role_overview (HTML), description (HTML), key_responsibilities[], requirements[], job_type_text, department, location, experience, salary_range, application_deadline, no_of_vacancies}` |
| GET | `/post-categories` | key | `[{id, title}]` |
| GET | `/posts?categories[0]=1&categories[1]=2`, `/posts/{slug}` | key | `{slug, title, short_note, description (HTML), image, published_at}` |
| GET | `/faqs` | key | `{id, question, answer (HTML), sort_order}` |
| GET | `/testimonials` | key | `{id, name, testimonial (HTML), customer_type, sort_order, image}`. There is no rating field. |
| GET | `/banners` | key | `{id, title, short_note, image_url, type_text: "Slider"}` |
| GET | `/partners` | key | `{id, title, description, image}` |
| GET | `/settings` | key | `{home_tranquility_wellness_section{title, description, image_url, stats[{value, label}], features[{title, description}]}, app_section{title, description, image_url, app_store_url, play_store_url}, contact_detail{title, email_address, phone_number, office_address}, social_links{facebook, instagram, linkedin, tiktok, youtube}, footer_content{tagline, copyright}}` |
| GET | `/banks` | key | A single object, not a list: `{name, account_number, account_holder_name, location, managed_by, image}` |
| GET | `/pages/{slug}` | key | `{id, title, slug, short_note, description}`; `description` is the HTML body. The terms page's CMS slug is `terms-and-condition` (singular), although the collection documents `terms-and-conditions`. |
| POST | `/contacts` | key | form `first_name, last_name, phone_number, email_address, message` (all required) |
| POST | `/applications` | key | multipart `name, email, phone_number` (required), `note`, `career_id` (must exist), `resume` (PDF/DOC/DOCX) |

An unknown slug returns 404, with a debug trace. Images are served from `https://tranquility-cms-api.hpmt.net/uploads/...`.

The Postman collection sends a Bearer token on forgot/reset password, but they work without one.

## Password rules (enforced by the CMS; mirrored in `src/schemas/auth.schema.ts`)
At least 8 characters, with upper and lower case letters, at least one number and at least one symbol, plus a matching confirmation.

## How the site uses it
- The browser calls only `/api/auth/{session,login,register,logout,forgot-password,reset-password,profile}`.
- The access token is stored in the httpOnly cookie `tq_session` (`src/server/session.ts`) and never reaches browser JS.
- The current user comes from `useSession()` (`src/hooks/use-auth.ts`) and is exposed as `user` by `SpaProvider`.

## Unknown, don't assume
- The real `/profile` response shape. `mapCustomer()` guesses snake_case fields, so confirm it with a real login.
- Whether `/register` returns a token. The code falls back to logging in.
- Whether the CMS `access_token` works as the customer JWT for the appointment API's cart, and where the customer code (`M339`) comes from.

## Site content (2026-10-15)
- All content fetchers live in `src/server/cms-content.ts`, cached for 5 minutes (tag `cms`). Lists return `[]` and settings return defaults when the CMS is down; detail fetchers return `null` on 404, and the pages call `notFound()`.
- **CMS HTML is sanitized on the server** (`cleanHtml` / `toPlainText` in `src/server/html.ts`, using sanitize-html pinned at **2.17.5**, the last version supporting Node 20) and rendered with `<RichText>` (typography plugin).
- Where it's used: banners, testimonials and partners on the home page; insights at `/insight/[slug]`; careers at `/career/[slug]`; posts at `/blog` (`?category=id`) and `/blog/[slug]`; FAQs on `/contact`; settings in the footer, the contact card and the LocationModal helpline (loaded in the root layout and exposed as `settings` from `useSpa()`).
- Contact form → `/api/contact` → `POST /contacts`. Career apply (detail page) → `/api/careers/apply` (multipart) → `POST /applications`, sending the job's `id` as `career_id`. Both live in `src/server/cms-forms.ts`.
- `/pages/[slug]` renders `GET /pages/{slug}`; the footer links Terms and Conditions to `/pages/terms-and-conditions`. `PAGE_SLUG_ALIASES` in `getPage()` tries both the plural and singular CMS slugs. A leading `<h1>` in the body becomes the page title so it isn't shown twice.
- The footer tagline comes from `settings.footer_content.tagline`.
- `getSiteSettings()` also loads `/banks` and returns it as `settings.bank`; it is `undefined` when the account is missing or the CMS is unreachable. The bank-transfer cards (`PaymentBankTransferCard`, `MembershipInfoPanel`) then show a "contact us" message.
- The home Tranquility & Wellness section reads `settings.wellness` and the app promo reads `settings.appPromo`. The store badges in the footer and the home page use `settings.appStoreUrl` and `settings.playStoreUrl`. Each falls back to the bundled copy or `src/constants/app-links.ts` when a field is empty.
