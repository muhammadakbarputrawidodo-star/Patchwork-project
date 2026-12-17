# Musuh Chapter 1: Data Battle

Dec 15, 2026 @Beoski

Data lengkap untuk 10 musuh Chapter 1: statistik, kelemahan, pola serangan, dan skill dengan koin. Format skill mengikuti doc Skill & Resolve dan Mekanik Clash & Coin.

## Ringkasan

Jumlah skill mengikuti threat: Hum punya 1 skill, Murmur 2, Chorus ke atas 3. Peluang Heads musuh tetap: Hum 45%, Murmur 50%, Chorus dan Aria 55%.

| # | Musuh | Jenis | Elemen | Threat | HP | Speed | Lemah | Tahan | Skill | Battle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Quay Rat Rowdy | Hooligan | Tanah | Hum | 34 | 2–4 | Air, Slash | Tanah | 1 | 1, 4 |
| 2 | Slingshot Brat | Hooligan | Angin | Hum | 26 | 4–7 | Tanah, Blunt | Angin | 1 | 1 |
| 3 | Hook-Hand Garrick | Hooligan, mini-boss | Petir | Murmur | 120 | 3–5 | Tanah, Blunt | Petir, Slash | 2 | 4 |
| 4 | Drowned Husk | Base Hollow tahap 1 | Air | Hum | 50 | 2–4 | Petir, Slash | Api | 1 | 2 |
| 5 | Shade Husk | Base Hollow tahap 1 | Bayangan | Hum | 40 | 2–4 | Cahaya, Slash | Bayangan | 1 | 2 |
| 6 | Tidecaller | Base Hollow tahap 2, mini-boss | Air | Murmur | 130 | 3–6 | Petir, Slash | Air, Blunt | 2 | 3 |
| 7 | The Usher | Penghuni The Lining | Bayangan | Murmur | 90 | 3–6 | Cahaya, Blunt | Bayangan, Projectile | 2 | 5 |
| 8 | The Echo Crowd | Penghuni The Lining | Angin | Murmur | 45 per kelompok | 3–5 | Tanah, Slash | Angin, Blunt | 2 | 6 |
| 9 | Mirror Twins | Penghuni The Lining | Ikut aslinya | Chorus | 72 / 58 / 48 | Ikut aslinya | Blunt | — | 3 (1 + salinan) | 7 |
| 10 | Ossian Pawl | Hooligan, pembawa Silk, boss | Air | Chorus → Aria | 260 | 3–6 | Petir, Slash | Air, Blunt | 3 | Boss |

Setiap musuh punya minimal satu kelemahan yang bisa dipukul oleh elemen trio: Baldric (Tanah, Petir, Api), Patcheson (Cahaya, Bayangan, Api), dan Whisperwyn (Es, Bayangan, Air).

## Aturan kelemahan, status baru, dan objek

**Pengali damage** (sama seperti di test battle):

| Kecocokan | Pengali |
| --- | --- |
| Tipe serangan lemah | ×1,5 |
| Elemen lemah | ×1,3 |
| Tipe atau elemen tahan | ×0,7 |

Kedua pengali bisa bertumpuk. Contoh: Shoulder Check (Blunt, Tanah) ke Hook-Hand Garrick mendapat ×1,5 × 1,3 = ×1,95.

**Status baru: Seated**

- Didapat dari skill *Take a Seat* milik The Usher yang mengenai target tanpa Clash.
- Karakter Seated tidak bisa beraksi di turn berikutnya.
- Status hilang jika rekan menghancurkan objek Velvet Seat miliknya, atau setelah 2 turn.
- Tooltip: "You were offered the best seat in the house. You can't seem to stand."

**Objek battle** (bisa ditarget, tidak beraksi, tidak bisa Clash):

| Objek | Muncul di | HP | Fungsi |
| --- | --- | --- | --- |
| Velvet Seat | Battle 5 | 20 | Satu kursi untuk setiap karakter Seated. Hancurkan untuk membebaskannya |
| Memory Jar | Boss | 12 | Ossian memecahkan satu botol setiap 2 turn untuk mendapat buff. Hancurkan lebih dulu untuk mencegahnya |
| Bobbin (terseret) | Battle 3 | — | Penghitung turn. Jika battle lebih dari 6 turn, Bobbin tercebur dan tim kehilangan 10 Resolve |

