# Mekanik Battle: Status Effect & Speed

Dec 15, 2026 · @Beoski

## Aturan dasar

Setiap status memakai dua angka, seperti di Limbus Company: **Potency** menentukan seberapa kuat efeknya, dan **Count** menentukan berapa kali atau berapa turn efek itu bertahan.

- **Menumpuk:** memberi status yang sama menambah Potency dan Count ke yang sudah ada, dengan batas 99 untuk masing-masing.
- **Berkurang:** status berbasis turn kehilangan 1 Count di akhir turn. Status berbasis pemicu (seperti Bleed atau Fracture) kehilangan 1 Count setiap kali terpicu.
- **Habis:** saat Count mencapai 0, status hilang walaupun Potency masih ada.
- **Status tanpa Potency:** Stun dan Taunt hanya memakai Count.
- **Bar Resolve:** bola biru di bawah karakter adalah Resolve, ketahanan mental. Status Dread menguranginya, Inspired menambahnya. Jika dalam 1 turn karakter kehilangan 50% kapasitas Resolve karena musuh, ia **Panic**: aksinya dipilih acak selama 1 turn. Detail lengkap ada di doc Skill & Resolve.

### Urutan satu turn

1. **Awal turn:** semua unit melempar Speed. Burn, Regen, dan Dread terpicu di sini.
2. **Perencanaan:** pemain memilih skill dan target untuk setiap karakter. Ikon skill dan panah target muncul di layar.
3. **Resolusi:** aksi dijalankan dari Speed tertinggi ke terendah. Bleed terpicu saat pemiliknya beraksi, Fracture saat pemiliknya terkena serangan.
4. **Akhir turn:** semua status berbasis turn kehilangan 1 Count, dan Stun yang sudah dijalani diganti kekebalan Stun selama 1 turn.

## Status merugikan (debuff)

Sepuluh debuff ini dibagi menjadi tiga peran: damage berkala, pelemah pertahanan, dan pengganggu aksi.

| Status | Efek | Potency | Count | Cocok untuk |
| --- | --- | --- | --- | --- |
| Burn | Di awal turn, menerima damage sebesar Potency. Mengabaikan armor. | Damage per turn | Jumlah turn terbakar; -1 tiap awal turn | Musuh api, jebakan |
| Bleed | Setiap kali pemiliknya beraksi, ia menerima damage sebesar Potency. | Damage per aksi | Jumlah aksi; -1 tiap terpicu | Baldric (kapak) |
| Fracture | Setiap kali terkena serangan, menerima damage tambahan sebesar Potency. | Damage tambahan per hit | Jumlah hit; -1 tiap terpicu | Baldric, serangan beruntun |
| Armor Break | Sebagian armor target tembus. | Persen armor yang ditembus (10 = 10%) | Jumlah turn | Baldric |
| Fragile | Damage yang diterima naik. | Persen damage tambahan | Jumlah turn | Patcheson |
| Weakness | Damage yang diberikan turun. | Persen damage berkurang | Jumlah turn | Patcheson (ejekan) |
| Bind | Lemparan Speed berkurang. | Pengurangan Speed | Jumlah turn | Whisperwyn |
| Stun | Tidak bisa beraksi selama 1 turn. Setelah itu kebal Stun 1 turn supaya tidak terkunci terus. | Tidak ada | 1 turn | Baldric (pukulan berat) |
| Dread | Di awal turn, Resolve berkurang sebesar Potency. Setiap kali penderita terkena serangan, Count berkurang 1. Saat Count habis, Dread meledak: penderita menerima Shadow damage sebesar Potency × 2. | Resolve hilang per turn | Jumlah serangan sebelum meledak; -1 tiap terkena serangan | Musuh hantu, Hollow Wraith |
| Strung | Aksi berikutnya diarahkan ke target pilihan pemberi status, bisa ke teman sendiri. | Peluang berhasil (×10%) | Jumlah aksi yang dikendalikan | Whisperwyn (khas) |

## Status menguntungkan (buff)

Sepuluh buff ini menutup tiga kebutuhan: menyerang lebih keras, bertahan lebih lama, dan mengatur jalannya battle.

| Status | Efek | Potency | Count | Cocok untuk |
| --- | --- | --- | --- | --- |
| Haste | Lemparan Speed bertambah. | Tambahan Speed | Jumlah turn | Whisperwyn, Patcheson |
| Strength | Damage yang diberikan naik. | Persen damage tambahan | Jumlah turn | Baldric |
| Protection | Damage yang diterima turun. | Persen damage berkurang | Jumlah turn | Baldric (tank) |
| Shield | Mendapat perisai yang menyerap damage lebih dulu dari HP. | Jumlah HP perisai | Turn sebelum perisai hilang | Baldric |
| Regen | Di awal turn, memulihkan HP sebesar Potency. | HP pulih per turn | Jumlah turn | Patcheson |
| Poise | Peluang critical naik 5% per Potency. Critical menghabiskan 1 Count. | Peluang critical (×5%) | Jumlah critical yang tersedia | Whisperwyn (titik lemah) |
| Riposte | Saat diserang, langsung membalas dengan damage sebesar Potency. | Damage balasan | Jumlah balasan | Baldric |
| Taunt | Musuh wajib menarget unit ini. | Tidak ada | Jumlah turn | Baldric (khas) |
| Ward | Menolak debuff yang akan diterima. | Tidak ada | Jumlah debuff yang ditolak | Patcheson |
| Inspired | Di awal turn, Resolve bertambah sebesar Potency dan unit kebal Dread. | Resolve pulih per turn | Jumlah turn | Patcheson (khas, lelucon raja) |

