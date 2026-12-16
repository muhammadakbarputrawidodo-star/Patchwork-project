# Mekanik Musuh: Base Hollow

Dec 15, 2026 · @Beoski

## Aturan dasar musuh

Musuh tidak memakai Resolve untuk mengeluarkan skill. Mereka bergerak mengikuti **pola serangan** yang tetap, dan **target dipilih acak** di antara karakter pemain kecuali ada aturan lain.

### Perbedaan dengan karakter pemain

| Hal | Karakter pemain | Musuh |
| --- | --- | --- |
| Biaya skill | Skill 2 dan 3 memakan Resolve | Gratis, mengikuti pola |
| Pilihan skill | Dipilih pemain | Pola berulang + pemicu HP |
| Target | Dipilih pemain | Acak, kecuali Taunt atau aturan skill |
| Resolve | Bahan bakar skill + Panic | Hanya untuk Panic (dari Dread, Last Laugh, dan sejenisnya) |
| Jumlah skill | 7 (6 aktif + passive) | Tahap 1: 1, Tahap 2: 2, Tahap 3: 3 |

### Pola serangan

- Setiap musuh punya urutan skill yang diulang terus, misalnya **S1 → S1 → S2**.
- Tahap 3 punya **pemicu HP**: saat HP turun di bawah batas tertentu, ia langsung memakai Skill 3 di turn berikutnya, lalu pola dilanjutkan dari awal.
- Pola selalu sama, jadi pemain yang memperhatikan bisa memprediksi kapan serangan besar datang.

### Penargetan

- Di fase perencanaan, pemain melihat **ikon skill** musuh beserta **panah merah ke targetnya**, supaya pemain bisa merencanakan Clash. Passive Threadseer Whisperwyn menampilkan persentase menang Clash yang tepat.
- Target dipilih acak dengan bobot sama. **Taunt** memaksa semua target ke unit tersebut.
- Beberapa skill punya aturan target sendiri, misalnya "HP terendah" atau "Speed tertinggi". Aturan ini tertulis di deskripsi skill.
- Musuh yang sedang Panic menyerang target acak, termasuk sesama musuh.
- Skill musuh yang menarget satu karakter bisa di-Clash. Skill area (2 target, semua karakter, acak per koin) tidak bisa di-Clash, jadi harus ditahan dengan Shield atau Protection.
- Peluang Heads musuh tetap per tahap: tahap 1 45%, tahap 2 50%, tahap 3 55%. Steady dan Shaken tetap berlaku.

### Elemen musuh

Setiap Base Hollow punya elemen sendiri, satu elemen lemah (×1,3), dan satu elemen tahan (×0,7). Untuk tiga elemen ini, siklusnya: **Air mengalahkan Api, Petir mengalahkan Air, Tanah mengalahkan Angin**.

## Statistik Base Hollow

Kekuatan naik tajam tiap tahap: HP kira-kira ×2,5 dari tahap 1 ke tahap 2, lalu ×2,5 lagi ke tahap 3. Tahap 1 adalah musuh kroco yang muncul berkelompok, sedangkan tahap 3 bisa menjadi mini-boss.

| Hollow | Elemen | Tahap | Threat | HP | Speed | Lemah | Tahan |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Ember Husk | Api | 1 | Hum | 40 | 3–5 | Air, Blunt | Api |
| Cinder Wretch | Api | 2 | Murmur | 110 | 4–7 | Air, Blunt | Api, Slash |
| Pyre Colossus | Api | 3 | Aria | 320 | 2–4 | Air, Blunt | Api, Slash |
| Drowned Husk | Air | 1 | Hum | 50 | 2–4 | Petir, Slash | Api |
| Tidecaller | Air | 2 | Murmur | 130 | 3–6 | Petir, Slash | Air, Blunt |
| Abyssal Mourner | Air | 3 | Aria | 360 | 3–5 | Petir, Slash | Air, Blunt |
| Hollow Drifter | Angin | 1 | Hum | 35 | 4–7 | Tanah, Projectile | Angin |
| Gale Wraith | Angin | 2 | Murmur | 100 | 5–8 | Tanah, Projectile | Angin, Slash |
| Tempest Shroud | Angin | 3 | Aria | 300 | 4–7 | Tanah, Projectile | Angin, Slash |

Hollow Api tahan Slash tapi rapuh terhadap Blunt karena tubuhnya arang. Hollow Air lembek sehingga tahan Blunt tapi mudah ditebas. Hollow Angin cepat dan melayang, jadi paling mudah dijatuhkan dengan Projectile.

