# BOBBER BAY — 3D Cartoon Fishing Game

**BOBBER BAY** adalah game memancing kasual 3D bergaya kartun ceria yang dapat dimainkan di desktop maupun perangkat mobile.

---

## 🌟 Fitur Utama

- **Tech Stack**: Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`), Vite + `vite-plugin-pwa`.
- **Gaya Visual Dockside Cartoon**: Panel kayu bermotif dengan ikatan tali di sudut, font bulat tebal, warna cerah matahari dan laut.
- **Lobby Akuarium Hidup 3D**: Ikan-ikan hasil tangkapan berenang secara real-time di background lobby dengan efek visual per tier (shimmer, gelembung, glow, aura keemasan, partikel ungu, pelangi).
- **Sistem Ekonomi & Lelang Anti-Inflasi**:
  - Pasar Lelang Player vs AI Bot.
  - Batas harga maksimum 4x Base Value.
  - Biaya pasang lelang 2% dimuka & komisi penjualan 5%.
  - Slot TERJUAL bertahan 1 menit sebelum re-generate listing baru.
  - Penyimpanan persisten IndexedDB dengan checksum anti-tamper.
- **6 Kategori Peralatan & Potion**:
  - Joran (Rod), Reel, Senar (Line), Kail (Hook), Umpan (Bait), Pelampung (Bobber).
  - Potion Lucky (menaikkan chance tier tinggi) & Potion Strength (menaikkan daya tarik) dengan durasi 1m, 3m, 5m, 10m.
- **32 Spesies Ikan & 8 Tier**:
  - Tiers: COMMON, UNCOMMON, BEST, RARE, EPIC, LEGEND, MYTHOS, SECRET.
  - 4 Peta Tematik: Teluk Karang, Jurang Air Terjun, Kapal Pesiar Mutiara, Perairan Kabut.
  - SFX tangkapan eskalatif per tier.
- **Mekanik Memancing FPP 3D**:
  - Tangan & joran FPP beranimasi lengkap.
  - Charge Cast x1–x5 dengan Zona Sempurna (+10% bonus chance).
  - Indikator gigitan dengan bonus sensitivitas pelampung.
  - Minigame Tap Battle Reel-in dengan pengukur tali tergulung dan pertahanan ikan.
  - Sistem Combo beruntun.
- **Dunia Hidup & Ambient Events**:
  - Suara angin presisi setiap 110 detik.
  - Burung terbang / bertengger (NERF -20% bite rate, bisa di-tap untuk diusir).
  - Kapal jarak jauh melintas dengan suara klakson (+15% Strength Buff selama 60s).
- **Akuarium & Konfirmasi Jual 5 Detik**:
  - Filter koleksi per tier.
  - Dialog konfirmasi jual ikan dengan countdown 5 detik pada tombol Yakin.
- **Buku Indeks Spesies**:
  - Ikan belum ditangkap tampil 100% siluet hitam + nama "???".
- **Kontrol Mobile & Gesture Bypass**:
  - Layout tanpa joystick gerak.
  - Bypass long-press copy menu (`-webkit-touch-callout: none`, `touch-action: none`).
  - Bypass double-tap zoom delay (`touch-action: manipulation`).
  - Viewport fixed `maximum-scale=1, user-scalable=no`.
- **Pengaturan Grafik 8 Tier**:
  - Low, Smooth, Better Smooth (Default), Better, HD Quality, High, HDR Quality, Ultra HD.
- **Mode Foto**:
  - Menyembunyikan HUD dan menyimpan screenshot langsung ke galeri/unduhan perangkat.

---

## 🛠️ Pengembangan & Build

```bash
# Install dependensi
npm install

# Jalankan server pengembangan lokal
npm run dev

# Build produksi
npm run build
```

---

## 📄 Lisensi
Dipersembahkan untuk **BOBBER BAY**. All Rights Reserved.
