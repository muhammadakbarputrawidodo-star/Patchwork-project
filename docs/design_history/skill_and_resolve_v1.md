# Skill & Resolve: Baldric, Patcheson, Whisperwyn

Dec 15, 2026 · @Beoski

## Sistem skill

Setiap karakter punya **7 skill tetap**: 6 skill aktif dan 1 passive. Setiap skill punya **tipe attack** (Slash, Blunt, Projectile) dan **elemen**. Sebagian skill aktif adalah **skill support**: tetap punya tipe dan elemen, tapi fungsi utamanya melindungi atau menguatkan tim. Tidak ada lempar koin, jadi kekuatan skill selalu tetap.

| Karakter | Tier 1 | Tier 2 | Tier 3 | Passive | Elemen utama |
| --- | --- | --- | --- | --- | --- |
| Baldric | 1 Slash, 2 Blunt | 2 Slash, 1 Blunt | 1 Blunt | 1 | Tanah, Petir, Api |
| Patcheson | 1 Slash, 1 Blunt, 1 Projectile | 1 Slash, 1 Blunt, 1 Projectile | 1 Slash | 1 | Cahaya, Bayangan, Api |
| Whisperwyn | 1 Slash, 2 Projectile | 2 Slash, 1 Projectile | 1 Projectile | 1 | Es, Bayangan, Air |

### Tier skill

- **Skill 1 (dasar):** tanpa biaya Resolve. Jika mengenai target, menambah Resolve. Ada 4 pilihan per tipe.
- **Skill 2 (menengah):** biaya 15 Resolve, tapi jika mengenai target sebagian Resolve kembali. Ada 4 pilihan per tipe.
- **Skill 3 (personal):** biaya 40 Resolve, cooldown 3 turn, dan tidak bisa dipakai saat Resolve di level Shaken. Ada 1 per tipe, dan setiap Skill 3 mencerminkan kisah karakternya.

### Elemen

Elemen menentukan dua hal: pengali damage terhadap musuh, dan status yang paling sering dibawa skill tersebut.

- **Pengali elemen:** setiap musuh punya elemen sendiri, satu elemen lemah (×1,3), dan satu elemen tahan (×0,7). Pengali ini dikalikan dengan pengali tipe attack.
- **Status khas elemen:**

| Elemen | Warna border | Status yang sering dibawa |
| --- | --- | --- |
| Api | Merah | Burn, Strength |
| Air | Biru | Regen, Bleed |
| Angin | Hijau pucat | Haste, Poise |
| Tanah | Cokelat | Fracture, Shield, Protection |
| Petir | Kuning | Stun, Bind |
| Es | Putih kebiruan | Bind, Fragile |
| Cahaya | Emas | Inspired, Ward |
| Bayangan | Ungu gelap | Dread, Strung, Weakness |

### Border skill

Ikon skill dibingkai border oktagon sesuai elemennya. Tier 1 memakai bingkai tipis dengan ornamen kecil di sudut, Tier 2 bingkai ganda dengan ornamen lebih besar, dan Tier 3 bingkai penuh yang dililit ornamen elemen. Passive memakai bingkai perak netral.

### Damage dan resistensi

- **Rumus dasar:** Damage = Power × pengali tipe × (1 + Strength% − Weakness%) × (1 + Fragile% − Protection%) − armor efektif. Armor efektif adalah armor dikurangi persentase Armor Break.
- **Pengali tipe:** setiap musuh punya kelemahan dan ketahanan terhadap Slash, Blunt, dan Projectile: Lemah ×1,5, Normal ×1, Tahan ×0,5.

## Mekanik Resolve

Resolve adalah ketahanan mental karakter, ditampilkan sebagai bola biru di samping alasnya. Resolve sekaligus menjadi bahan bakar Skill 2 dan Skill 3. Tidak ada mekanik clash: setiap serangan langsung dijalankan, dan Resolve naik dari serangan yang **mengenai** target.

### Kapasitas Resolve

