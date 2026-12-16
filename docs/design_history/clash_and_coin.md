# Mekanik Clash & Coin

Dec 15, 2026 @Beoski

Setiap skill serang sekarang terdiri dari Base Power plus beberapa koin yang dilempar Heads atau Tails. Dua skill yang saling menarget beradu dalam Clash, dan pihak yang kalah ronde kehilangan satu koin.

## Anatomi skill dan koin

Power sebuah skill = Base Power + (jumlah Heads × Coin Power). Koin dilempar satu per satu dari kiri ke kanan, dan tiap koin adalah satu pukulan.

- **Base Power**: nilai dasar yang selalu ada.
- **Coin Power**: tambahan +X untuk setiap koin yang jatuh Heads. Tails tidak menambah apa pun.
- **Jumlah koin**: T1 = 2 koin, T2 = 3 koin, T3 = 4 koin. Koin juga berfungsi sebagai "nyawa" saat Clash.
- **Damage per koin** = Power saat koin itu dilempar (kumulatif), lalu dikali kelemahan tipe/elemen, Fragile, Protection, Strength, Weakness, dan seterusnya.

Contoh: Volt Cleave (Base 2, Coin +2, 2 koin). Kalau hasilnya Heads, Heads, koin 1 memukul 4 dan koin 2 memukul 6, total 10. Kalau Tails, Heads, pukulannya 2 lalu 4, total 6.

| Jenis power | Berlaku saat Clash | Menambah damage | Sumber contoh |
| --- | --- | --- | --- |
| Base Power | Ya | Ya | Data skill |
| Coin Power | Ya | Ya | Data skill, buff tertentu |
| Final Power | Ya | Ya | Efek skill atau passive |
| Clash Power | Ya | Tidak | Hanya untuk memenangkan adu, misalnya bonus Speed |

Poise sekarang dicek per koin: setiap koin bisa crit, dan setiap crit mengurangi Count Poise sebanyak 1.

## Peluang Heads

Resolve sekarang punya dua fungsi: biaya skill dan "keberanian" yang menentukan peluang Heads. Rumusnya:

```latex
\text{Heads\%} = 30 + 40 \times \frac{\text{Resolve}}{\text{Kapasitas}}
```

- Steady +10%, Shaken −10%.
- Panic mengunci peluang di 20%.
- Batas akhir 15% sampai 85%.
- Resolve awal 50% kapasitas, jadi pertarungan dimulai dengan peluang 50%.

Akibatnya, memakai S3 (−40 Resolve) membuat koin sesudahnya lebih sering Tails. Pemain harus memilih antara ultimate sekarang atau keberuntungan di turn berikutnya.

| Unit | Resolve | Heads |
| --- | --- | --- |
| Baldric | 60 / 120 | 50% |
| Baldric | 120 / 120 | 70% |
| Whisperwyn | 20 / 80 | 40% |
| Hollow tahap 1 | — | 45% |
| Hollow tahap 2 | — | 50% |
| Hollow tahap 3 | — | 55% |

Musuh tidak memakai Resolve, jadi peluang Heads mereka tetap sesuai tahap. Steady dan Shaken tetap berlaku untuk musuh.

## Kapan Clash terjadi

Clash terjadi saat panah emas seorang MC diarahkan ke ikon skill musuh yang bisa dia lawan. Panah merah musuh (targetnya) kini selalu terlihat setiap turn, supaya pemain bisa merencanakan clash.

- **Bertahan**: ikon skill musuh menarget MC itu sendiri, lalu MC mengarahkan skillnya ke ikon tersebut. Clash selalu terjadi.
- **Intercept**: ikon skill musuh menarget rekan lain. Clash hanya terjadi kalau Speed MC lebih tinggi dari Speed ikon itu (seri tidak cukup). Target musuh berpindah ke MC yang meng-intercept.
- **Tanpa lawan**: syarat di atas tidak terpenuhi, atau skill musuh itu sudah di-clash MC lain. Skill MC memukul langsung pada gilirannya sesuai urutan Speed.
- **Tidak pernah clash**: skill support dan buff, serta skill area (2 musuh, semua musuh, acak). Skill musuh yang menarget MC pemakai skill semacam ini masuk tanpa perlawanan.

