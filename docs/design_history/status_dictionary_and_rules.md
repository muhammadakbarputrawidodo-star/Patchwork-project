# Kamus Status & Aturan Balancing

Dec 16, 2026 · @Beoski

Rujukan tunggal untuk semua status effect di Patchwork Company dan batas angka yang harus dipatuhi setiap identity baru.

## Kamus status effect

Potency = kekuatan status, Count = berapa lama atau berapa kali status bertahan. Strength/Weakness mengatur damage yang diberikan, Protection/Fragile mengatur damage yang diterima.

| Status | Kategori | Efek | Habis kapan |
| --- | --- | --- | --- |
| Burn | Debuff · damage | Awal giliran: menerima damage sebesar Potency. | Count −1 tiap giliran |
| Bleed | Debuff · damage | Setiap kali unit bertindak: menerima damage sebesar Potency. | Count −1 tiap terpicu |
| Fracture | Debuff · damage | Saat terkena koin: damage tambahan sebesar Potency. Status utama tim Keepsake. | Count −1 tiap terpicu |
| Dread | Debuff · mental | Awal giliran: kehilangan Resolve sebesar Potency. Saat Count habis meledak: damage Bayangan Potency × 2 dan Resolve −10. | Count −1 tiap terkena koin |
| Strung | Debuff · kontrol | Peluang Potency × 10% aksi berikutnya dialihkan ke teman sendiri. | Count −1 tiap terpicu |
| Fragile | Debuff · stat | Menerima Potency% damage lebih besar. | Count giliran |
| Weakness | Debuff · stat | Memberi Potency% damage lebih kecil. | Count giliran |
| Bind | Debuff · stat | Speed −Potency saat roll Speed. | Count giliran |
| Stun | Debuff · kontrol keras | Tidak bisa bertindak giliran ini, lalu kebal Stun 1 giliran. | 1 giliran |
| Seated | Debuff · kontrol keras | Tidak bisa bertindak giliran berikutnya, lalu kebal Seated 1 giliran. | 1 giliran |
| Electroplate | Debuff · tim Keepsake | Skill ally pertama yang mengenai unit ini memberi penggunanya Charge +1. | Count −1 tiap terpicu |
| Haste | Buff · stat | Speed +Potency saat roll Speed. | Count giliran |
| Strength | Buff · stat | Memberi Potency% damage lebih besar. | Count giliran |
| Protection | Buff · stat | Menerima Potency% damage lebih kecil. | Count giliran |
| Shield | Buff · bertahan | Menyerap damage sebesar Potency sebelum HP. | Count giliran |
| Regen | Buff · pulih | Awal giliran: pulih HP sebesar Potency. | Count giliran |
| Inspired | Buff · mental | Awal giliran: pulih Resolve sebesar Potency dan mengabaikan Dread. | Count giliran |
| Poise | Buff · kritikal | Tiap koin punya peluang kritikal Potency × 5%; kritikal = damage +50%. | Count −1 tiap kritikal |
| Taunt | Buff · kontrol | Musuh wajib menargetkan unit ini. | Count giliran |
| Ward | Buff · bertahan | Memblokir debuff berikutnya. | Count = jumlah debuff diblokir |
| Pledge | Buff · khusus tim Keepsake | Hanya bisa dipasang ke identity Keepsake. Menghabiskan 3+ Charge/Unique Charge dalam satu skill: Coin Power +1. | Count giliran |
| Charge | Sumber daya umum | Menumpuk maks 10, tidak berkurang sendiri, dipakai skill ("Spend X Charge"). Unit dengan Unique Charge mengubah Charge yang diterimanya menjadi Unique Charge. | Saat dipakai skill |
| Keepsake (Unique Charge) | Sumber daya · Keepsake Broker | Maks 3, dihitung sebagai Charge. Awal giliran: ally dengan HP terendah pulih 3 HP per Keepsake. | Saat dipakai skill |
| Spotlight (Unique Charge) | Sumber daya · Keepsake Usher | Maks 5, dihitung sebagai Charge. Dihabiskan oleh Best Seat in the House. | Saat dipakai skill |

Mekanik boss tidak termasuk status umum dan hanya berlaku untuk musuhnya: Charge milik Garrick (maks 3, versi lama), Tendril (Tidecaller), Jar (Ossian), Encore (Ossian), dan Soaked (Drowned). Charge Garrick sebaiknya nanti disamakan dengan Charge umum supaya tidak ada dua aturan dengan nama yang sama.