Skill musuh memakai format koin yang sama dengan karakter pemain (Tier 1 = 2 koin, Tier 2 = 3 koin, Tier 3 = 4 koin). Pengecualiannya Mask Barrage dengan 5 koin kecil. Unbreakable Coin dipakai Pyre Colossus (tubuhnya paling keras) dan koin terakhir Undertow (arus yang terus menyeret).

## Hollow Api

Hollow Api menumpuk Burn lalu menghukum target yang sudah terbakar. Sprite serangnya menerkam dengan cakar (Ember Husk), menyemburkan api (Cinder Wretch), dan menghantam tanah (Pyre Colossus).

### Ember Husk · Tahap 1

**Pola:** S1 setiap turn.

- **Ashen Claw** · Tier 1 · Slash · Api · Base 2 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Burn 1 (Count 2).
  - × \[Heads\] If the target already has Burn, inflict 1 more Burn (once per skill).

### Cinder Wretch · Tahap 2

**Pola:** S1 → S1 → S2.

- **Cinder Rake** · Tier 1 · Slash · Api · Base 2 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Burn 2 (Count 2).
  - × \[Clash Win\] If this unit is faster than the target, inflict Bleed 1 (Count 2).
- **Spit Ember** · Tier 2 · Projectile · Api · Base 1 · Coin +2 · 3 koin · 2 target acak (tidak Clash)
  - &#91;On Hit\] Inflict Burn 2 (Count 3) on each target.
  - × \[Heads\] Coins that hit a target with Burn 3+ deal 20% more damage.
  - × \[On Hit\] If the target has Bind, inflict Fragile 10% (1 turn).

### Pyre Colossus · Tahap 3

**Pola:** S1 → S2 → S1 → S3. **Pemicu:** saat HP pertama kali di bawah 50%, pakai S3 di turn berikutnya.

- **Log Swing** · Tier 1 · Blunt · Api · Base 3 · Coin +2 · 2 koin · Unbreakable: Coin 2 · 1 target acak
  - &#91;On Hit\] Inflict Fracture 2 (Count 2).
  - × \[On Use\] If the target has Shield, destroy the Shield and gain Clash Power +3.
- **Bonfire Breath** · Tier 2 · Projectile · Api · Base 1 · Coin +1 · 3 koin · semua karakter (tidak Clash)
  - &#91;On Hit\] Inflict Burn 3 (Count 2) on each target.
  - × \[On Use\] If 2+ characters are already Burning, this unit gains Strength 10% (2 turn).
  - × Characters with Burn 5+ lose 10 Resolve.
- **Funeral Pyre Slam** · Tier 3 · Blunt · Api · Base 2 · Coin +2 · 4 koin · Unbreakable: semua · 1 target acak
  - &#91;On Hit\] Inflict Fracture 3 (Count 2).
  - × \[Coin 4\] If the target had Fracture 3+ before this skill, inflict Stun.
  - × \[On Use\] Consume all Burn on the target. Coin Power +1 for every 3 Potency consumed (max +3).
  - × If this unit is below 50% HP, every coin also strikes all other characters for 50% damage.

## Hollow Air

Hollow Air menenggelamkan target: Bleed dan Bind untuk menahan, lalu menyembuhkan diri dari damage yang diberikan. Sprite serangnya meludahkan air (Drowned Husk), mencambuk dengan tentakel (Tidecaller), dan menerjang dengan ombak (Abyssal Mourner).

### Drowned Husk · Tahap 1

**Pola:** S1 setiap turn.

- **Brackish Spit** · Tier 1 · Projectile · Air · Base 1 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Bleed 1 (Count 2).
  - × \[Coin 2\] If the target is slower than this unit, inflict Bind 1 (1 turn).

### Tidecaller · Tahap 2

**Pola:** S1 → S2 → S1.

- **Tendril Lash** · Tier 1 · Slash · Air · Base 2 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Bleed 2 (Count 2).
  - × \[Heads\] If the target already has Bleed, inflict Bind 1 (1 turn, once per skill).
- **Undertow** · Tier 2 · Blunt · Air · Base 1 · Coin +1 · 3 koin · Unbreakable: Coin 3 · karakter dengan Speed terendah
  - &#91;On Hit\] Inflict Bind 2 (2 turn) and Fragile 10% (1 turn).
  - × \[On Hit\] If the target had Bind 2+ before this skill, inflict Dread 3 (Count 2).
  - × \[Heads\] Each Heads coin heals this unit for 30% of the damage it dealt.

### Abyssal Mourner · Tahap 3

**Pola:** S1 → S2 → S1 → S3. **Pemicu:** saat HP pertama kali di bawah 40%, pakai S3 di turn berikutnya.