## Hooligan

### Quay Rat Rowdy

HP 34 · Speed 2–4 · Tanah · Hum · Lemah: Air, Slash · Tahan: Tanah · **Pola:** S1 setiap turn.

- **Pipe Down** · Tier 1 · Blunt · Tanah · Base 2 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Fracture 1 (Count 2).
  - × \[On Use\] If another Quay Rat is alive, Clash Power +1.
- **Mekanik khusus · Scatter:** jika ia satu-satunya Quay Rat yang tersisa dan HP-nya di bawah 30%, ia kabur di awal turn berikutnya. Kabur dihitung kalah, tapi tidak memberi Resolve +10.

### Slingshot Brat

HP 26 · Speed 4–7 · Angin · Hum · Lemah: Tanah, Blunt · Tahan: Angin · **Pola:** S1 setiap turn, selalu menarget karakter dengan Speed tertinggi.

- **Nut Shot** · Tier 1 · Projectile · Angin · Base 1 · Coin +2 · 2 koin · karakter tercepat
  - &#91;On Hit\] Inflict Bind 1.
  - × \[Heads\] If this unit is faster than the target, inflict 1 more Bind (once per skill).
- **Catatan cerita:** Pip adalah Slingshot Brat di Battle 1. Ia tidak bisa mati: saat HP 0 ia jatuh tersandung dan battle berlanjut tanpanya.

### Hook-Hand Garrick (mini-boss)

HP 120 · Speed 3–5 · Petir · Murmur · Lemah: Tanah, Blunt · Tahan: Petir, Slash · **Pola:** S1 → S1 → S2.

- **Live Wire Hook** · Tier 1 · Slash · Petir · Base 3 · Coin +2 · 2 koin · Unbreakable: Coin 2 · 1 target acak
  - &#91;On Hit\] Inflict Bind 1.
  - × \[Clash Win\] Inflict Fragile 10% (1 turn).
- **Knuckle Dynamo** · Tier 2 · Blunt · Petir · Base 2 · Coin +2 · 3 koin · Unbreakable: Coin 3 · 1 target acak
  - &#91;On Use\] This unit gains Haste 1 next turn.
  - × \[Heads\] Each Heads coin inflicts Bind +1.
  - × \[Coin 3\] If the target has Bind 2+, inflict Stun.
- **Mekanik khusus · Overcharge:** saat HP pertama kali di bawah 50%, lengan kaitnya memercik. Semua koin di skill berikutnya menjadi Unbreakable. Ini mengajarkan bahwa koin retak tetap memukul.
- **Tutorial:** Battle 4 adalah tutorial Clash. Label Favored/Even/Struggling ditampilkan besar di turn 1.

## Hollow

Drowned Husk dan Tidecaller memakai data dari doc Mekanik Musuh: Base Hollow. Di bawah ini hanya tambahan khusus Chapter 1. Shade Husk adalah Hollow baru.

### Drowned Husk

HP 50 · Speed 2–4 · Air · Hum · Lemah: Petir, Slash · Tahan: Api · **Pola:** S1 setiap turn.

- **Brackish Spit** · Tier 1 · Projectile · Air · Base 1 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Bleed 1 (Count 2).
  - × \[Coin 2\] If the target is slower than this unit, inflict Bind 1 (1 turn).
- **Khusus Chapter 1:** Drowned Husk yang dulunya Missus Kettle mengucapkan "Have you seen my husband?" saat turn 1. Tidak memengaruhi angka.

### Shade Husk (Hollow baru)

HP 40 · Speed 2–4 · Bayangan · Hum · Lemah: Cahaya, Slash · Tahan: Bayangan · **Pola:** S1 setiap turn.

- **Hush Claw** · Tier 1 · Slash · Bayangan · Base 2 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Dread 2 (Count 2).
  - × \[Heads\] If the target already had Dread before this skill, inflict 1 more Dread (once per skill).
- **Evolusi** (untuk chapter berikutnya): Shade Husk → Hollow Wraith (tahap 2) → Umbral Maw (tahap 3).

### Tidecaller (mini-boss)