## Mekanik dasar

| Mekanik | Aturan di game sekarang |
| --- | --- |
| Clash Power | Base Power + bonus Clash Power + (Coin Power × jumlah Heads). Skill dengan Clash Power lebih tinggi membuang 1 koin lawan; seri 3 kali membuat kedua pihak kehilangan 1 koin. |
| Offense Level vs Defense Level | Offense Level = level unit + tier skill. Defense Level = level unit + modifier identity. Tidak ada status yang mengubahnya; pakai Strength, Weakness, Protection, dan Fragile. Setiap selisih 3 level memberi Clash Power +1 ke pihak yang lebih tinggi. Damage dikali 1 + selisih ÷ ( |
| Resolve | Rentang −45 sampai +45. Peluang Heads ally = 50% + Resolve. Resolve +25 atau lebih = Steady, −25 atau kurang = Shaken. |
| Panic | Resolve mencapai −45 di awal giliran: tidak bisa bertindak giliran itu, lalu Resolve kembali ke 0. Beberapa skill bisa memaksa Panic langsung. |
| Unbreakable | Koin Unbreakable tidak bisa dibuang lawan saat kalah Clash; koin itu tetap menyerang dengan damage setengah. |
| Atk Weight | Jumlah target yang dikenai satu skill (target utama + musuh terdekat). |
| Speed | Setiap slot me-roll Speed di rentang identity. Unit lebih cepat bisa memilih target dan merebut Clash. |

## Aturan balancing

Satu **komponen** = satu skill (Skill 1, 2, 3), Defense, atau pasif. Setiap identity punya 5 komponen. Aturan A–G sudah Anda tetapkan; aturan 1–12 adalah usulan yang terinspirasi Limbus Company.

### Aturan yang sudah ditetapkan

| No | Aturan | Batas |
| --- | --- | --- |
| A | Pemberi Strength dan Protection (ke tim sendiri) | Maks 2 komponen per identity (Strength dan Protection dihitung bersama) |
| B | Pemberi Fragile dan Weakness ke musuh | Maks 2 komponen per identity (Fragile dan Weakness dihitung bersama) |
| C | Kenaikan damage dari kondisional ("jika target punya X, damage +Y%") | Maks +20% per skill |
| D | Jumlah efek pasif | ★2: 1 efek, ★3: 2 efek |
| E | Elemen Skill 1, 2, 3 | Ketiganya berbeda |
| F | Unique Charge | Charge yang diterima unit pemilik Unique Charge langsung dikonversi 1:1 |
| G | Unbreakable coin hanya boleh ada di Skill 2 dan Skill 3. Skill 1 dan Defense tidak boleh punya. | Skill 2: maks 2 koin dan tidak boleh semua koinnya. Skill 3: boleh semua koin. Jumlahnya diacak supaya bervariasi. |

### Usulan dari Limbus Company

1. **Satu status utama, maks satu status pendukung.** Seperti Sinner di Limbus yang dibangun di sekitar satu keyword (Rupture, Tremor, Sinking), identity hanya menumpuk satu status utama dan paling banyak satu status pendukung. Tim Keepsake: Fracture utama, Electroplate pendukung.
2. **Potency status naik per tier.** Skill 1 menerapkan maks 2 Potency per skill, Skill 2 maks 3, Skill 3 maks 5. Defense maks 2.
3. **Batas kondisional Clash Power dan Coin Power.** Dari kondisional, maks Clash Power +2 dan Coin Power +2 per skill. Pengecualian: Skill 3 yang menghabiskan seluruh sumber daya boleh sampai Clash Power +3.
4. **Biaya sumber daya per tier.** Skill 1 menghabiskan maks 1, Skill 2 maks 2, Skill 3 boleh "spend all". Efek besar Skill 3 butuh ambang (misalnya 3+ atau 5+).
5. **Anggaran produksi Charge.** Rata-rata sekitar 1 Charge atau Unique Charge per identity per giliran. Pasif maks +1 per giliran; skill maks +1 per penggunaan.
6. **Kontrol keras hanya di puncak.** Stun, Seated, dan Panic hanya dari Skill 3 atau ambang status tinggi (6+). Setelahnya target kebal 1 giliran; boss mendapat efek pengganti.
7. **Defense tetap sederhana.** Maks satu kondisional dan satu hadiah saat Clash Win. Defense tidak boleh memberi kenaikan damage.
8. **Buff khusus tim hanya satu per tim**, dan teksnya wajib menyebut siapa yang bisa menerimanya (contoh: Pledge, "Keepsake Identities only").
9. **★2 dan ★3 adalah sidegrade, bukan sekadar lebih kuat.** Seperti identity 00 dan 000 di Limbus, rarity tinggi menambah kerumitan dan sinergi, bukan angka mentah. Total HP + Defense Level identity Keepsake tidak jauh dari versi dasarnya (±10%).
10. **Atk Weight lebih dari 1 hanya di Skill 3**, maksimal 3.
11. **Speed lebih cepat dibayar HP.** Identity dengan rentang Speed di atas versi dasarnya harus punya HP lebih rendah, dan sebaliknya.
12. **Heal tim dibatasi.** Rata-rata heal maks sekitar 10% HP total tim per giliran, dari semua sumber.

## Pengecekan tim Keepsake

Desain Keepsake terakhir melanggar 6 aturan, dan Offense/Defense Level Up tidak dipakai lagi. Semua perbaikan sudah dimasukkan ke dokumen Identity. Aturan lain (A, B, D, E, F, 1, 6, 8–12) sudah terpenuhi.

| Aturan | Identity · komponen | Masalah | Perbaikan |
| --- | --- | --- | --- |
| Status | Doorman · Skill 3, Usher · Skill 2, Broker · Skill 2 dan 3 | Memakai Offense/Defense Level Up | Doorman Skill 3: Protection 20%. Usher Skill 2: Strength 10%. Broker Skill 2: Protection 10%; Skill 3: Strength 10%. |
| C | Doorman · Skill 2 | Damage kondisional sampai +30% | +5% per Fracture, maks +20% |
| C | Usher · Skill 3 | Damage kondisional sampai +40% | +5% per Fracture, maks +20% |
| 2 | Doorman · Skill 2 | Fracture sampai 5 Potency per skill (batas Skill 2: 3) | \[Heads\] Fracture 1 diganti \[On Hit\] Fracture 1; total maks 3 |
| 3 | Doorman · Skill 3 | Coin Power dari Charge sampai +3 | Maks +2 |
| 5 | Broker · Skill 3 | Memberi Charge +1 per Keepsake (sampai +3) ke setiap ally | Charge +1 datar |
| 7 | Doorman, Usher, Broker · Defense | Hadiah Clash Win lebih dari satu | Doorman: Electroplate ke penyerang. Usher: Spotlight +1. Broker: curi 1 buff dan jadikan Keepsake +1. |

Setelah perbaikan, pemberi Strength/Protection: Doorman 1 komponen (Skill 3), Usher 1 (Skill 2), Broker 2 (Skill 2, Skill 3). Pemberi Fragile/Weakness: hanya Broker, 1 komponen (Skill 2).

## Distribusi Unbreakable coin

Jumlah koin Unbreakable diacak per skill dalam batas aturan G. Koin dihitung dari kiri (Coin 1 = koin pertama). Shoulder Check (Skill 1 Baldric) melanggar aturan G karena Coin 2-nya Unbreakable, jadi koin itu dikembalikan menjadi koin biasa.

| Identity | Skill | Tier | Jumlah koin | Unbreakable |
| --- | --- | --- | --- | --- |
| Baldric | Shoulder Check | 1 | 2 | Tidak ada (sebelumnya Coin 2) |
| Baldric | Unbreakable Gate | 3 | 4 | Semua (tetap, sesuai namanya) |
| Patcheson | Punchline | 2 | 3 | Coin 3 (tetap) |
| Patcheson | Last Laugh | 3 | 4 | Semua |
| Whisperwyn | Severed Cue | 2 | 3 | Tidak ada |
| Whisperwyn | Curtain Call | 3 | 4 | Semua |
| Keepsake Doorman | Knuckle Dynamo | 2 | 3 | Coin 2 dan 3 |
| Keepsake Doorman | Overcharged Gate | 3 | 3 | Coin 1 |
| Keepsake Usher | House Lights | 2 | 2 | Coin 1 |
| Keepsake Usher | Best Seat in the House | 3 | 3 | Coin 2 |
| Keepsake Broker | Bought and Sold | 2 | 3 | Coin 1 dan 3 |
| Keepsake Broker | Encore of Strangers | 3 | 5 | Tidak ada |

Koin Unbreakable yang kalah Clash tidak dibuang; koin itu tetap menyerang dengan damage setengah.
