# Say Yes Medellín: branch plan

`main` is the live version: bilingual site, tours, and a Reserve button that opens WhatsApp.
`full-demo` is the old all-in-one demo (dashboard, checkout, itinerary builder, payments). Take pieces from it, do not merge it.

Each branch below covers one item of the contract, built in this order. Merge into `main` only when the previous one is done and checked.

1. `feature/01-real-content`: her real tours, prices, photos, policies, about text, WhatsApp number (NEXT_PUBLIC_WHATSAPP_NUMBER).
2. `feature/02-database`: where tours, bookings and leads are stored.
3. `feature/03-dashboard`: private dashboard (bookings, availability, tour prices and photos, leads, payment reports, settings, notifications).
4. `feature/04-google-calendar`: block unavailable days from her Google Calendar.
5. `feature/05-itinerary-emails`: itinerary requests sent to her email, with a confirmation to the guest.
6. `feature/06-bold-payments`: online payments with Bold (or her gateway), with cancellation policy acceptance and signature.

Monthly updates and support (3 hours a month) are a service, not a branch.