HP 130 · Speed 3–6 · Air · Murmur · Lemah: Petir, Slash · Tahan: Air, Blunt · **Pola:** S1 → S2 → S1.

- **Tendril Lash** · Tier 1 · Slash · Air · Base 2 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Bleed 2 (Count 2).
  - × \[Heads\] If the target already has Bleed, inflict Bind 1 (1 turn, once per skill).
- **Undertow** · Tier 2 · Blunt · Air · Base 1 · Coin +1 · 3 koin · Unbreakable: Coin 3 · karakter dengan Speed terendah
  - &#91;On Hit\] Inflict Bind 2 (2 turn) and Fragile 10% (1 turn).
  - × \[On Hit\] If the target had Bind 2+ before this skill, inflict Dread 3 (Count 2).
  - × \[Heads\] Each Heads coin heals this unit for 30% of the damage it dealt.
- **Khusus Chapter 1 · Drag the Van:** di Battle 3, Undertow selalu menarget karakter yang sedang memakai Defense jika ada. Ini memaksa pemain belajar bahwa Defense bisa di-Clash.
- **Akhir battle:** saat HP di bawah 25%, cutscene Bobbin menabraknya dan battle langsung menang.

## Penghuni The Lining

Semua battle di The Lining memakai aturan tambahan: teks Halim terbalik, dan The Voice hanya bisa memberi tutorial putus-putus.

### The Usher

HP 90 · Speed 3–6 · Bayangan · Murmur · Lemah: Cahaya, Blunt · Tahan: Bayangan, Projectile · **Pola:** S1 → S2. Battle dimulai dengan 0 Velvet Seat.

- **Ticket Punch** · Tier 1 · Slash · Bayangan · Base 2 · Coin +2 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Weakness 10% (1 turn).
  - × \[Heads\] If the target has no Shield, inflict Dread 1 (Count 2).
- **Take a Seat** · Tier 2 · Blunt · Bayangan · Base 2 · Coin +1 · 3 koin · 1 target acak
  - &#91;On Use\] A Velvet Seat (HP 20) appears behind the target.
  - × If this skill was not Clashed, the target becomes **Seated**.
  - × \[On Use\] If any character is already Seated, Clash Power +2.
- **Kelemahan cerita:** porselen. Serangan Blunt yang menang Clash memunculkan retakan di wajahnya (ganti ke ekspresi Cracked).

### The Echo Crowd

HP 45 per kelompok · Speed 3–5 · Angin · Murmur · Lemah: Tanah, Slash · Tahan: Angin, Blunt · **Pola:** S1 → S1 → S2. Mulai dengan 3 kelompok.

- **Mimic** · Tier 1 · tipe dan elemen sama dengan skill terakhir yang dipakai tim · 1 target acak
  - Copies the Base, Coin Power, and coins of the last skill your team used, with Base −2 (minimum 1). No effects are copied.
  - × \[On Use\] If nothing has been used yet, it uses Base 2 · Coin +1 · 2 koin (Blunt, Angin).
- **Stampede** · Tier 2 · Blunt · Angin · Base 1 · Coin +1 · 3 koin · 2 target acak (tidak Clash)
  - &#91;On Hit\] Inflict Bind 1.
  - × \[On Use\] If 3 or more groups are alive, Coin Power +1.
  - × If the team moved fast before the battle (lari di eksplorasi), this skill is used on turn 1.
- **Mekanik khusus · Swelling Crowd:** setiap 3 turn, satu kelompok baru bergabung (maksimal 4). Battle cepat lebih menguntungkan.

### Mirror Twins

Chorus · Lemah: Blunt (kaca) · **Batas waktu:** jika satu Mirror bertahan sampai turn 8, battle gagal.

| Mirror | HP | Speed | Elemen | Skill sendiri |
| --- | --- | --- | --- | --- |
| Mirror Baldric | 72 | 2–5 | Tanah | Glass Cleave |
| Mirror Patcheson | 58 | 3–6 | Bayangan | Joke's on You |
| Mirror Whisperwyn | 48 | 4–8 | Es | Silver Wire |

