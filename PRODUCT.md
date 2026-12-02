# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
The owner of Agan Adhigaram, a very small Tamil children's book publisher, runs the whole shop alone: orders, dispatch, books, pre-orders, customers and site content. Works on a laptop at a desk, and on a phone while packing or away from the desk.

## Product Purpose
The admin panel runs the e-commerce shop at aganadhigaram.com. V2 exists so the owner can see at a glance what needs doing, dispatch orders fast, keep books and stock right, and change shop content without a developer. Success: nothing paid goes undispatched or unnoticed, and routine work takes minutes.

## Operating Context
- Under about 10 orders a day; dispatch happens in batches (pack once a day or every few days, then enter courier and tracking ID per order). Spikes around pre-order releases and book launches.
- Orders: booked → dispatched → delivered, or cancelled. Unpaid payment attempts are saved before payment and must never look like real orders.
- Paid orders carry a short order number (AA1001...); the PhonePe payment ID is kept for checking with PhonePe.
- Pre-orders carry an expected delivery date and remark; customers get update mails.
- Payments via PhonePe; confirmation and invoice mails via Resend; Excel exports for orders and sales.

## Capabilities and Constraints
- Existing: book catalogue with Tamil titles, stock, pre-order flags; orders with logistics (courier + tracking); invoices (PDF) and resend; newsletter list; sales reports (paid orders only); admin-only endpoints.
- V2 scope (from client feedback and our proposal): month/year/custom order downloads, pre-orders tab, shipping by weight and location, GST on shipping, gallery/creators/blog/home page managed in admin, customers section, combos, coupons, optional book fields, ISBN/size/weight, double-order warning, cancel order, low-stock alerts.
- Navigation: at most 7–8 top-level sections; related things are tabs inside a section.
- Stack: React 18 + MUI v5 + Firebase (Firestore, Auth, Storage, Functions).
- Undecided: whether customers may change the delivery address while Booked; combo model; shipping rate model.

## Brand Commitments
Name "Agan Adhigaram" (logo: public Logo_Agan.png in the customer app). Customer site uses orange #F19E38, cream #FDF3E2, maroon #9F3239, Poppins. Content is bilingual (Tamil and English book titles).

## Evidence on Hand
Real book photos and creator photos in the customer app's public/images. No real sales figures, reviews or customer data may appear in designs; mock-ups use labelled sample data.

## Product Principles
- Today first: open on what needs action, not on vanity numbers.
- One owner, few clicks: batch actions for dispatch; everything about an order on one screen.
- Paid is truth: unpaid attempts are separate and clearly labelled everywhere.
- Owner edits the shop: content changes never need a developer.
- Works on a phone for the dispatch run.
