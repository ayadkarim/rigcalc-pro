<div align="center">

# 🛢️ RigCalc Pro

### حاسبة حفر ويب واحدة — Ton-Mile · Hydraulics · Kill Sheet
### One-file drilling calculator — Arabic / English, RTL / LTR, works offline

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-single%20file-E34F26?logo=html5&logoColor=white)](index.html)
[![Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](#)
[![Tests](https://img.shields.io/badge/tests-44%20passing-brightgreen.svg)](test.js)
[![Languages](https://img.shields.io/badge/languages-AR%20%7C%20EN-blue.svg)](#)
[![Offline](https://img.shields.io/badge/works-offline-38d6e8.svg)](#)

**افتح `index.html` في أي متصفح — دون خادم، دون تثبيت، دون اتصال.**
**Open `index.html` in any browser — no server, no install, no connection.**

</div>

---

## 🇮🇶 بالعربية

### ما هذا؟

ثلاث حاسبات حفر أساسية في ملف HTML واحد أنيق ومتجاوب، بواجهة عربية/إنجليزية كاملة مع تبديل اتجاه RTL/LTR بضغطة واحدة. كل نتيجة تُعرض مع معادلتها — لا صناديق سوداء — وكل مدخل يخضع لتحقق من المجال والعلاقات بين الحقول قبل الحساب، مع رسائل خطأ واضحة باللغتين.

| الأداة | ماذا تحسب |
|---|---|
| **Ton-Mile** | معامل الطفو، وزن الأنبوب الطافي، الوزن الزائد للكولار، رحلة كاملة عند عمقين، وحفر/كورنغ/رحلة قصيرة (3×/2×/1× الفرق) لتتبّع خدمة حبل الحفر |
| **Hydraulics** | سرعة الحلقة وداخل الأنبوب، سعة الحلقة، الضغط الهيدروستاتيكي، ECD، مساحة الفوهات TFA، سرعة النفث، فقد ضغط البت، HHP، HSI، قوة صدم النفث |
| **Kill Sheet** | ضغط التكوين، KMW (دقيق ومقرّب للأعلى)، ICP/FCP، MAASP ابتدائي ونهائي، ضربات إلى البت وقاع-إلى-سطح والكلي، وجدول خفض ضغط من 10 خطوات |

### الميزات

- 🌐 عربي/إنجليزي مع RTL/LTR حقيقي، ويُحفظ اختيار اللغة محلياً
- 📱 تصميم متجاوب داكن بلمسات كهرمانية/سماوية، يعمل على الهاتف والمكتب
- 🧮 أمثلة افتراضية موثقة جاهزة عند الفتح، وزر إعادة للمثال في كل أداة
- ✅ تحقق مدخلات: مجالات رقمية، علاقات بين الحقول (مثل قطر الحفرة > قطر الأنبوب)، وتنبيه عند SICP < SIDPP
- 📋 نسخ ملخص النتائج، و🖨️ طباعة/PDF بتنسيق نظيف
- 🔌 صفر اعتماديات خارجية — لا CDN ولا خطوط ولا صور خارجية
- 🧪 اختبارات `test.js` تستخرج نفس كود الحساب من الصفحة وتتحقق منه بأمثلة معروفة

### التشغيل والاختبار

```bash
# الاستخدام: افتح الملف مباشرة
open index.html        # أو انقر نقراً مزدوجاً

# الاختبارات (Node.js)
node test.js           # 44 passed, 0 failed
```

---

## 🇬🇧 English

### What is this?

Three core drilling calculators in one polished, responsive HTML file, with a full Arabic/English interface and one-click RTL/LTR switching. Every result is shown with its formula — no black boxes — and every input is range- and cross-field-validated before it is used, with clear bilingual error messages.

| Tool | What it calculates |
|---|---|
| **Ton-Mile** | Buoyancy factor, buoyed pipe weight, excess collar weight, round-trip ton-miles at two depths, and drilling/coring/short-trip service (3×/2×/1× the difference) for drilling-line tracking |
| **Hydraulics** | Annular and in-pipe velocity, annular capacity, hydrostatic pressure, ECD, total flow area, jet velocity, bit pressure drop, HHP, HSI, jet impact force |
| **Kill Sheet** | Formation pressure, KMW (exact and rounded up), ICP/FCP, initial and final MAASP, strokes to bit / bottoms-up / total, and a 10-step pressure step-down schedule |

### Features

- 🌐 Arabic/English with true RTL/LTR; language choice persists locally
- 📱 Responsive dark design with amber/cyan accents, phone to desktop
- 🧮 Documented worked examples loaded by default, one-click reset per tool
- ✅ Input validation: numeric ranges, cross-field rules (e.g. hole Ø > pipe OD), and a caution when SICP < SIDPP
- 📋 Copy-results summary and 🖨️ clean print/PDF layout
- 🔌 Zero external dependencies — no CDN, fonts, or remote images
- 🧪 `test.js` extracts the page's own calculation core and verifies it against known examples

---

## 📐 المعادلات | Formulas

Field units throughout: ft, lb, ppg, gpm, in, psi, bbl.

| # | Quantity | Formula | Notes |
|---|---|---|---|
| 1 | Buoyancy factor | `BF = (65.5 − MW) / 65.5` | 65.5 ppg ≈ steel |
| 2 | Buoyed pipe weight | `Wp = DP_air × BF` | lb/ft |
| 3 | Excess collar weight | `Wc = L_dc × BF × (DC_air − DP_air)` | lb; include HWDP/BHA |
| 4 | Round-trip ton-miles | `RTTM = [Wp·D·(Ls+D) + 2D·(2Wb+Wc)] / (5280×2000)` | API RP 9B form |
| 5 | Drilling / coring / short trip | `3×ΔRTTM` / `2×ΔRTTM` / `1×ΔRTTM` | Δ between depths |
| 6 | Annular velocity | `AV = 24.51·Q / (Dh² − Dp²)` | ft/min |
| 7 | Annular capacity | `(Dh² − Dp²) / 1029.4` | bbl/ft |
| 8 | Total flow area | `TFA = N · π/4 · (n/32)²` | in², n in 32nds |
| 9 | Jet velocity | `Vn = 0.3208·Q / TFA` | ft/s |
| 10 | Bit pressure drop | `ΔPbit = MW·Q² / (10858 · TFA²)` | psi; Cd = 0.95 embedded |
| 11 | Bit hydraulics | `HHP = ΔPbit·Q / 1714` · `HSI = HHP / (π/4·Dbit²)` | hp · hp/in² |
| 12 | Jet impact force | `F = 0.01823 · Cd · Q · √(MW·ΔPbit)` | lbf |
| 13 | Hydrostatic / ECD | `P = 0.052·MW·TVD` · `ECD = MW + ΔPann/(0.052·TVD)` | psi · ppg |
| 14 | Formation pressure | `Pf = SIDPP + 0.052·OMW·TVD` | psi |
| 15 | Kill mud weight | `KMW = OMW + SIDPP/(0.052·TVD)` | + margin, rounded **up** to 0.1 ppg |
| 16 | Circulating pressures | `ICP = SCR + SIDPP` · `FCP = SCR × KMW/OMW` | FCP uses pumped KMW |
| 17 | MAASP | `(EMW_LOT − MW) × 0.052 × TVD_shoe` | initial & final |
| 18 | Strokes / step-down | `Volume / pump output` · `(ICP−FCP)/stk_bit × 100` | psi per 100 stk |

> Annular pressure loss `ΔPann` is an input (from a rheology model or measurement) — the tool does not derive it from PV/YP, so no model assumptions are hidden. Only annular loss enters ECD. The step-down schedule is linear (vertical well); deviated wells need a TVD-following schedule.

## 🔢 أمثلة محسوبة | Worked examples (defaults in the page)

**Ton-Mile** — 9.6 ppg, 13.3 lb/ft DP, 60 ft stands, 15,000 lb block, 300 ft × 83 lb/ft collars, 4,000 → 4,600 ft:
`BF = 0.8534` · `Wp = 11.35 lb/ft` · `Wc = 17,845 lb` · `RTTM@4,000 = 53.70` · `RTTM@4,600 = 64.72` · **Drilling = 33.07 ton-mi** · Coring = 22.04 · Short trip = 11.02
*(Classic references round RTTM to 53.7/64.6 before subtracting, giving 32.7; RigCalc keeps full precision.)*

**Hydraulics** — 500 gpm, 8.5″ hole, 5″ DP (ID 4.276″), 12 ppg, 9,000 ft TVD, ΔPann 220 psi, 3 × 16/32″ nozzles:
`AV = 259.4 ft/min` · `ECD = 12.47 ppg` · `TFA = 0.5890 in²` · `Vn = 272.3 ft/s` · `ΔPbit = 796 psi` · `HHP = 232.3 hp` · `HSI = 4.09 hp/in²` · Hydrostatic = 5,616 psi

**Kill Sheet** — 10,000 ft TVD, 10 ppg, SIDPP 520 psi, SICP 800 psi, SCR 600 psi, shoe 5,000 ft, LOT EMW 14 ppg:
`Pf = 5,720 psi` · **KMW = 11.0 ppg** · `ICP = 1,120 psi` · `FCP = 660 psi` · `MAASP = 1,040 → 780 psi` · Strokes to bit = 1,500 · Bottoms-up = 3,750 · Step-down = 30.7 psi/100 stk

## 🧪 الاختبارات | Tests

`node test.js` extracts the pure calculation core from `index.html` (between `CALC-START`/`CALC-END` markers) — so tests run the exact code shipped in the page — and asserts 44 checks: the three worked examples above, a KMW round-up case (11.5 ppg + SIDPP 350 → exact 12.173 → pumped 12.2, ICP 1,150, FCP 848.7), schedule endpoints, and six validation rejections.

```
44 passed, 0 failed, 44 total
```

## 📁 البنية | Structure

```
rigcalc-pro/
├── index.html   # the whole app: UI + documented calculation core
├── test.js      # Node tests against known examples (no dependencies)
├── README.md
└── LICENSE      # MIT
```

## ⚠ تنبيه سلامة | Safety

**أداة تعليمية وتخطيطية فقط — ليست مرجعاً تشغيلياً.** قرارات التحكم بالبئر والحفر تُتخذ وفق إجراءات شركتك المعتمدة وورقة القتل الرسمية في الموقع وتحت إشراف مسؤول مؤهل. تحقق دائماً من الوحدات والمدخلات قبل أي استخدام ميداني.

**Training and planning aid only — not an operational authority.** Well-control and drilling decisions follow your company's approved procedures, the rig's official kill sheet, and a qualified supervisor. Always verify units and inputs before any field use.

## 📄 الترخيص | License

[MIT](LICENSE) — free to use, copy, modify, and distribute with attribution.