- **Reflection** (semua Mirror): mulai turn 2, Mirror memakai skill yang dipakai karakter aslinya pada turn sebelumnya, dengan koin dan efek yang sama. Clash antara karakter dan cerminnya sendiri memberi Clash Power +2 untuk karakter asli.
- **Glass Cleave** · Tier 1 · Slash · Tanah · Base 2 · Coin +2 · 2 koin
  - &#91;On Hit\] Inflict Fracture 1 (Count 2).
  - × \[On Use\] If the target is the real Baldric, Clash Power −1.
- **Joke's on You** · Tier 1 · Blunt · Bayangan · Base 1 · Coin +3 · 2 koin
  - &#91;On Hit\] Inflict Weakness 10% (1 turn).
  - × \[Tails\] Each Tails coin makes the target lose 3 Resolve.
- **Silver Wire** · Tier 1 · Slash · Es · Base 2 · Coin +1 · 2 koin
  - &#91;On Hit\] Inflict Bind 1.
  - × \[Coin 2\] If this unit is faster than the target, inflict Bleed 1 (Count 2).
- **Shatter:** saat HP 0, Mirror pecah dan memberi Fragile 10% (1 turn) ke karakter aslinya. Hancurkan cermin yang sesuai dengan karakter yang paling sehat.

## Boss: The Keepsake Broker (Ossian Pawl)

HP 260 · Speed 3–6 · Air · Chorus, naik ke Aria di fase 2 · Lemah: Petir, Slash · Tahan: Air, Blunt · Battle dimulai dengan 4 Memory Jar (HP 12) di panggung.

**Pola:**

- Fase 1: S1 → S1 → S2.
- Fase 2: S2 → S1 → S3, diulang.

### Skill

- **Appraisal** · Tier 1 · Projectile · Air · Base 2 · Coin +2 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Bleed 1 (Count 2).
  - × \[Heads\] Steal 1 buff from the target and give it to this unit (once per skill).
- **Bought and Sold** · Tier 2 · Projectile · Air · Base 2 · Coin +2 · 3 koin · 1 target acak
  - &#91;On Hit\] The target loses 5 Resolve.
  - × \[On Use\] If the target's Resolve is 0 or lower, Coin Power +1.
  - × \[Clash Win\] This unit gains Strength 10% (1 turn).
- **Encore of Strangers** · Tier 3 · Projectile · Air · Base 2 · Coin +2 · 4 koin · Unbreakable: semua · semua karakter (tidak Clash) · hanya fase 2
  - &#91;On Hit\] Inflict Dread 2 (Count 2) on each target.
  - × \[On Use\] Shatter every remaining Memory Jar. Coin Power +1 for each jar shattered.
  - × \[Heads\] Coins that hit a Shaken character deal 20% more damage.
  - × If any character is in Panic, this unit recovers 20 HP.

### Mekanik fase

- **Fase 1 · Collection:** setiap 2 turn, Ossian memecahkan satu Memory Jar dan mendapat buff acak: Strength 10%, Haste 2, atau Protection 15% (masing-masing 2 turn). Menghancurkan jar lebih dulu mencegah buff dan memberi Resolve +5 kepada pelakunya.
- **Transisi (HP 50%):** cutscene Silk menyala dan threat naik menjadi Aria. Ossian mendapat Speed +2 permanen, dan semua koin Bought and Sold menjadi Unbreakable. **Skill 3** setiap karakter dibuka lewat cutscene dan langsung muncul di dashboard untuk turn itu.
- **Fase 2 · Overstock:** tawanya makin cepat. Setiap kali Ossian kalah Clash, ia kehilangan 5 HP tambahan karena Silk merobek String-nya.
- **Akhir battle:** saat HP 0, Whisperwyn mencabut Silk lewat cutscene. Silk masuk ke brankas Bobbin, dan penunjuk brankas berubah dari "0 / ?" menjadi "1 / ?".

### Strategi yang diharapkan

1. Fase 1: hancurkan Memory Jar dengan skill area (Crimson Crescent, Grand Volley, Curtain Call) sambil menjaga Resolve di atas 0.
2. Pakai elemen Petir dan tipe Slash (Volt Cleave, Thunder Rush) untuk damage terbesar. Hindari Blunt dan Air.
3. Siapkan Defense sebelum turn Encore of Strangers, karena skill itu tidak bisa di-Clash.