Kapasitas maksimal tergantung karakter, ditambah bonus dari item (aksesori, jimat, dan sejenisnya). Setiap battle dimulai dengan Resolve 50% dari kapasitas.

| Karakter | Kapasitas dasar | Alasan |
| --- | --- | --- |
| Baldric | 120 | Keras kepala, sulit goyah |
| Patcheson | 100 | Seimbang |
| Whisperwyn | 80 | Rapuh, tapi skill banyak hit-nya cepat mengisi ulang |

### Cara bertambah dan berkurang

| Kejadian | Perubahan Resolve |
| --- | --- |
| Skill 1 mengenai target | +5 |
| Skill 2 mengenai target | +8 (setelah biaya 15) |
| Skill 3 mengenai target | +12 (setelah biaya 40) |
| Memakai skill support | +5 (setelah biaya tiernya) |
| Mengalahkan musuh | +25 |
| Inspired (di awal turn) | + Potency |
| Memakai Skill 2 | −15 |
| Memakai Skill 3 | −40 |
| Terkena serangan musuh yang menghabiskan lebih dari 20% HP maksimal | −10 |
| Teman tumbang | −20 |
| Dread (di awal turn) | − Potency |
| Dread meledak (Count habis) | −10 |

Skill yang meleset tidak menambah Resolve. Skill banyak hit dan banyak target hanya dihitung sekali per skill, supaya Resolve tidak bisa dipanen terlalu cepat.

### Panic

- Jika dalam **1 turn** karakter kehilangan **50% atau lebih dari kapasitas Resolve-nya karena musuh**, ia langsung Panic.
- Yang dihitung hanya kehilangan dari musuh: serangan berat, Dread, skill musuh yang menguras Resolve, dan teman yang tumbang. Biaya Skill 2 dan Skill 3 yang dipakai sendiri tidak dihitung.
- Saat Panic, selama 1 turn karakter memakai Skill 1 acak ke target acak, bisa ke teman sendiri. Setelah itu penghitung kehilangan direset.
- Contoh: Whisperwyn (kapasitas 80) terkena dua serangan berat (−20) lalu Baldric tumbang (−20). Total −40 dalam 1 turn, jadi ia Panic.

### Level Resolve

- **Steady (80% ke atas):** damage +10%. Bola biru menyala terang.
- **Normal (30–79%):** tanpa efek.
- **Shaken (di bawah 30%):** damage −10% dan Skill 3 terkunci. Bola biru meredup dan retak.
- **Kosong (0):** Skill 2 dan Skill 3 tidak bisa dipakai, hanya Skill 1 yang tersisa untuk mengisi ulang.

### Kaitan dengan ekspresi dan karakter

- Ekspresi "serious" dipakai saat Steady, sementara ekspresi HP rendah tetap mengikuti HP.
- Saat Panic, Baldric tertawa gugup, Patcheson berhenti melucu, dan Whisperwyn matanya berputar spiral.
- Patcheson paling mudah menjaga Resolve tim lewat Inspired. Whisperwyn bisa menurunkan Resolve musuh lewat Dread sampai musuh Panic dan menyerang temannya sendiri.

## Format skill

Setiap skill serang punya Base Power, Coin Power, dan jumlah koin (aturan lengkapnya di doc Mekanik Clash & Coin). Efeknya terdiri dari efek dasar dan efek bersyarat (ditandai ×). Jumlah syarat mengikuti tier: **Tier 1 punya 1 syarat, Tier 2 punya 2 syarat, Tier 3 punya 3 syarat**, dan passive punya 1–2 syarat. Teks efek ditulis dalam bahasa Inggris, sama seperti di dalam game.

- **Baris data**: Tier · tipe · elemen · Base · Coin · jumlah koin · target. Koin Unbreakable ditulis dengan nomornya, misalnya "Unbreakable: Coin 2".
- **Kata kunci pemicu**:
  - &#91;On Use\]: saat skill dipakai, sebelum Clash.
  - &#91;Clash Win\] / \[Clash Lose\]: setelah Clash selesai.
  - &#91;On Hit\]: sekali per skill, pada koin pertama yang kena, kecuali ditulis "each coin".
  - &#91;Heads\] / \[Tails\]: untuk tiap koin yang hasilnya sesuai saat memukul.
  - &#91;Coin N\]: hanya koin ke-N.
  - &#91;On Kill\]: saat skill mengalahkan target.
