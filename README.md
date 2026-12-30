# Ganav Global Export

A bulk import–export website for spices, botanical powders and other natural ingredients. The company name, contact details and social links live in `src/config/brand.ts`. Nothing on the public site invents a registration number, a shipment count or a certificate.

## Run it

```bash
npm install
npm run images
npm run dev
```

Open http://localhost:5173.

## Connect Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_SITE_URL`.
3. In the SQL editor, run `supabase/schema.sql`.
4. In Authentication, create a user. Then promote that user:

```sql
update public.profiles set role = 'admin' where id = '<user-uuid>';
```

5. Deploy the inquiry function and set secrets only in Supabase, never in the frontend:

```bash
supabase secrets set RESEND_API_KEY=... INQUIRY_NOTIFY_EMAIL=... INQUIRY_FROM_EMAIL=...
supabase functions deploy submit-inquiry
```

The anon key is the only key used by the browser. The service-role key stays inside the edge function. Public visitors can submit an inquiry. They cannot read inquiries, private files, or change the catalogue. A certificate can be marked verified only when a PDF is stored.

Until Supabase is connected, or if saving fails, the Inquire and Contact forms do not save anything. After validation they show the buyer's details as plain text with "Send by WhatsApp" and "Send by email" buttons, and state clearly that nothing is sent until the buyer presses send in the app that opens. They never show a false success.

## Administration

Sign in at `/admin`. From there you can edit products, certificates, documents, inquiry status, company details, homepage text and SEO fields. Export the visible inquiries as CSV.

## Images

Photographs in `public/images` are generated for this project. `npm run images` rebuilds the WebP and JPEG files, including the truck cutout, from `assets-raw`.
