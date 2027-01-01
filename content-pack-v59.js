// Stage 10A-79: the same outing before rain, in a crowd, and at dusk.
(() => {
  'use strict';
  const level = window.TENKA_DATA?.jlpt?.N4;
  if (!level) return;
  function word(n, term, reading, meaning, a, b, note, quizAvoid = []) {
    return {id:'n4-v-'+n, term, reading, meaning, category:'Hanami',
      example:a[0], exampleReading:a[1], exampleMeaning:a[2],
      extraExample:b[0], extraExampleReading:b[1], extraExampleMeaning:b[2], note, quizAvoid};
  }
  const cards = [
    word(229,'花見','はなみ','kegiatan menikmati bunga yang sedang mekar, biasanya sakura',
      ['今年は家族と川のそばで花見をします。','ことし は かぞく と かわ の そば で はなみ を します。','Tahun ini saya akan menikmati bunga sakura bersama keluarga di tepi sungai.'],
      ['桜がまだ咲いていないので、お花見は来週にしましょう。','さくら が まだ さいて いない ので、おはなみ は らいしゅう に しましょう。','Karena sakuranya belum mekar, mari kita adakan hanami minggu depan.'],
      '花見をする atau 花見に行く menyebut kegiatan menikmati bunga. Bekal atau piknik boleh menyertainya, tetapi bukan syarat. 見物 lebih luas: yang dilihat bisa juga pawai atau bangunan.', ['n4-v-230','n5-v-06']),
    word(230,'見物','けんぶつ','kegiatan datang melihat sesuatu yang menarik sebagai pengunjung atau penonton',
      ['駅で友だちと会って、町の祭りを見物しました。','えき で ともだち と あって、まち の まつり を けんぶつ しました。','Saya bertemu teman di stasiun, lalu menonton festival kota.'],
      ['古いお城を見物する人が、門の前に並んでいます。','ふるい おしろ を けんぶつ する ひと が、もん の まえ に ならんで います。','Orang-orang yang hendak melihat-lihat kastel tua berbaris di depan gerbang.'],
      '祭りを見物する berarti menonton festival. Dibanding 見る, 見物する menyoroti kegiatan datang untuk melihat-lihat. 花見 secara khusus bertujuan menikmati bunga.', ['n4-v-229','n5-v-06','n4-v-220']),
    word(231,'踏む','ふむ','menginjak atau menekan sesuatu dengan kaki',
      ['桜の木の根を踏まないように、道の真ん中を歩きました。','さくら の き の ね を ふまない よう に、みち の まんなか を あるきました。','Saya berjalan di tengah jalan setapak supaya tidak menginjak akar pohon sakura.'],
      ['混んだ電車で、隣の人に足を踏まれました。','こんだ でんしゃ で、となり の ひと に あし を ふまれました。','Di kereta yang sesak, kaki saya terinjak oleh orang di sebelah.'],
      'Yang diinjak memakai を: 根を踏む. 足を踏まれた adalah bentuk pasif dari sisi orang yang kakinya terinjak; orang itu bukan pelaku yang menginjak.'),
    word(232,'込む','こむ','menjadi sesak atau padat oleh orang atau kendaraan',
      ['夕方は公園の出口が混むので、少し早く帰ります。','ゆうがた は こうえん の でぐち が こむ ので、すこし はやく かえります。','Menjelang malam pintu keluar taman akan padat, jadi saya pulang sedikit lebih awal.'],
      ['あの店は土曜日でも午前中ならあまり混んでいません。','あの みせ は どようび でも ごぜんちゅう なら あまり こんで いません。','Bahkan pada hari Sabtu, toko itu tidak begitu padat kalau masih pagi.'],
      'Untuk tempat atau jalan yang padat, こむ juga ditulis 混む. 出口が混んでいる menyatakan keadaan pintu keluar yang sesak. にぎやか menyebut suasana meriah, meski tempatnya tidak sesak.', ['n5-v-19-feelings-033']),
    word(233,'急ぐ','いそぐ','bergegas karena ingin segera sampai atau selesai',
      ['放送を聞いて、待ち合わせの場所へ急ぎました。','ほうそう を きいて、まちあわせ の ばしょ へ いそぎました。','Setelah mendengar pengumuman, saya bergegas ke tempat janjian.'],
      ['次のバスまで時間がありますから、急がなくてもいいですよ。','つぎ の ばす まで じかん が あります から、いそがなくても いい です よ。','Masih ada waktu sebelum bus berikutnya, jadi tidak perlu buru-buru.'],
      '急いで来てください meminta orang datang bergegas. 急に雨が降った berarti hujan turun tiba-tiba; 急に tidak menyatakan seseorang buru-buru.', ['n4-v-09','n5-v-19-shape-012']),
    word(234,'放送','ほうそう','siaran atau pengumuman yang disampaikan kepada banyak orang',
      ['会場の放送で、落とし物をどこで受け取るか分かりました。','かいじょう の ほうそう で、おとしもの を どこ で うけとる か わかりました。','Dari pengumuman di lokasi acara, saya jadi tahu tempat mengambil barang yang tertinggal.'],
      ['地元のラジオが、祭りの様子を放送しています。','じもと の らじお が、まつり の ようす を ほうそう して います。','Radio setempat sedang menyiarkan suasana festival.'],
      '放送を聞く berarti mendengarkan siaran atau pengumuman. 放送する menyebarkannya lewat sarana seperti radio atau pengeras suara. Pesan pribadi ke seorang teman bisa disampaikan tanpa 放送.', ['n4-v-137','n4-v-170']),
    word(235,'降り出す','ふりだす','mulai turun (tentang hujan atau salju)',
      ['お弁当を開けたとき、雨が降り出しました。','おべんとう を あけた とき、あめ が ふりだしました。','Ketika saya membuka bekal, hujan mulai turun.'],
      ['朝は晴れていましたが、昼ごろ雪が降り出しました。','あさ は はれて いました が、ひるごろ ゆき が ふりだしました。','Tadi pagi cerah, tetapi sekitar siang salju mulai turun.'],
      '雨が降り出す menandai awal hujan. 雨が降っている hanya menyebut hujan sedang turun. Kanji 降 pada kata ini dibaca ふ, bukan お seperti dalam バスを降りる.', ['n5-v-19-verbs-a-015']),
    word(236,'乾く','かわく','menjadi kering setelah sebelumnya basah',
      ['雨はやみましたが、ベンチはまだ乾いていません。','あめ は やみました が、べんち は まだ かわいて いません。','Hujannya sudah reda, tetapi bangkunya belum kering.'],
      ['このシャツは薄いので、洗ってもすぐ乾きます。','この しゃつ は うすい ので、あらっても すぐ かわきます。','Karena kemeja ini tipis, setelah dicuci pun cepat kering.'],
      'シャツが乾く: kemejanya menjadi kering. シャツを乾かす: seseorang mengeringkannya. Untuk tenggorokan yang terasa haus, tulisan yang dipakai ialah のどが渇く.'),
    word(237,'飾る','かざる','menghias tempat atau memajang sesuatu sebagai hiasan',
      ['入口に紙の花を飾りました。','いりぐち に かみ の はな を かざりました。','Kami memasang bunga kertas sebagai hiasan di pintu masuk.'],
      ['子どもたちは、自分で作った星で部屋を飾りました。','こどもたち は、じぶん で つくった ほし で へや を かざりました。','Anak-anak menghias ruangan dengan bintang buatan mereka sendiri.'],
      '入口に花を飾る menyebut benda yang dipajang dengan を dan tempatnya dengan に. 部屋を星で飾る justru menandai ruangan yang dihias dengan を dan hiasannya dengan で.'),
    word(238,'光る','ひかる','bercahaya atau berkilau',
      ['暗くなると、道の両側の小さなライトが光ります。','くらく なる と、みち の りょうがわ の ちいさな らいと が ひかります。','Saat hari menjadi gelap, lampu-lampu kecil di kedua sisi jalan bercahaya.'],
      ['雨のあと、葉の上の水が朝の光できらきら光っていました。','あめ の あと、は の うえ の みず が あさ の ひかり で きらきら ひかって いました。','Sehabis hujan, air di atas daun tampak berkilau dalam cahaya pagi.'],
      'Benda yang bersinar atau memantulkan cahaya memakai が: 水が光る. Bedakan dari 電気をつける, tindakan seseorang menyalakan lampu.', ['n5-v-19-room-003']),
    word(239,'暮れる','くれる','beranjak gelap menjelang malam (tentang hari)',
      ['日が暮れる前に、川から駅まで歩いて戻りましょう。','ひ が くれる まえ に、かわ から えき まで あるいて もどりましょう。','Mari berjalan kembali dari sungai ke stasiun sebelum hari gelap.'],
      ['話をしているうちに日が暮れて、山が見えなくなりました。','はなし を して いる うち に ひ が くれて、やま が みえなく なりました。','Selagi kami mengobrol, hari menjadi gelap dan gunung tidak terlihat lagi.'],
      '日が暮れる berarti siang berakhir dan hari menjadi gelap. Bunyinya sama dengan くれる dalam 友だちが本をくれる (teman memberi saya buku); perhatikan subjek dan konteks.', ['n5-v-19-verbs-b-024','n5-v-19-room-004'])
  ];
  for (const card of cards) if (!level.vocab.some(x=>x.id===card.id)) level.vocab.push(card);

  const task = (id,title,jp,kana,idn,question,correct,wrong,why) => ({id,title,jp,kana,idn,question,correct,wrong,why});
  window.TENKA_N4_HANAMI = {
    id:'hanami-senja', title:'Hanami dari sore hingga senja',
    intro:'Baca aturan di kebun sakura, pilih waktu melihat lampu, dan ikuti perubahan rencana lewat pengumuman atau percakapan.',
    cardsLabel:'Pelajari kosakata hanami', deckHint:'untuk menikmati bunga dan mengikuti petunjuk acara',
    readingLabel:'Baca petunjuk hanami', listeningLabel:'Simak kabar dari festival',
    vocab:[...cards.map(x=>x.id),'n4-v-40','n4-v-01','n4-v-104'],
    reading:[
      task('akar-sakura','Dari pohon ke tempat duduk',
        '桜の木の根を踏まないように、白い線の外を歩いてください。写真もそこから撮れます。座ってお花見をする方は、橋を渡った先の広場へどうぞ。橋の手前の広場にはシートを広げないでください。',
        'さくら の き の ね を ふまない よう に、しろい せん の そと を あるいて ください。しゃしん も そこ から とれます。すわって おはなみ を する かた は、はし を わたった さき の ひろば へ どうぞ。はし の てまえ の ひろば に は しーと を ひろげないで ください。',
        'Agar akar sakura tidak terinjak, berjalanlah di luar garis putih. Anda juga bisa memotret dari sana. Untuk menikmati bunga sambil duduk, silakan ke lapangan setelah menyeberangi jembatan. Jangan membentangkan tikar di lapangan sebelum jembatan.',
        'Ayu ingin memotret bunga, lalu duduk di atas tikar. Apa yang sesuai petunjuk?',
        'Memotret dari luar garis putih, lalu membuka tikar setelah menyeberangi jembatan.',
        ['Memotret dari dalam garis putih, lalu membuka tikar setelah menyeberang.','Memotret dari luar garis putih, lalu membuka tikar sebelum jembatan.','Memotret dari dalam garis putih, lalu membuka tikar sebelum jembatan.'],
        'そこ menunjuk ke 白い線の外, di luar garis putih. 橋を渡った先 adalah sisi sesudah menyeberang. Justru di 手前, sisi sebelum jembatan, tikar dilarang.'),
      task('lampu-gerbang','Jam kunjungan di gerbang',
        '今日、日が暮れるのは午後5時30分です。門を飾るライトは午後5時40分から光ります。午後6時に門を閉めるので、中で写真を撮りたい方は、それまでに外へ出てください。',
        'きょう、ひ が くれる の は ごご ごじ さんじゅっぷん です。もん を かざる らいと は ごご ごじ よんじゅっぷん から ひかります。ごご ろくじ に もん を しめる ので、なか で しゃしん を とりたい かた は、それ まで に そと へ でて ください。',
        'Hari ini hari mulai gelap pukul 17.30. Lampu penghias gerbang mulai bercahaya pukul 17.40. Gerbang ditutup pukul 18.00, jadi pengunjung yang ingin memotret dari dalam harus sudah keluar pada waktu itu.',
        'Dari pilihan ini, kapan Rina bisa memotret dari dalam saat lampu sudah menyala, lalu keluar sebelum gerbang ditutup?',
        'Pukul 17.50.',['Pukul 17.25.','Pukul 17.35.','Pukul 18.05.'],
        '日が暮れる menandai hari mulai gelap, bukan lampu menyala. Lampu baru menyala pukul 17.40. Dari pilihan ini, hanya pukul 17.50 yang masih menyisakan waktu untuk keluar sebelum 18.00.'),
      task('tiket-pulang','Dua tempat naik bus',
        '祭りの見物を終えて、バスで駅へ帰る方へ。出口が混むため、乗る場所を二つに分けます。青い券の方は西口、白い券の方は北口でお待ちください。券がまだない方は、まず南口の売り場で買ってください。',
        'まつり の けんぶつ を おえて、ばす で えき へ かえる かた へ。でぐち が こむ ため、のる ばしょ を ふたつ に わけます。あおい けん の かた は にしぐち、しろい けん の かた は きたぐち で おまち ください。けん が まだ ない かた は、まず みなみぐち の うりば で かって ください。',
        'Untuk pengunjung yang selesai menonton festival dan hendak kembali ke stasiun dengan bus: karena pintu keluar padat, tempat naik dibagi dua. Pemegang tiket biru menunggu di pintu barat, pemegang tiket putih di pintu utara. Yang belum bertiket harus membelinya dahulu di loket pintu selatan.',
        'Budi memegang tiket putih. Hana belum punya tiket. Ke mana masing-masing harus pergi lebih dulu?',
        'Budi ke pintu utara; Hana ke loket pintu selatan.',['Budi ke pintu barat; Hana ke loket pintu selatan.','Keduanya langsung menunggu di pintu utara.','Budi ke loket pintu selatan; Hana ke pintu barat.'],
        '白い券 menentukan tempat naik Budi: 北口. Hana belum punya tiket, sehingga aturan 券がまだない方 dan urutan まず berlaku sebelum ia memilih tempat naik.')
    ],
    listening:[
      task('bekal-hujan','Dua teman di tepi sungai',
        '「雨が降り出したね。川のそばで写真を撮るのはあとにしよう。先に屋根のある所でお弁当を食べない？」「うん。写真は雨がやんでから撮ろう。」',
        '「あめ が ふりだした ね。かわ の そば で しゃしん を とる の は あと に しよう。さき に やね の ある ところ で おべんとう を たべない？」「うん。しゃしん は あめ が やんで から とろう。」',
        '“Hujannya mulai turun. Foto di tepi sungainya nanti saja. Bagaimana kalau kita makan bekal dulu di tempat yang beratap?” “Ya. Kita ambil foto setelah hujan reda.”',
        'Apa rencana yang mereka sepakati?',
        'Makan bekal di tempat beratap dahulu, lalu memotret setelah hujan reda.',['Memotret sekarang, lalu pindah ke tempat beratap untuk makan.','Menunggu hujan reda sebelum makan maupun memotret.','Makan di tepi sungai dan membatalkan rencana memotret.'],
        '降り出した berarti hujan baru mulai. 先に menempatkan makan lebih dulu; 雨がやんでから menetapkan kapan kegiatan memotret dilanjutkan.'),
      task('tas-kuning','Suara dari pengeras suara',
        '「会場からのお知らせです。黄色いかばんをお預かりしています。自分のかばんだと思う方は、橋の横の案内所で、中に何が入っているか教えてください。もうすぐ五時ですが、今日は六時まで開いています。急がなくても大丈夫です。」',
        '「かいじょう から の おしらせ です。きいろい かばん を おあずかり して います。じぶん の かばん だ と おもう かた は、はし の よこ の あんないじょ で、なか に なに が はいって いる か おしえて ください。もうすぐ ごじ です が、きょう は ろくじ まで あいて います。いそがなくても だいじょうぶ です。」',
        '“Pengumuman untuk pengunjung. Ada tas kuning yang kami simpan. Jika Anda merasa itu tas Anda, sebutkan isinya di pos informasi di samping jembatan. Sekarang hampir pukul lima, tetapi hari ini pos masih buka sampai pukul enam. Tidak perlu buru-buru.”',
        'Sari merasa itu tasnya dan baru bisa tiba pukul 17.20. Apa yang perlu ia lakukan?',
        'Datang ke pos di samping jembatan dan menyebutkan isi tas.',['Datang ke pos di samping jembatan dan hanya menyebutkan warnanya.','Menunggu di loket tiket sambil menunjukkan isi tas.','Kembali besok karena pos tutup pukul 17.00.'],
        'Pengumuman sudah menyebut warna tas. Petugas meminta isinya (中に何が入っているか). Hari ini pos buka sampai pukul enam, sehingga pukul 17.20 masih sempat.'),
      task('bunga-kertas','Membereskan hiasan',
        '「入口に飾った紙の花、もう箱に入れてもいい？」「赤い花は乾いたよ。白い花は裏がまだぬれているから、机の上に置いたままにして。」「じゃ、赤い花だけ先にしまうね。」',
        '「いりぐち に かざった かみ の はな、もう はこ に いれても いい？」「あかい はな は かわいた よ。しろい はな は うら が まだ ぬれて いる から、つくえ の うえ に おいた まま に して。」「じゃ、あかい はな だけ さき に しまう ね。」',
        '“Bunga kertas yang tadi dipajang di pintu masuk sudah boleh dimasukkan ke kotak?” “Yang merah sudah kering. Bagian belakang bunga putih masih basah, jadi biarkan tetap di atas meja.” “Kalau begitu kusimpan yang merah dulu, ya.”',
        'Apa yang dilakukan sekarang?',
        'Masukkan bunga merah ke kotak; biarkan bunga putih di meja.',['Masukkan bunga putih ke kotak; biarkan bunga merah di meja.','Masukkan kedua warna ke kotak karena bagian depannya kering.','Biarkan semua bunga di meja sampai bagian belakang bunga putih kering.'],
        '乾いた berlaku untuk bunga merah. Pada bunga putih, 裏がまだぬれている menjelaskan mengapa bunga itu harus tetap di meja. 赤い花だけ membatasi apa yang disimpan sekarang.')
    ]
  };
})();