- **Skill support** menargetkan **rekan**: pemain memilih rekan mana yang menerima buff (bisa termasuk diri sendiri kecuali disebut lain). Skill support tidak punya koin, tidak pernah Clash, dan menambah Resolve +5 saat dipakai.
- **Notasi status:** "Burn 2 (Count 3)" berarti Potency 2 dan Count 3. "Strength 10% (2 turn)" berarti efek bertahan 2 turn.

## Skill Baldric

Baldric adalah tembok tim. Tanah untuk bertahan dan menghancurkan pertahanan, Petir dari meteran di dadanya untuk Stun, dan Api untuk serangan nekat.

- **Volt Cleave** · Tier 1 · Slash · Petir · Base 2 · Coin +2 · 2 koin · 1 musuh
  - &#91;On Hit\] Inflict Bind 1.
  - × \[Clash Win\] If the target is faster than this unit, inflict 1 more Bind.
- **Shoulder Check** · Tier 1 · Blunt · Tanah · Base 2 · Coin +1 · 2 koin · Unbreakable: Coin 2 · 1 musuh
  - &#91;On Hit\] Inflict Fracture 2 (Count 2).
  - × \[On Use\] If this unit has Shield, Clash Power +2.
- **Rampart Stance** *(Support)* · Tier 1 · Blunt · Tanah · 1 rekan
  - Target ally gains Shield 10. This unit gains Taunt (1 turn).
  - × If the target ally is below 50% HP, they also gain Clash Power +2 this turn.
- **Crimson Crescent** · Tier 2 · Slash · Api · Base 1 · Coin +2 · 3 koin · 2 musuh (tidak Clash)
  - &#91;On Hit\] Inflict Burn 2 (Count 2) on each target.
  - × \[Heads\] Each Heads coin that hits a target with Fracture inflicts Burn Count +1.
  - × \[On Use\] If this unit has Taunt, Coin Power +1.
- **Thunder Rush** · Tier 2 · Slash · Petir · Base 2 · Coin +2 · 3 koin · 1 musuh
  - × \[Clash Win\] If the target has Bind, inflict Stun.
  - × \[On Use\] If this unit is faster than the target, Clash Power +2 and Coin 3 deals 20% more damage.
- **Shieldwall** *(Support)* · Tier 2 · Blunt · Tanah · semua rekan
  - All allies gain Shield 12. This unit gains Taunt (1 turn).
  - × Allies below 50% HP also gain Protection 15% (1 turn).
  - × If this unit's Resolve is Steady, Cracked coins of all allies deal full damage this turn.
- **Unbreakable Gate** · Tier 3 · Blunt · Tanah · Base 2 · Coin +2 · 4 koin · Unbreakable: semua · 1 musuh
  - &#91;On Hit\] Inflict Stun. All allies gain Protection 30% (2 turn).
  - × \[On Use\] If the target has Fracture 3+, consume all Fracture. Coin Power +1 for every 2 Potency consumed (max +3).
  - × \[On Use\] If an ally is below 25% HP, Clash Power +4 and this unit gains Taunt (2 turn).
  - × \[On Kill\] All allies gain Resolve +10.
- **The Hero Who Came** · Passive
  - Once per battle, when an ally drops below 25% HP, this unit intercepts the next enemy skill aimed at that ally, whatever the Speed, and Clashes with it. This unit gains Strength 20% (2 turn).
  - × If this unit has Shield when it intercepts, all of its coins are Unbreakable for that Clash.
  - × \[Clash Win\] The attacker gains Fracture 3 (Count 2).

## Skill Patcheson

Patcheson adalah pendukung tim. Cahaya untuk menguatkan rekan, Bayangan untuk ejekan yang melemahkan musuh, dan Api untuk kembang api pertunjukannya.

