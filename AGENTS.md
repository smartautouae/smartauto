<!-- BEGIN:tracking-rules -->
## Click tracking (do not skip)

`src/components/ClickTracker.tsx` listens for every click and pushes ONE event to `window.dataLayer` (Tag Manager forwards it to GA4 and Google Ads):

- any `tel:` link -> `call_click` (automatic)
- any WhatsApp link (`wa.me`, `wa.link`, `whatsapp.com`) -> `whatsapp_click` (automatic)
- any **Book** button -> add `data-track="book"` (or `track="book"` on `GoldBtn` / `OutlineBtn`) -> `book_click`. A Book button that links to WhatsApp counts as Book only, not WhatsApp too.
- Do NOT tag links that only go to `/contact` or `/contact-us`. The form send counts instead (`submitLeadToWhatsApp` in `src/lib/leadToWhatsApp.ts` pushes `book_click` with `method: "form"`).
- Never call `track()` for something the listener already catches, or one tap will count twice.
<!-- END:tracking-rules -->
