
<!-- deploy --># Shahmco Global — Website

React 18 + TypeScript + Vite. Innovation Blue dark theme with glassmorphism, Framer Motion animations, Supabase Edge Function contact form, and a vertical WhatsApp glass pill.

---

## Local Development

```bash
npm install
cp .env.example .env          # fill in Supabase credentials
npm run dev                    # http://localhost:5173
```

---

## Environment Variables

Create `.env` (never commit this file):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Both values are found in: Supabase Dashboard → Project Settings → API.

---

## Deploy Frontend → Vercel

```bash
npm install -g vercel
vercel          # first-time: links project, detects Vite automatically
vercel --prod   # production deploy
```

Add the two env vars in **Vercel Dashboard → Project → Settings → Environment Variables**.

---

## Deploy Edge Function → Supabase CLI

```bash
npm install -g supabase
supabase login
supabase link --project-ref <your-project-ref>

# Set Resend API key
supabase secrets set RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx

# Deploy the function
supabase functions deploy send-email
```

Get your project ref from: Supabase Dashboard → Project Settings → General.  
Get your Resend API key from: [resend.com](https://resend.com) → API Keys.

---

## Upgrade Email Sender (after DNS verification)

1. Sign up at [resend.com](https://resend.com)
2. Add domain `shahmco.com` → follow DNS record instructions
3. Once verified, update `supabase/functions/send-email/index.ts` line 38:
   ```
   from: "Shahmco Global <no-reply@shahmco.com>",
   ```
4. Redeploy: `supabase functions deploy send-email`

Until DNS is verified, the function uses `onboarding@resend.dev` (Resend's sandbox sender) — emails will be delivered but the `from` name will show Resend's domain.

---

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | React 18 + TypeScript + Vite 5    |
| Routing     | react-router-dom v6               |
| Animations  | Framer Motion                     |
| Icons       | Lucide React                      |
| Backend     | Supabase Edge Functions (Deno)    |
| Email       | Resend API                        |
| Toasts      | Sonner                            |
| Validation  | Zod                               |
| Deploy      | Vercel (frontend) + Supabase CLI  |