- **Royal Snip** · Tier 1 · Slash · Cahaya · Base 1 · Coin +3 · 2 koin · 1 musuh
  - &#91;On Hit\] Inflict Fragile 10% (1 turn).
  - × \[Heads\] If the target has any buff, remove 1 buff (once per skill).
- **Pie to the Face** · Tier 1 · Blunt · Bayangan · Base 1 · Coin +2 · 2 koin · 1 musuh
  - &#91;On Hit\] Inflict Weakness 15% (1 turn).
  - × \[Tails\] If the target has Dread, each Tails coin inflicts Dread +1.
- **Firecracker Card** · Tier 1 · Projectile · Api · Base 1 · Coin +2 · 2 koin · 1 musuh
  - &#91;On Hit\] Inflict Burn 1 (Count 2).
  - × \[Coin 2\] If this unit is faster than the target, inflict 1 more Burn.
- **Punchline** · Tier 2 · Slash · Bayangan · Base 1 · Coin +2 · 3 koin · Unbreakable: Coin 3 · 1 musuh
  - × \[On Use\] Coin Power +1 for every 2 debuffs on the target (max +2).
  - × \[Coin 3\] If the target has 4+ Dread, inflict Strung 3 (1 action).
- **Royal Decree** *(Support)* · Tier 2 · Blunt · Cahaya · 1 rekan
  - Target ally gains Inspired 8 and Strength 10% (2 turn).
  - × If the target ally is Shaken, their Heads chance +15% this turn.
  - × If the target ally is in Panic, end the Panic immediately.
- **Grand Volley** · Tier 2 · Projectile · Api · Base 2 · Coin +2 · 3 koin · musuh acak per koin (tidak Clash)
  - Each coin picks a random enemy and inflicts Burn 1.
  - × \[Heads\] Coins that hit a target with Burn 3+ deal 20% more damage.
  - × If all 3 coins land Heads, inflict Fragile 15% (1 turn) on every enemy hit.
- **Last Laugh** · Tier 3 · Slash · Cahaya · Base 1 · Coin +3 · 4 koin · 1 musuh
  - &#91;On Hit\] Remove all buffs from the target. All allies gain Inspired 10 (2 turn).
  - × \[On Use\] Coin Power +1 for each buff on the target (max +2).
  - × \[Coin 4\] If the target has 4+ Dread, the target falls into Panic for 1 turn.
  - × \[On Use\] If any ally is in Panic, end it and restore 20 Resolve to that ally.
- **Laughter Is Armor** · Passive
  - At the start of battle, all allies gain Resolve +10. This unit is immune to Dread.
  - × When an ally falls into Panic, this unit gains Haste 2 next turn.
  - × When every coin of this unit's skill lands Tails, this unit gains Resolve +8.

## Skill Whisperwyn

Whisperwyn mengatur jalannya battle. Es untuk mengunci gerak musuh, Bayangan untuk menakuti dan mengendalikan, dan Air untuk menyambung tim lewat benangnya.

- **Frost Wire** · Tier 1 · Slash · Es · Base 2 · Coin +1 · 2 koin · 1 musuh
  - &#91;On Hit\] Inflict Bind 1.
  - × \[Coin 2\] If this unit is faster than the target, inflict Bleed 1 (Count 2).
- **Whisper Dart** · Tier 1 · Projectile · Bayangan · Base 1 · Coin +1 · 2 koin · 1 musuh
  - &#91;On Hit\] Inflict Dread 3 (Count 2).
  - × \[On Use\] If the target has 4+ Dread, Coin Power +1.
- **Mending Thread** *(Support)* · Tier 1 · Projectile · Air · 1 rekan
  - Target ally gains Regen 4 (2 turn). Their Cracked coins are mended and become whole.
  - × If the target ally has Bleed or Burn, reduce its Count by 1.
