# INSTA CLUB — boshlang‘ich loyiha

Bu repository INSTA CLUB Telegram Mini App uchun boshlang‘ich frontend va Supabase sxemasini saqlaydi.

## Hozir mavjud
- React + TypeScript + Vite frontend.
- Telegram Web App SDK ulanishi va Telegram ichida ochilganini aniqlash.
- Supabase client uchun environment sozlamalari.
- Dastlabki UI (bosh sahifa, hikoyalar, navigatsiya).
- Supabase SQL: profiles, posts, follows, likes jadvallari va RLS.
- Telegram `initData` imzosini tekshiruvchi Supabase Edge Function.

**Muhim:** bu hali to‘liq ijtimoiy tarmoq emas. Post yuklash, Direct, Stories, bildirishnomalar, moderatsiya va bot `/start` serveri keyingi bosqichlarda qo‘shiladi. Frontend ichida Telegram ma’lumotini `initDataUnsafe` orqali o‘qishning o‘zi autentifikatsiya hisoblanmaydi; haqiqiy ishonch serverdagi `initData` tekshiruvidan keyin beriladi.

## Ishga tushirish
1. Node.js 20+ o‘rnating.
2. `npm install`
3. `.env.example` nusxasini `.env` nomi bilan saqlang.
4. Supabase Project URL va anon/publishable key qiymatlarini kiriting.
5. `npm run dev`

## Supabase
1. `supabase/schema.sql` faylini Supabase SQL Editor’da ishga tushiring.
2. Edge Function `telegram-auth` ni deploy qiling.
3. Function secrets:
   - `BOT_TOKEN` — @instagramclubuz_bot tokeni (faqat Supabase secrets ichida)
   - `OWNER_TELEGRAM_ID` — `7967534745`
4. `SUPABASE_URL` va `SUPABASE_SERVICE_ROLE_KEY` Supabase Edge Functions muhitida mavjud bo‘lishi kerak.

## Deploy
Frontend Netlify’ga alohida yangi site sifatida deploy qilinadi. Eski Instagram Baraban Netlify loyihasini ishlatmang.
