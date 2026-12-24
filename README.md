![KrishiHaat banner](./KrishiHaat_banner_photo.jpg)

# KrishiHaat

A farm-to-home harvest pre-order platform. Verified farmer groups list an upcoming harvest, and city buyers pre-order it by the kilogram and pay online before it is picked.

## Purpose
Mangoes, rice, honey and fish often pass through several middlemen before reaching a city buyer. With pre-orders, the farmer knows the demand and is paid before harvest, and the buyer gets fresh, traceable produce.

## Links
- **Live site:** https://krishihaat-client-peach.vercel.app/
- **Live API:** https://krishihaat-server-three.vercel.app
- **Client repository:** https://github.com/hasib50/krishihaat-client
- **Server repository:** https://github.com/hasib50/krishihaat-server

## Test accounts
| Role | Email | Password |
|---|---|---|
| Admin | admin@krishihaat.com | Admin@123 |
| Operator (verified) | karim@krishihaat.com | Operator@123 |
| Operator (waiting for verification) | motin@krishihaat.com | Operator@123 |
| Buyer | user@krishihaat.com | User@123 |

**Test payment card:** `4242 4242 4242 4242`, any future expiry date and any CVC.

1. The buyer places a pre-order and is redirected to Stripe Checkout.
2. After payment, the server checks the session with Stripe before confirming the order.
3. The batch stock is reduced with an atomic update, so a batch cannot be oversold.

## Key features
- Three roles (buyer, operator, admin), each with its own dashboard
- Email/password and Google login with BetterAuth, and JWT role protection on the API
- Operator verification by the admin
- Crop management and harvest batch management with status rules
- Server-side search, filter, sort and pagination
- Online payment, with an atomic stock update that prevents overselling
- Admin and operator statistics built with MongoDB aggregation
- Dark and light mode, responsive layout and animations

## AI features (Google Gemini)
- **Harvest Assistant:** answers buyers’ questions and suggests open batches from the database.
- **Description writer:** helps operators write a batch description.

The AI key is used only on the server.

## Payment note
The assignment specifies SSLCommerz. Because of a problem with the SSLCommerz service, Stripe (test mode) is used instead, with permission from the authority.

## npm packages
`next`, `react`, `react-dom`, `better-auth`, `mongodb`, `motion`, `lucide-react`, `recharts`, `sonner`, `tailwindcss`, `daisyui`, `postcss`, `autoprefixer`

## Run locally
Create `.env.local` with `MONGODB_URI`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_IMGBB_KEY`, `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, then:

```bash
npm install
npm run seed:users
npm run dev
```

*The banner images are AI generated.*

# Features Add by Myself
1.  Downloadable PDF receipt (with logo and watermark) for every paid order
2.  Playful animated touches on the payment success page: a butterfly, bees and a cartoon illustration
3. The banner images are AI generated.
The butterfly, bee and cartoon illustrations were added by me and are [AI generated / free to use from SITE NAME / drawn with SVG and CSS].
