<div align="center">

# TypeBench — Precision Typing Studio

**Yozish tezligingizni professional darajaga olib chiqing.**

O'zbekcha, ruscha va inglizcha matnlar, 5 darajali missiyalar (Easy → Hell), real Leaderboard, chuqur analitika va 10-barmoqli trenajyor — barchasi bitta toza studiyada.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-typebench--studio.netlify.app-0a0a0a?style=for-the-badge&logo=netlify&logoColor=white)](https://typebench-studio.netlify.app)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)

[![TypeBench bosh sahifa](docs/screenshots/home.webp)](https://typebench-studio.netlify.app)

</div>

---

## Sayt haqida

**TypeBench** — brauzerda ishlaydigan yozish tezligi trenajyori. Foydalanuvchi 15, 30 yoki 60 soniyalik mashqni bajaradi, WPM (daqiqadagi so'z) va aniqlik foizini oladi, natijani saqlaydi va Leaderboard'da boshqalar bilan bellashadi.

Loyiha uch tilda ishlaydi: **UZ / RU / EN**. Interfeys, matnlar va xabarlar shu tillarga moslashadi.

## Imkoniyatlar

| | |
|---|---|
| 🌐 **3 til, 4 rejim** | Matn, so'zlar, uzun so'zlar, kalta so'zlar va o'z matningiz (+) |
| 🎯 **5 qiyinlik darajasi** | Easy, Mid, Hard, Extreme, Hell — 15 ta mission va badge'lar |
| 🏆 **Real Leaderboard** | Kunlik, haftalik va oylik reyting, foydalanuvchilar bellashuvi |
| 📊 **Chuqur analitika** | Raw WPM, barqarorlik, zaif harflar tahlili va maslahatlar (Pro / Max) |
| ✋ **Barmoqlar mashqi** | 10-barmoqli klaviatura trenajyori, 3 rejim (Max) |
| 💳 **Tariflar** | Free, Pro ($4/oy), Max ($9/oy) — Uzcard / Humo demo to'lov va promo kod |
| 👤 **Profil va sozlamalar** | Ism, avatar, tema (Light / Dark), xato ovozi, admin panel |
| 📱 **Moslashuvchan dizayn** | Telefon, planshet va kompyuterda bir xil ko'rinadi |

## Ekran rasmlari

Barcha rasmlar yengil: 900px kenglikdagi WebP, jami hajmi **~112 KB**.

| Bosh sahifa | Mashq |
|---|---|
| ![Bosh sahifa](docs/screenshots/home.webp) | ![Mashq](docs/screenshots/practice.webp) |
| **Leaderboard** | **Missiyalar va badge'lar** |
| ![Leaderboard](docs/screenshots/leaderboard.webp) | ![Missiyalar](docs/screenshots/missions.webp) |
| **Tariflar** | **Barmoqlar mashqi** |
| ![Tariflar](docs/screenshots/pricing.webp) | ![Barmoqlar](docs/screenshots/fingers.webp) |
| **Sozlamalar** | **Profil** |
| ![Sozlamalar](docs/screenshots/settings.webp) | ![Profil](docs/screenshots/profile.webp) |

## Texnologiyalar

- **HTML5 + CSS3** — bitta sahifali interfeys, CSS o'zgaruvchilari bilan Light / Dark tema
- **JavaScript (Vanilla)** — o'yin mantig'i, taymer, WPM hisoblash, analitika, `localStorage`
- **Supabase** — ro'yxatdan o'tish, profil va Leaderboard natijalari (`profiles`, `results`)
- **Netlify** — statik hosting va deploy

## Lokal ishga tushirish

Loyiha statik sayt, build talab qilmaydi.

```bash
git clone https://github.com/Dilbek-Eshturdiyev/typebench-studio.git
cd typebench-studio
python3 -m http.server 8080
# brauzerda: http://localhost:8080
```

## Loyiha tuzilishi

```
typebench-studio/
├── index.html          # Sahifa tuzilmasi va barcha bo'limlar (view'lar)
├── style.css           # Dizayn, tema va moslashuvchan uslublar
├── app.js              # O'yin mantig'i, tahlil, Supabase, tariflar
├── docs/
│   └── screenshots/    # README uchun 8 ta WebP rasm (jami ~112 KB)
└── README.md
```

## Eslatmalar

- To'lov oynasi **demo** — haqiqiy pul yechilmaydi.
- Ro'yxatdan o'tmagan foydalanuvchi ma'lumotlari `localStorage`da saqlanadi.
- Google orqali kirish va Leaderboard natijalari Supabase loyihasiga bog'langan.

## Litsenziya

[MIT](LICENSE) © 2026 Dilbek Eshturdiyev