Satu ikon skill musuh hanya bisa di-clash oleh satu MC. Clash diselesaikan pada giliran peserta yang lebih cepat.

Panah emas memberi label peluang menang: **Favored** (60% ke atas), **Even** (40–59%), atau **Struggling** (di bawah 40%).

## Alur Clash

1. Kedua pihak melempar semua koin yang masih utuh. Clash Power = Base + (Heads × Coin Power) + bonus Clash Power.
2. Power lebih tinggi menang ronde. Yang kalah kehilangan koin paling kiri (koin biasa pecah, Unbreakable menjadi retak).
3. Kalau seri, lempar ulang. Tiga kali seri berturut-turut membuat kedua pihak kehilangan satu koin.
4. Ulangi dari langkah 1 sampai salah satu pihak tidak punya koin utuh.
5. Pemenang menyerang dengan sisa koinnya. Koin dilempar lagi untuk menentukan damage tiap pukulan.
6. Skill yang kalah batal, kecuali punya koin retak (lihat Unbreakable Coin).

Perubahan Resolve dari Clash:

| Kejadian | Resolve |
| --- | --- |
| Menang Clash | +6, ditambah 2 per ronde yang dilalui (maks. +16) |
| Kalah Clash | −5, dihitung sebagai kehilangan dari musuh untuk syarat Panic |
| Pukulan mengenai target | +5 / +8 / +12 sesuai tier, sekali per skill (bukan per koin) |

Clash panjang memberi Resolve lebih besar, sehingga skill dengan banyak koin cocok untuk membangun Resolve sebelum ultimate.

## Unbreakable Coin

Unbreakable Coin tidak pecah saat kalah ronde Clash; koin itu retak dan dijahit kembali dengan benang merah. Lambangnya bidal (thimble), pelindung jari penjahit.

- **Saat kalah ronde**: koin menjadi Retak dan tidak ikut ronde Clash berikutnya. Untuk aturan "habis koin", koin retak dihitung sudah hilang.
- **Kalau skill kalah Clash**: setelah serangan pemenang selesai, pemilik koin retak tetap memukul balik dengan koin itu, asalkan masih hidup dan tidak Stun.
- **Kalau skill menang Clash**: koin retak ikut memukul di urutannya bersama koin utuh.
- **Kekuatan koin retak**: damage pukulannya 50%. Efek On Hit tetap aktif, tetapi efek \[Heads\] tidak.
- **Pemulihan**: koin retak kembali utuh di akhir turn.
- **Batas**: skill T1–T2 maksimal punya 1 Unbreakable Coin. Skill T3 boleh semuanya Unbreakable.

Karena tetap memukul walau kalah, Unbreakable cocok untuk karakter tank seperti Baldric dan untuk skill "pasti kena" seperti Punchline.

## Konversi skill ke koin

Angka dipilih supaya total damage rata-rata (peluang Heads 50%) umumnya 10–35% di atas Power lama (skill area sedikit di bawahnya), sebagai ganti risiko kalah Clash. Gaya tiap karakter dibedakan: Baldric stabil, Patcheson Base rendah tapi Coin besar (untung-untungan seperti badut), Whisperwyn stabil dengan Coin kecil. Skill support tidak memakai koin.

| Skill | Tier | Power lama | Koin | Base | Coin | Rentang Clash | Rata-rata total | Unbreakable |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Volt Cleave | T1 | 6 | 2 | 2 | +2 | 2–6 | 7 | — |
| Shoulder Check | T1 | 5 | 2 | 2 | +1 | 2–4 | 5,5 | Koin 2 |
| Crimson Crescent | T2 | 7, 2 musuh | 3 | 1 | +2 | area | 9 per musuh | — |
| Thunder Rush | T2 | 9 | 3 | 2 | +2 | 2–8 | 12 | — |
| Unbreakable Gate | T3 | 15 | 4 | 2 | +2 | 2–10 | 18 | Semua |
| Royal Snip | T1 | 5 | 2 | 1 | +3 | 1–7 | 6,5 | — |
| Pie to the Face | T1 | 4 | 2 | 1 | +2 | 1–5 | 5 | — |
| Firecracker Card | T1 | 4 | 2 | 1 | +2 | 1–5 | 5 | — |
| Punchline | T2 | 7 | 3 | 1 | +2 | 1–7 | 9 | Koin 3 |
| Grand Volley | T2 | 4 × 3 acak | 3 | 2 | +2 | area | 12, tiap koin target acak | — |
| Last Laugh | T3 | 16 | 4 | 1 | +3 | 1–13 | 19 | — |
| Frost Wire | T1 | 5 | 2 | 2 | +1 | 2–4 | 5,5 | — |
| Whisper Dart | T1 | 3 | 2 | 1 | +1 | 1–3 | 3,5 | — |
| Garrote | T2 | 8 | 3 | 2 | +1 | 2–5 | 9 | Koin 1 |
| Severed Cue | T2 | 7 | 3 | 2 | +1 | 2–5 | 9 | — |
| Curtain Call | T3 | 5 × 3, semua musuh | 4 | 2 | +1 | area | 13 per musuh | — |
| Ashen Claw (Ember Husk) | T1 | 4 | 2 | 2 | +1 | 2–4 | 5,5 | — |