- **Garrote** · Tier 2 · Slash · Es · Base 2 · Coin +1 · 3 koin · Unbreakable: Coin 1 · 1 musuh
  - &#91;On Hit\] Inflict Bind 2 and Fragile 15% (2 turn).
  - × \[Coin 3\] If the target already had Bind before this skill, inflict Bleed 2 (Count 2).
  - × \[On Use\] If this unit is faster than the target, Clash Power +2.
- **Severed Cue** · Tier 2 · Slash · Bayangan · Base 2 · Coin +1 · 3 koin · 1 musuh
  - × If this skill wins the first Clash round, every coin of the opponent breaks at once.
  - × \[On Hit\] If the target has Strung, consume it, inflict Dread equal to its Potency, and cancel the target's next action.
- **Puppeteer's Cue** *(Support)* · Tier 2 · Projectile · Air · 1 rekan
  - Target ally gains Haste 2 and acts immediately after this unit.
  - × If the target ally has Bind, remove it.
  - × If the target ally's next skill wins a Clash, this unit gains Poise 2.
- **Curtain Call** · Tier 3 · Projectile · Bayangan · Base 2 · Coin +1 · 4 koin · semua musuh (tidak Clash)
  - &#91;On Hit\] Inflict Strung 7 (70% chance, 1 action) on each target. All allies gain Haste 2 (1 turn).
  - × \[Heads\] Coins that hit a target with 4+ Dread deal 15% more damage.
  - × If this unit is faster than every enemy, Strung always succeeds.
  - × Targets whose Dread erupts during this skill are Stunned.
- **Threadseer** · Passive
  - On turn 1, this unit gains Speed +2. While this unit is alive, allies see the exact Clash win chance on every gold arrow.
  - × Whenever an enemy's Dread erupts, this unit gains Poise 1.

## Catatan keseimbangan

- **Patokan koin:** Tier 1 punya 2 koin, Tier 2 punya 3 koin, Tier 3 punya 4 koin. Rata-rata total damage dengan peluang Heads 50% sekitar 10–35% di atas Power lama, sebagai ganti risiko kalah Clash. Gaya koin: Baldric stabil dengan Unbreakable, Patcheson Base 1 dengan Coin besar, Whisperwyn Coin +1 yang stabil. Skill support tidak punya koin.
- **Kerumitan sesuai tier:** syarat Tier 1 mudah dipenuhi (Speed, satu status). Syarat Tier 2 membutuhkan persiapan dari skill lain. Syarat Tier 3 menjadi hadiah untuk combo yang disusun beberapa turn.
- **Combo antar karakter:**
  - Volt Cleave atau Frost Wire memberi Bind, lalu Thunder Rush memberi Stun.
  - Whisper Dart dan Pie to the Face menumpuk Dread sampai 4+, membuka bonus Punchline, Last Laugh, dan Curtain Call.
  - Shoulder Check menumpuk Fracture, lalu Unbreakable Gate menghabiskannya untuk bonus damage.
  - Puppeteer's Cue membuat Baldric langsung beraksi, cocok untuk Unbreakable Gate sebelum musuh bergerak.
  - Punchline atau Curtain Call memberi Strung, lalu Severed Cue menghabiskannya untuk Dread dan membatalkan aksi musuh.
  - Shieldwall saat Steady membuat koin retak Baldric (Shoulder Check, Unbreakable Gate) tetap memukul penuh, dan Mending Thread memperbaiki koin retak untuk turn berikutnya.
- **Peran trio:** Baldric melindungi (Tanah), Patcheson menguatkan (Cahaya), Whisperwyn mengendalikan (Es dan Bayangan).
- **Siklus Resolve:** serangan yang mengenai target dan skill support mengisi Resolve, sementara Skill 2 dan Skill 3 menghabiskannya.

### Pertanyaan terbuka

- [ ] Apakah skill dibuka lewat level, cerita, atau item?
- [ ] Berapa armor dan HP dasar tiap karakter dan musuh?
- [ ] Apakah satu karakter beraksi sekali per turn, atau bisa lebih saat Speed sangat tinggi?
- [ ] Apakah Skill 3 punya animasi khusus atau potongan dialog singkat?