- **Grasping Hands** · Tier 1 · Blunt · Air · Base 3 · Coin +2 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Bind 1 (1 turn) and Bleed 2 (Count 2).
  - × \[On Use\] If the target has Bind, Clash Power +2.
- **Lantern Lure** · Tier 2 · Projectile · Air · Base 1 · Coin +1 · 3 koin · 2 target acak (tidak Clash)
  - &#91;On Hit\] Inflict Strung 3 (30% chance, 1 action) on each target.
  - × If the target's Resolve is Shaken, Strung always succeeds.
  - × This unit recovers 15 HP for each target hit.
- **Mourning Tide** · Tier 3 · Blunt · Air · Base 1 · Coin +1 · 4 koin · semua karakter (tidak Clash)
  - &#91;On Hit\] Inflict Bleed 3 (Count 3) and Bind 2 (1 turn) on each target.
  - × \[Heads\] Coins that hit a target that already has Bleed deal 25% more damage.
  - × \[On Use\] If any character is in Panic, this unit gains Strength 20% (2 turn).
  - × This unit recovers 10% of its max HP for each character hit.

## Hollow Angin

Hollow Angin cepat dan menyerang berkali-kali. Mereka menumpuk Bleed dari banyak hit kecil dan menghukum karakter yang lambat. Sprite serangnya mencakar (Hollow Drifter), menebas dengan bilah daun (Gale Wraith), dan menyemburkan badai berisi topeng (Tempest Shroud).

### Hollow Drifter · Tahap 1

**Pola:** S1 setiap turn.

- **Rag Scratch** · Tier 1 · Slash · Angin · Base 2 · Coin +1 · 2 koin · 1 target acak
  - &#91;On Use\] This unit gains Haste 1 next turn.
  - × \[Heads\] If this unit is faster than the target, each Heads coin inflicts Bleed 1.

### Gale Wraith · Tahap 2

**Pola:** S1 → S2.

- **Leafblade** · Tier 1 · Slash · Angin · Base 2 · Coin +1 · 2 koin · 1 target acak
  - Each coin inflicts Bleed 1.
  - × \[Clash Win\] If this unit is faster than the target, gain Poise 2.
- **Gale Rend** · Tier 2 · Slash · Angin · Base 2 · Coin +2 · 3 koin · target acak per koin (tidak Clash)
  - Each coin inflicts Bleed 1 (Count 2).
  - × \[Heads\] Coins that hit a target with Bleed 3+ deal 20% more damage.
  - × If at least 2 coins land Heads, this unit gains Haste 2 next turn.

### Tempest Shroud · Tahap 3

**Pola:** S1 → S2 → S1 → S3. **Pemicu:** saat HP di bawah 30%, pola berubah menjadi S2 → S3 sampai mati.

- **Screaming Gust** · Tier 1 · Projectile · Angin · Base 2 · Coin +2 · 2 koin · 1 target acak
  - &#91;On Hit\] Inflict Fragile 10% (1 turn).
  - × \[Clash Win\] If the target is slower than this unit, also inflict Weakness 10% (1 turn).
- **Mask Barrage** · Tier 2 · Projectile · Angin · Base 1 · Coin +1 · 5 koin · target acak per koin (tidak Clash)
  - Each coin inflicts Dread 1 (Count 2).
  - × \[Heads\] Coins that hit a target with Dread 3+ deal 15% more damage.
  - × If all 5 coins land on the same target, that target loses 15 Resolve.
- **Eye of the Storm** · Tier 3 · Slash · Angin · Base 3 · Coin +2 · 4 koin · semua karakter (tidak Clash)
  - &#91;On Use\] Remove all Shield and Protection from every target.
  - Each coin inflicts Bleed 2 (Count 2). This unit gains Haste 3 and Poise 3.
  - × \[On Use\] If this unit is faster than every character, Coin Power +1.
  - × Characters with Haste lose it.
  - × If all 4 coins land Heads, every character loses 10 Resolve.

## Pertanyaan terbuka

- [ ] Apakah musuh juga punya passive, atau passive hanya untuk Special Hollow dan boss?
- [ ] Berapa banyak Base Hollow dalam satu battle? Usulan: 3–5 tahap 1, atau 1 tahap 3 dengan 2 pengawal tahap 1.
- [ ] Apakah elemen lain (Tanah, Petir, Es, Cahaya, Bayangan) memakai pola desain yang sama?
- [ ] Apakah pemain boleh melihat pola serangan musuh di menu bestiary setelah bertemu beberapa kali?
