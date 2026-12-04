<!-- BEGIN:tracking-rules -->
## Click tracking (do not skip)

`src/components/ClickTracker.tsx` listens for every click and pushes ONE event to `window.dataLayer` (Tag Manager forwards it to GA4 and Google Ads):

- any `tel:` link -> `call_click` (automatic)
- any WhatsApp-opening button, link or form (Book, Quote, WhatsApp, chat, or any other label) -> `whatsapp_click`. Existing `data-track="book"` / `track="book"` markers can stay; they still count as `whatsapp_click`, never `book_click`.
- Forms: do NOT tag links that only go to `/contact` or `/contact-us`. The form send counts instead (`submitLeadToWhatsApp` in `src/lib/leadToWhatsApp.ts` pushes `whatsapp_click` with `method: "form"`).
- Never call `track()` for something the listener already catches, or one tap will count twice.
- Never push `book_click`.
<!-- END:tracking-rules -->
