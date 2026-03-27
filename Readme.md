```
███████╗ █████╗ ██╗  ██╗██╗   ██╗    ███╗   ███╗██╗  ██╗      ██╗██╗   ██╗
██╔════╝██╔══██╗██║ ██╔╝██║   ██║    ████╗ ████║██║ ██╔╝      ██║██║   ██║
███████╗███████║█████╔╝ ██║   ██║    ██╔████╔██║█████╔╝ █████╗██║██║   ██║
╚════██║██╔══██║██╔═██╗ ██║   ██║    ██║╚██╔╝██║██╔═██╗ ╚════╝██║╚██╗ ██╔╝
███████║██║  ██║██║  ██╗╚██████╔╝    ██║ ╚═╝ ██║██║  ██╗      ██║ ╚████╔╝ 
╚══════╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝     ╚═╝     ╚═╝╚═╝  ╚═╝      ╚═╝  ╚═══╝  
```

<div align="center">

**[ RETRO CRT SMARTWATCH — WEB EDITION ]**

![Version](https://img.shields.io/badge/VERSION-MK--IV-00ff88?style=for-the-badge&labelColor=000000)
![Features](https://img.shields.io/badge/FEATURES-42_PAGES-00ff88?style=for-the-badge&labelColor=000000)
![Lines](https://img.shields.io/badge/CODE-7500+_LINES-00ff88?style=for-the-badge&labelColor=000000)
![Deploy](https://img.shields.io/badge/DEPLOY-VERCEL-00ff88?style=for-the-badge&labelColor=000000)

</div>

---

## ◈ ABOUT

> **Saku MK-IV** คือ smartwatch แนว Retro CRT ที่รันบนเว็บ  
> 42 ฟีเจอร์ในหน้าจอเดียว ทั้ง utility, health, fun และ secret modes  
> ไม่มี framework · ไม่มี dependency · vanilla JS ล้วนๆ

---

## ◈ ALL 42 FEATURES

```
TIME & PRODUCTIVITY
01  Clock          — Digital + Analog · World Clock
02  Stopwatch      — Lap timer
03  Timer          — Countdown timer
04  Alarm          — Multiple alarms
05  World Clock    — Multi-timezone
06  Weather        — OpenWeatherMap API
07  Compass        — DeviceOrientation API
08  Safety/SOS     — Emergency contacts
09  Settings       — CRT profiles & config
10  Music*         — YouTube embed + visualizer
11  Terminal       — 20+ commands

NOTES & TRACKING
12  Quick Note     — จดโน้ตด่วน · localStorage
13  Water          — นับแก้วน้ำ 8 แก้ว/วัน
14  Focus          — Session timer + log
15  Location       — GPS bookmark → Google Maps
16  To-Do          — Checklist + done tracking
17  Habit          — Streak counter ประจำวัน
18  Expense        — บันทึกรายจ่าย + category
19  Countdown      — นับถอยหลังไปวันสำคัญ

HEALTH & WELLNESS
20  Sleep          — Sleep alarm + countdown
21  IF Timer       — Intermittent Fasting 16:8–23:1
22  Heart Rate     — Zone 1-5 จากอายุ
23  BMI            — Body Mass Index + advice
24  Sunrise/Sunset — คำนวณจาก GPS จริง

TOOLS & UTILITY  
25  Currency       — Exchange rate live (exchangerate-api)
26  Battery        — Battery + Network + Display info
27  Barometer      — Pressure/Altitude (GPS + Open-Meteo)
28  QR Code        — Generate from text/URL
29  Birthday       — Reminder + วันเกิดครั้งต่อไป
30  Unit Converter — Length/Weight/Temp/Area/Speed
31  Flashlight     — Torch + SOS Morse code
32  Noise Level    — dB meter จากไมค์
33  Tally Counter  — หลาย counters + บันทึก
34  Age Calculator — ปี/เดือน/วัน + next birthday
35  Password Gen   — Secure random + strength meter
36  Stock Watch    — Yahoo Finance live prices

FUN & EXPERIENCE
37  Dice & Card    — d4–d20 + 52-card deck
38  Moon Phase     — วาด moon + next full/new
39  Magic 8 Ball   — ถามดวง ภาษาไทย/อังกฤษ
40  Name Picker    — สุ่มชื่อ + spin animation
41  Metronome      — BPM 40–240 + time signature
42  Tip Calculator — คำนวณทิป + หารต่อคน

*เฉพาะ special modes
```

---

## ◈ SECRET MODES *(password: Potter_051152)*

```
saku-marshall      →  SAKUMAR · Marshall Emberton III
                       Gold theme · Music player
saku-cyberpunk     →  CYBERPUNK MODE · Neon matrix
saku-cyberpunk-expert  →  EXPERT · Tri-panel
                           Sysmon · Search · Browser · Camera
```

> สลับ mode ได้เลยโดยไม่ต้อง exit ก่อน  
> `saku-originon` — กลับโหมดปกติ

---

## ◈ CRT ENGINE v2

```
6 Profiles  →  Green Mono · Amber · IBM DOS · Apple ][ · Vintage · Origin
Effects     →  Phosphor · Bloom · Film Grain · Curvature · Chroma · Scanlines
Glass Mode  →  Glassmorphism ตามสี theme ปัจจุบัน
```

---

## ◈ TERMINAL COMMANDS

```bash
saku-help          # แสดงคำสั่งทั้งหมด (searchable)
saku-color #ff6bcd # เปลี่ยนสี theme
saku-profile amber # เปลี่ยน CRT profile
saku-[feature]     # เปิดฟีเจอร์ใดก็ได้โดยตรง
```

---

## ◈ TECH STACK

| Layer | Tech |
|-------|------|
| UI | Vanilla HTML · CSS · JavaScript |
| Effects | Canvas API · SVG filters · CSS animations |
| Sensors | DeviceOrientation · Geolocation · Battery · Microphone · Camera |
| Data | OpenWeatherMap · Open-Meteo · Yahoo Finance · exchangerate-api · QR Server |
| Performance | GPU compositing · RAF throttle · Passive listeners · Event delegation |
| Deploy | GitHub Actions → Vercel |

---

## ◈ PERFORMANCE

```
perf.js โหลดก่อน app.js เสมอ
├── GPU layer hints — willChange + translateZ
├── Smooth compass easing (spring-damper)
├── High-res timer (drift correction)
├── Passive touch listeners
├── Smart canvas resize (ResizeObserver)
├── Visibility API — pause animations when tab hidden
├── Font preload — Share Tech Mono · Orbitron
└── Mode transition CSS — .32s cubic-bezier
```

---

<div align="center">

```
// SAKU MK-IV · HANDCRAFTED · NO FRAMEWORKS
// 42 FEATURES · 7,500+ LINES OF VANILLA JS
```

</div>