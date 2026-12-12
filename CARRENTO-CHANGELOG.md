# Carento review and Stage 1 additions

## Frontend files added
- `context/CartContext.tsx` — browser-persisted saved-vehicle state; stores only listing snapshots in localStorage.
- `app/shop/page.tsx` — saved vehicles page; rechecks current public listings and disables checkout for items no longer listed.
- `app/rent/page.tsx` — rental-only listing page reusing the existing vehicle cards and order modal.
- `app/profile/page.tsx` — customer account overview and existing `/orders/me` history.
- `app/blog/page.tsx` — starter editorial index.
- `app/blog/[slug]/page.tsx` — starter static article pages.

## Frontend files modified
- `app/layout.tsx` — mounts `CartProvider` around the navbar and app content.
- `app/vehicles/page.tsx` — adds saved-vehicle actions to existing vehicle cards.
- `components/vehicle-order/VehicleCard.tsx` — optional Add to saved action; existing Rent/Buy action remains unchanged.
- `components/navbar.tsx` — saved count link; accessible account dropdown; working profile/orders/shop links; correct mobile sign-in route and account actions.
- `components/theme-provider.tsx` — changes invalid `defaultTheme="default"` to `defaultTheme="light"`.
- `context/AuthContext.tsx` — fixes `/auth` path matching so authenticated users are redirected away from login.
- `utils/constant.tsx` — removes Profile from the main nav because it is now in the account dropdown.
- `app/admin/page.tsx` — replaces hard-coded dashboard KPIs and mock recent-vehicle rows with the existing authenticated sales summary and sales-list APIs; adds refresh, search and status filtering.

## Backend file modified
- `src/controller/auth/auth.controller.ts` — login response now includes the user's name, which the frontend `User` type and account menu expect.
- `src/routes/seed-vehicles-2.ts` — closes the incomplete empty seed array so this existing TypeScript file parses. No seed records were invented or added.

## Important existing limitations identified
- The existing order modal labels payment as test mode; the backend payment helper always records a successful test payment. This is not a live payment integration and must not be treated as production payment processing.
- There is no messages/notifications API or page in the supplied backend/frontend archive. No non-functional fake messages inbox was added.
- Profile editing and image upload are not supported by the current API, so the profile page is read-only and uses existing authenticated user/order data.
- Blog articles are starter static content because no blog content model or API exists in the supplied backend.
- The admin dashboard and sales page contain hard-coded sample values/transactions. They were not silently presented as live metrics or rewritten without a confirmed data contract.
- Three frontend files in the supplied archive were empty: `components/data-table/data-table-toolbar.tsx`, `components/car-ui/sectionHero.tsx`, and `app/(main)/contact/ContactForm.tsx`. They were left unchanged because their intended APIs/usage are not established.

## Verification
The uploaded archives did not include `node_modules`, so a full Next.js build and backend TypeScript check could not be run in this environment. Install dependencies and run the project checks locally before deployment.

## Archive/content caveats
- The supplied frontend ZIP did not contain a `public/` directory. Existing pages reference public image paths, so those images may not render until the original public assets are restored into the frontend project.
- The admin sales page at `app/admin/sales/page.tsx` still contains sample transactions and a placeholder export action. Only the main admin dashboard (`app/admin/page.tsx`) was connected to the existing sales APIs.
- The three zero-byte frontend files listed above remain empty and were not imported by the inspected pages.

## Email verification and admin operations update

- Registration now routes users to a dedicated six-digit email OTP verification page before account creation completes.
- Added OTP resend cooldown and verification feedback.
- Replaced the sample-only Sales dashboard with live purchase/rental records, operational summary cards, filters, transaction details, status updates and real CSV export.
- Added an Admin Audit Logs page.
- Added audit-log navigation to the admin sidebar.
- Server-side logout is now requested so the authenticated session can be revoked.