## Deskripsi in-game

Teks berikut muncul sebagai tooltip saat pemain menyentuh ikon status. Ditulis dalam bahasa Inggris sesuai bahasa game.

**Shadow damage** adalah damage tanpa tipe attack dan tanpa elemen. Ia mengabaikan armor, Protection, dan Shield.

### Debuff

| Status | Tooltip |
| --- | --- |
| Burn | At the start of the turn, take damage equal to Potency. Ignores armor. Count −1 each turn. |
| Bleed | Each time this unit acts, take damage equal to Potency. Count −1 each time it triggers. |
| Fracture | When hit, take extra damage equal to Potency. Count −1 each time it triggers. |
| Armor Break | Ignore Potency% of this unit's armor when it is hit. Lasts for Count turns. |
| Fragile | Take Potency% more damage. Lasts for Count turns. |
| Weakness | Deal Potency% less damage. Lasts for Count turns. |
| Bind | Speed −Potency when rolling Speed. Lasts for Count turns. |
| Stun | Cannot act this turn. Afterwards, immune to Stun for 1 turn. |
| Dread | At the start of the turn, lose Resolve equal to Potency. Count −1 each time this unit is hit. When Count reaches 0, Dread erupts: take Shadow damage equal to Potency × 2. |
| Strung | Potency × 10% chance that this unit's next action is redirected to a target chosen by the one who applied it. Count = actions controlled. |

### Buff

| Status | Tooltip |
| --- | --- |
| Haste | Speed +Potency when rolling Speed. Lasts for Count turns. |
| Strength | Deal Potency% more damage. Lasts for Count turns. |
| Protection | Take Potency% less damage. Lasts for Count turns. |
| Shield | Absorbs damage equal to Potency before HP. Disappears after Count turns. |
| Regen | At the start of the turn, recover HP equal to Potency. Lasts for Count turns. |
| Poise | Potency × 5% critical chance. A critical hit deals 50% more damage and uses 1 Count. |
| Riposte | When attacked, immediately strike back for damage equal to Potency. Count −1 each counter. |
| Taunt | Enemies must target this unit. Lasts for Count turns. |
| Ward | Block the next debuff that would be applied. Count = debuffs blocked. |
| Inspired | At the start of the turn, recover Resolve equal to Potency and ignore Dread. Lasts for Count turns. |

## Mekanik speed

Speed dilempar ulang setiap turn dari rentang milik tiap karakter. Hasilnya menentukan urutan aksi dan siapa yang boleh menghadang serangan lawan. Tidak ada clash: setiap serangan langsung dijalankan sesuai urutan.

### Aturan

1. **Lemparan:** di awal turn, setiap unit mendapat angka acak di antara Speed minimum dan maksimumnya. Haste menambah dan Bind mengurangi hasilnya, dengan batas bawah 1.
2. **Urutan aksi:** aksi dijalankan dari Speed tertinggi. Jika seri, pihak pemain jalan lebih dulu.
3. **Intercept:** karakter yang lebih cepat dari musuh boleh menghadang serangan musuh yang mengincar teman. Serangan musuh berpindah ke karakter tersebut.
4. **Bonus kecepatan:** unit yang sudah beraksi lebih dulu dari targetnya di turn itu mendapat +5% damage, untuk menghargai lemparan tinggi.

### Rentang Speed karakter

| Karakter | Speed | Gaya bermain |
| --- | --- | --- |
| Whisperwyn | 4–8 | Paling cepat: memasang Bind dan Strung sebelum musuh bergerak, lalu mengatur siapa memukul siapa |
| Patcheson | 3–6 | Seimbang: sering cukup cepat untuk Intercept demi melindungi teman |
| Baldric | 2–5 | Paling lambat, tapi Power-nya paling besar dan menahan serangan dengan Taunt |
| Hollow Wraith | 3–7 | Musuh lincah yang menebar Dread |
| Brigand | 2–5 | Musuh biasa yang menebar Bleed |

## Catatan keseimbangan

- **Kunci yang tidak abadi:** Stun diikuti kebal Stun 1 turn, dan Strung punya peluang gagal. Tujuannya supaya pemain maupun musuh tidak bisa dikunci terus-menerus.
- **Damage berkala punya pemicu berbeda:** Burn tiap turn, Bleed tiap beraksi, dan Fracture tiap terkena serangan. Ketiganya menuntut cara melawan yang berbeda: Burn dibiarkan habis, Bleed dihadapi dengan menunda aksi, dan Fracture dengan menghindari serangan beruntun.
- **Armor Break dan Fragile tidak saling menggantikan:** Armor Break menembus armor, sedangkan Fragile menaikkan damage akhir. Keduanya bisa ditumpuk untuk combo Baldric dan Patcheson.
- **Peran trio:** Whisperwyn mengendalikan (Bind, Strung, Haste), Baldric menahan dan merusak pertahanan (Taunt, Armor Break, Stun), dan Patcheson menopang tim (Inspired, Ward, Regen, Fragile).

### Pertanyaan terbuka

- [ ] Apakah armor berupa angka tetap (mengurangi damage) atau persen?
- [ ] Berapa HP dan Resolve awal tiap karakter?
- [ ] Apakah setiap karakter punya lebih dari satu aksi per turn, seperti beberapa speed dice di Limbus Company?
- [ ] Apakah status bisa dibersihkan dengan item, dan apakah ada status yang tidak bisa dibersihkan?
