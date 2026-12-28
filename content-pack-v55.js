// Stage 10A-75: planning a welcome event for new students.
(() => {
  'use strict';
  const level = window.TENKA_DATA?.jlpt?.N4;
  if (!level) return;

  function card(n, term, reading, meaning, first, second, note, quizAvoid = []) {
    return {id: 'n4-v-' + n, term, reading, meaning, category: 'Rapat penyambutan',
      example: first[0], exampleReading: first[1], exampleMeaning: first[2],
      extraExample: second[0], extraExampleReading: second[1], extraExampleMeaning: second[2], note, quizAvoid};
  }
  const cards = [
    card(208, '会議', 'かいぎ', 'rapat untuk membahas suatu urusan',
      ['会議で新入生の案内について話しました。', 'かいぎ で しんにゅうせい の あんない に ついて はなしました。', 'Dalam rapat, kami membahas cara memandu mahasiswa baru.'],
      ['来週の会議には店長も出ます。', 'らいしゅう の かいぎ に は てんちょう も でます。', 'Kepala toko juga akan menghadiri rapat minggu depan.'],
      '会議に出る berarti menghadiri rapat. 会議室（かいぎしつ）adalah ruang tempat rapat diadakan.', ['n4-v-140']),
    card(209, '意見', 'いけん', 'pendapat atau pandangan seseorang',
      ['決める前に、学生の意見を聞きましょう。', 'きめる まえ に、がくせい の いけん を ききましょう。', 'Sebelum memutuskan, mari kita dengarkan pendapat mahasiswa.'],
      ['私と弟は、この映画について意見が違います。', 'わたし と おとうと は、この えいが に ついて いけん が ちがいます。', 'Saya dan adik laki-laki saya berbeda pendapat tentang film ini.'],
      '意見が出た berarti ada pendapat yang disampaikan. Ungkapan itu belum menyatakan keputusan bersama.'),
    card(210, '計画', 'けいかく', 'rencana yang disusun untuk mencapai tujuan',
      ['みんなで見学の計画を立てました。', 'みんな で けんがく の けいかく を たてました。', 'Kami bersama-sama menyusun rencana kunjungan.'],
      ['雨が続いたので、旅行の計画を変えました。', 'あめ が つづいた ので、りょこう の けいかく を かえました。', 'Karena hujan berhari-hari, kami mengubah rencana perjalanan.'],
      '計画を立てる berarti menyusun rencana. 予定（よてい）sering menyebut apa yang dijadwalkan. Keduanya bisa diterjemahkan “rencana”; konteks menentukan penekanannya.', ['n4-v-177']),
    card(211, '経験', 'けいけん', 'pengalaman dari sesuatu yang pernah dilakukan atau dialami',
      ['受付の経験がある人に、仕事を教えてもらいました。', 'うけつけ の けいけん が ある ひと に、しごと を おしえて もらいました。', 'Saya belajar tugas itu dari orang yang berpengalaman di bagian penerima tamu.'],
      ['初めて一人で旅行したことは、いい経験になりました。', 'はじめて ひとり で りょこう した こと は、いい けいけん に なりました。', 'Bepergian sendirian untuk pertama kalinya menjadi pengalaman yang baik.'],
      '経験がある menunjukkan seseorang pernah menjalaninya. Mendengar cerita tentang tugas orang lain saja belum berarti pernah mengerjakan tugas itu.'),
    card(212, '研究', 'けんきゅう', 'penelitian; mengkaji suatu hal secara mendalam',
      ['姉は大学で町の交通を研究しています。', 'あね は だいがく で まち の こうつう を けんきゅう して います。', 'Kakak perempuan saya meneliti transportasi kota di universitas.'],
      ['川の水についての研究を、写真を見せながら説明しました。', 'かわ の みず に ついて の けんきゅう を、しゃしん を みせながら せつめい しました。', 'Saya menjelaskan penelitian tentang air sungai sambil memperlihatkan foto.'],
      '町の交通を研究する berfokus pada penyelidikan suatu topik. Untuk mengecek jam bus sekali saja, バスの時間を調べる lebih tepat.', ['n4-v-136','n5-v-20']),
    card(213, '講義', 'こうぎ', 'kuliah atau ceramah yang disampaikan pengajar',
      ['朝の講義で、先生が日本の歴史を説明しました。', 'あさ の こうぎ で、せんせい が にほん の れきし を せつめい しました。', 'Pada kuliah pagi, dosen menjelaskan sejarah Jepang.'],
      ['講義が終わってから、二人で会話を練習します。', 'こうぎ が おわって から、ふたり で かいわ を れんしゅう します。', 'Setelah kuliah selesai, kami berlatih percakapan berdua.'],
      '講義を受ける berarti mengikuti kuliah. 授業（じゅぎょう）lebih luas dan juga bisa berupa praktik; dalam 会議 pesertanya berkumpul untuk membahas sesuatu.', ['n5-v-18-lesson-001','n4-v-131']),
    card(214, '関係', 'かんけい', 'hubungan atau kaitan antara dua hal',
      ['この写真は、今日の話とどんな関係がありますか。', 'この しゃしん は、きょう の はなし と どんな かんけい が あります か。', 'Apa kaitan foto ini dengan pembicaraan hari ini?'],
      ['値段と大きさは関係がありません。', 'ねだん と おおきさ は かんけい が ありません。', 'Harga dan ukuran tidak berkaitan.'],
      '～と関係がある berarti berkaitan dengan hal yang ditandai と. Adanya kaitan belum membuktikan bahwa hal pertama menyebabkan hal kedua.'),
    card(215, '会話', 'かいわ', 'percakapan; saling berbicara',
      ['駅まで歩きながら、日本語で会話をしました。', 'えき まで あるきながら、にほんご で かいわ を しました。', 'Sambil berjalan ke stasiun, kami bercakap-cakap dalam bahasa Jepang.'],
      ['二人の会話を聞いて、待ち合わせの場所を書いてください。', 'ふたり の かいわ を きいて、まちあわせ の ばしょ を かいて ください。', 'Dengarkan percakapan kedua orang itu, lalu tulis tempat mereka akan bertemu.'],
      '会話 menekankan adanya percakapan timbal balik. 相談 berarti membicarakan masalah untuk mencari saran atau jalan keluar.', ['n4-v-140']),
    card(216, '翻訳', 'ほんやく', 'penerjemahan teks dari satu bahasa ke bahasa lain',
      ['学校の案内を日本語から英語に翻訳しました。', 'がっこう の あんない を にほんご から えいご に ほんやく しました。', 'Saya menerjemahkan panduan sekolah dari bahasa Jepang ke bahasa Inggris.'],
      ['この翻訳を読んで、使い方がやっと分かりました。', 'この ほんやく を よんで、つかいかた が やっと わかりました。', 'Setelah membaca terjemahan ini, akhirnya saya mengerti cara memakainya.'],
      '日本語から英語に翻訳する: から menandai bahasa asal dan に bahasa tujuan. Untuk menerjemahkan percakapan secara lisan dan langsung, biasanya digunakan 通訳（つうやく）.'),
    card(217, '発音', 'はつおん', 'pelafalan; cara mengucapkan bunyi atau kata',
      ['名前の発音を、もう一度教えてください。', 'なまえ の はつおん を、もう いちど おしえて ください。', 'Tolong ajari saya sekali lagi cara mengucapkan nama itu.'],
      ['先生の声を聞いて、「病院」と「美容院」の発音を練習しました。', 'せんせい の こえ を きいて、「びょういん」と「びよういん」の はつおん を れんしゅう しました。', 'Saya mendengarkan suara guru lalu berlatih mengucapkan byōin (rumah sakit) dan biyōin (salon kecantikan).'],
      '病院（びょういん）memakai ょ kecil, sedangkan 美容院（びよういん）memakai よ biasa. 発音 menyangkut bunyi; mengetahui arti saja belum memastikan cara mengucapkannya.')
  ];
  for (const c of cards) if (!level.vocab.some(x => x.id === c.id)) level.vocab.push(c);

  function task(id, title, jp, kana, idn, question, correct, wrong, why) {
    return {id, title, jp, kana, idn, question, correct, wrong, why};
  }
  window.TENKA_N4_MEETING = {
    id: 'rapat-penyambutan', title: 'Rapat penyambutan mahasiswa baru',
    intro: 'Cari waktu rapat yang cocok untuk semua pihak, bedakan usulan dari keputusan, lalu pastikan siapa mengerjakan apa.',
    cardsLabel: 'Pelajari kosakata rapat', deckHint: 'untuk merencanakan acara bersama',
    readingLabel: 'Baca catatan panitia', listeningLabel: 'Simak percakapan panitia',
    vocab: [...cards.map(c => c.id), 'n4-v-38','n4-v-39','n4-v-140','n4-v-177'],
    reading: [
      task('waktu-bersama', 'Kapan semua pihak bisa rapat?',
        '学生は十三時から十四時まで、先生は十三時二十分から十四時まで空いています。会議室が使えるのは十三時から十三時五十分までです。会議には三十分かかります。',
        'がくせい は じゅうさんじ から じゅうよじ まで、せんせい は じゅうさんじ にじゅっぷん から じゅうよじ まで あいて います。かいぎしつ が つかえる の は じゅうさんじ から じゅうさんじ ごじゅっぷん まで です。かいぎ に は さんじゅっぷん かかります。',
        'Mahasiswa bisa pukul 13.00–14.00, dosen 13.20–14.00. Ruang rapat dapat dipakai pukul 13.00–13.50. Rapat perlu 30 menit.',
        'Kapan rapat bisa berlangsung selama 30 menit penuh?', '13.20–13.50.',
        ['13.00–13.30.','13.10–13.40.','13.30–14.00.'],
        'Dosen baru bisa pukul 13.20 dan ruang hanya bisa dipakai sampai 13.50. Irisan ketiga jadwal itu tepat 30 menit.'),
      task('hasil-rapat', 'Catatan keputusan panitia',
        '会議の記録：案内の地図は英語に翻訳することに決まりました。写真も入れた方がいいという意見が出ましたが、まだ決まっていません。金曜日は地図を作る日です。新入生に渡すのは月曜日です。',
        'かいぎ の きろく：あんない の ちず は えいご に ほんやく する こと に きまりました。しゃしん も いれた ほう が いい と いう いけん が でました が、まだ きまって いません。きんようび は ちず を つくる ひ です。しんにゅうせい に わたす の は げつようび です。',
        'Catatan rapat: peta petunjuk akan diterjemahkan ke bahasa Inggris. Ada usul untuk menambahkan foto, tetapi belum diputuskan. Peta dibuat pada Jumat dan dibagikan kepada mahasiswa baru pada Senin.',
        'Mana yang sudah diputuskan?', 'Peta akan diterjemahkan ke bahasa Inggris.',
        ['Peta akan memuat foto.','Peta dibagikan kepada mahasiswa baru pada Jumat.','Peta baru mulai dibuat pada Senin.'],
        'ことに決まりました menandai keputusan tentang terjemahan. Foto masih sebatas 意見. Jumat adalah hari pembuatan peta; Senin hari pembagiannya.'),
      task('narasumber', 'Memilih satu pembicara',
        '町の交通を研究していて、留学生を案内した経験もある人に話を聞きます。中川さんは町の交通を研究していますが、案内の経験はありません。森さんも町の交通を研究していて、去年、留学生を案内しました。林さんも留学生を案内しましたが、研究しているのは川の魚です。',
        'まち の こうつう を けんきゅう して いて、りゅうがくせい を あんない した けいけん も ある ひと に はなし を ききます。なかがわさん は まち の こうつう を けんきゅう して います が、あんない の けいけん は ありません。もりさん も まち の こうつう を けんきゅう して いて、きょねん、りゅうがくせい を あんない しました。はやしさん も りゅうがくせい を あんない しました が、けんきゅう して いる の は かわ の さかな です。',
        'Panitia ingin mendengar dari orang yang meneliti transportasi kota dan pernah memandu mahasiswa asing. Nakagawa meneliti transportasi kota tetapi belum pernah memandu. Mori juga meneliti transportasi kota dan tahun lalu memandu mahasiswa asing. Hayashi pernah memandu mahasiswa asing, tetapi meneliti ikan sungai.',
        'Siapa yang memenuhi kedua syarat pembicara?', 'Mori.',
        ['Nakagawa.','Hayashi.','Nakagawa dan Hayashi.'],
        'Kedua syarat harus dipenuhi oleh orang yang sama. Mori meneliti transportasi kota dan pernah memandu mahasiswa asing. Nakagawa dan Hayashi masing-masing hanya memenuhi satu syarat.')
    ],
    listening: [
      task('bagi-tugas', 'Dua panitia membagi pekerjaan',
        '「会議のあと、案内を英語に翻訳してくれる？」「英語の案内はもうできたよ。まだないのはインドネシア語の案内だよ。」「そうか。じゃあ、私はインドネシア語の案内を作るね。英語の方は印刷してくれる？」「わかった。」',
        '「かいぎ の あと、あんない を えいご に ほんやく して くれる？」「えいご の あんない は もう できた よ。まだ ない の は いんどねしあご の あんない だ よ。」「そう か。じゃあ、わたし は いんどねしあご の あんない を つくる ね。えいご の ほう は いんさつ して くれる？」「わかった。」',
        '“Setelah rapat, bisa terjemahkan panduannya ke bahasa Inggris?” “Versi Inggris sudah jadi. Yang belum ada itu versi Indonesia.” “Oh, begitu. Kalau begitu aku yang membuat versi Indonesia. Bisa cetak yang bahasa Inggris?” “Baik.”',
        'Apa tugas orang yang terakhir menjawab “baik”?', 'Mencetak panduan bahasa Inggris yang sudah jadi.',
        ['Menerjemahkan panduan ke bahasa Inggris dari awal.','Membuat panduan bahasa Indonesia.','Mencetak panduan bahasa Indonesia yang sudah jadi.'],
        'もうできた berarti versi Inggris sudah jadi. Pembicara pertama mengambil tugas membuat versi Indonesia, lalu meminta lawan bicaranya mencetak versi Inggris.'),
      task('setelah-kuliah', 'Urutan kegiatan hari ini',
        '「午後の講義で新入生にも話してもらうの？」「講義の間は先生の話を聞くだけだよ。そのあと二人ずつで日本語の会話を練習するんだ。」「発音も練習するの？」「今日は会話だけ。発音の練習は来週だよ。」',
        '「ごご の こうぎ で しんにゅうせい に も はなして もらう の？」「こうぎ の あいだ は せんせい の はなし を きく だけ だ よ。その あと ふたりずつ で にほんご の かいわ を れんしゅう する んだ。」「はつおん も れんしゅう する の？」「きょう は かいわ だけ。はつおん の れんしゅう は らいしゅう だ よ。」',
        '“Apakah mahasiswa baru juga diminta berbicara dalam kuliah sore?” “Selama kuliah mereka hanya mendengarkan dosen. Setelah itu mereka berlatih percakapan bahasa Jepang berpasangan.” “Apa juga latihan pelafalan?” “Hari ini hanya percakapan. Latihan pelafalan minggu depan.”',
        'Apa yang dilakukan mahasiswa baru tepat setelah kuliah hari ini?', 'Berlatih percakapan bahasa Jepang berpasangan.',
        ['Berlatih pelafalan bersama dosen.','Berbicara bergantian di depan seluruh kelas.','Mendengarkan kuliah kedua tentang pelafalan.'],
        'そのあと memulai kegiatan setelah kuliah; 二人ずつ berarti berpasangan. Latihan pelafalan disebutkan untuk minggu depan.'),
      task('tujuan-panduan', 'Usul untuk panduan jalan',
        '「案内には、駅の近くのおいしい店も書こうか。」「でも、今回は駅から学校まで迷わずに来てもらうための案内だよ。店の紹介はその目的とあまり関係がないね。」「じゃあ、曲がる所の写真を入れるのはどう？」「それなら、道が分かりやすくなるね。そうしよう。」',
        '「あんない に は、えき の ちかく の おいしい みせ も かこう か。」「でも、こんかい は えき から がっこう まで まよわず に きて もらう ため の あんない だ よ。みせ の しょうかい は その もくてき と あまり かんけい が ない ね。」「じゃあ、まがる ところ の しゃしん を いれる の は どう？」「それなら、みち が わかりやすく なる ね。そう しよう。」',
        '“Bagaimana kalau panduannya juga menyebut tempat makan enak dekat stasiun?” “Tapi kali ini tujuannya agar orang bisa datang dari stasiun ke sekolah tanpa tersesat. Rekomendasi tempat makan kurang berkaitan dengan tujuan itu.” “Kalau begitu, bagaimana kalau kita masukkan foto tempat harus berbelok?” “Itu akan membuat jalannya lebih mudah dipahami. Ayo lakukan itu.”',
        'Usul mana yang disepakati dan mengapa?', 'Memasukkan foto tempat berbelok agar rute mudah diikuti.',
        ['Memasukkan foto tempat makan agar rute mudah diikuti.','Menulis rekomendasi tempat makan agar mahasiswa memilih makan siang.','Menghapus foto tempat berbelok karena tidak berkaitan dengan tujuan.'],
        '店の紹介 dianggap kurang terkait dengan tujuan panduan. Persetujuan そうしよう baru muncul setelah usul foto tempat berbelok, yang membantu pembaca menemukan jalan.')
    ]
  };
})();
