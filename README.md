# Aurora Beauty · Signature Nine

Launch time is 15 December 2027, 10:00 in Luanda (09:00 UTC). The countdown uses the absolute timestamp in dist/client/catalogue.js. When rescheduling, also update the display date, time copy, launch calendar file and social metadata.

## Open and test

Open dist/client/index.html to browse the collection from a downloaded copy. The offline signup link goes to the hosted page. The published site is initially private to the owner.

With Node.js 22.13 or later, run `npm run dev` and visit the local address printed by the server. Run `node checks.mjs` for catalogue, rendering, interaction and database tests. The local server uses local.sqlite. The hosted Worker uses a separate Sites D1 database. No dependencies need to be installed.

## Manage the launch

* The original Aurora Beauty shop is independent. This release covers seven body care categories and the nine Signature Nine scents. The source prices for Angola and Canada are stored independently in dist/client/catalogue.js.
* The waitlist uses dist/server/index.js and drizzle/0000_release.sql. The launch_list table holds consented requests, market, language and optional choices, unique per email and market. There is no public subscriber list. Use the owner's Sites data tools to review or export signups privately. Process deletion requests in the database and keep the data only as long as needed for the launch.
* Before inviting customers, finish legal review of privacy and product information, confirm local prices and connect an email service for launch notices with an opt-out. Change access in Sites when ready to share. The images are campaign concepts.
* The Girls Club lives at #/club. Its application form posts to /api/club. Consent and adult confirmation are required. Applications are kept in the agc_applications table, separate from the launch list, with one application per email address. Use the owner's Sites database access for manual review. The site does not automatically invite members, send messages, grant access or offer event bookings. Process applicant data confidentially and review retention and consent before public release.
* Shop by type at #/collection and by fragrance at #/directory. Both use the same 63 campaign shots in images/looks. Scents and sizes are selected before payment becomes available. A change in fragrance preserves the selected size.
* The bag saves selections locally. No payments or reservations are taken. The countdown ends automatically and does not activate sales. Validate the products and stock, configure tax, fulfilment, secure checkout and customer support before opening sales.
* This ZIP omits the hosted project ID, local database, credentials and private formulation documents. dist/client holds the website. The Worker uses the DB and ASSETS bindings.