Skill support tanpa koin: Rampart Stance, Shieldwall, Royal Decree, Mending Thread, Puppeteer's Cue.

Rumus rata-rata total untuk n koin: n × Base + Coin × n(n+1)/4.

## Penyesuaian sistem lama

| Bagian | Sebelumnya | Sesudah koin |
| --- | --- | --- |
| Efek "On hit" | Aktif setiap skill mengenai target | Aktif sekali, pada koin pertama yang kena. Skill multi-hit lama (Grand Volley, Curtain Call) tetap per koin |
| Kata kunci baru | — | \[Heads\], \[Tails\], \[Clash Win\], \[Clash Lose\], \[Koin N\] untuk skill baru |
| Panah target musuh | Hanya terlihat di turn 1 lewat Threadseer | Selalu terlihat untuk semua pemain |
| Threadseer (Whisperwyn) | +2 Speed dan lihat target musuh di turn 1 | +2 Speed di turn 1, dan selama Whisperwyn hidup label Favored/Even/Struggling diganti persentase menang yang tepat |
| Tombol Win Rate | Pilih damage perkiraan terbesar | Nilai = peluang menang Clash × damage perkiraan. Utamakan Clash Favored; hindari Struggling kalau ada serangan tanpa lawan |
| Severed Cue | Batalkan aksi target yang lebih lambat; habiskan Strung untuk Dread | Menang ronde Clash pertama memecahkan semua koin lawan. Strung pada target dihabiskan untuk Dread dan membatalkan aksi berikutnya |
| Bind / Haste | Mengubah Speed | Juga menentukan bisa tidaknya intercept, jadi nilainya naik |
| Musuh | Pola serangan, target acak | Tetap; peluang Heads tetap per tahap |

Aturan Panic tidak berubah: kehilangan ≥50% kapasitas Resolve dari musuh dalam satu turn. Kalah Clash sekarang ikut dihitung.

## Desain koin dan tampilan

Semua koin berbentuk oktagon, sama dengan bingkai ikon skill.

&#91;image: Koin clash Patchwork Company: Heads, Tails, Pecah, Unbreakable, Retak\]

| Koin | Desain | Muncul saat |
| --- | --- | --- |
| Heads | Emas berlapis, lambang spool benang dengan jarum dan benang berbentuk P | Lemparan Heads |
| Tails | Kain perca cokelat berjahit dengan label "PATCH WORK" miring | Lemparan Tails, juga untuk Unbreakable |
| Pecah | Versi Heads abu-abu dan retak, untuk koin biasa yang hilang | Kalah ronde Clash |
| Unbreakable | Besi berpaku keling, pelat merah, bidal di tengah, jahitan silang merah di tiap sudut | Koin ini utuh |
| Retak | Unbreakable yang terbelah dan dijahit benang merah | Kalah ronde Clash |

Tampilan di layar battle:

- Deretan koin kecil ditampilkan di bawah ikon skill di atas kepala dan di banner skill.
- Saat Clash, kedua banner saling berhadapan, koin berputar lalu menunjukkan Heads atau Tails, dan angka Clash Power muncul di tengah.
- Koin yang kalah pecah dengan serpihan, atau berganti ke gambar retak kalau Unbreakable.
- Label Favored/Even/Struggling ditampilkan di tengah panah emas.
