// Stage 10A-76. Original school notices. Dictionary evidence: docs/N4_SCHOOL_NOTICES.md.
(() => {
  'use strict';
  const level = window.TENKA_DATA?.jlpt?.N4;
  if (!level) return;
  const B = (symbol,name,number,meaning) => ({symbol,name,number,meaning});
  const roof = B('宀','うかんむり',40,'atap');
  function card(n,kanji,reading,onyomi,kunyomi,meaning,bushu,strokeCount,components,mnemonic,vocab,a,b,note,quizAvoid=[]) {
    return {id:'n4-k-'+n,kanji,reading,onyomi,kunyomi,meaning,bushu,strokeCount,components,mnemonic,
      words:vocab.map(([term,reading,meaning])=>({term,reading,meaning})),example:a[0],exampleReading:a[1],exampleMeaning:a[2],
      extraExample:b[0],extraExampleReading:b[1],extraExampleMeaning:b[2],note,quizAvoid,kanjiSource:'school-notices',category:'Pengumuman sekolah'};
  }
  const cards = [
    card(10,'教','おしえる・きょう',['キョウ'],['おしえる','おそわる'],'mengajar; memberi tahu',B('攵','のぶん',66,'bentuk kanan dari 攴'),11,['bagian kiri mirip 孝','攵 di kanan'],'Bayangkan guru di kanan menunjuk pelajaran untuk anak 子 di bagian kiri.',
      [['教える','おしえる','mengajar; memberi tahu'],['教室','きょうしつ','ruang kelas'],['教わる','おそわる','belajar dari seseorang']],
      ['先生に新しい教室の番号を教えてもらいました。','せんせい に あたらしい きょうしつ の ばんごう を おしえて もらいました。','Guru memberi tahu saya nomor ruang kelas yang baru.'],
      ['この字の読み方は兄に教わりました。','この じ の よみかた は あに に おそわりました。','Saya belajar cara membaca huruf ini dari kakak laki-laki saya.'],
      '教える dilihat dari sisi pemberi penjelasan; 教わる dari sisi orang yang belajar.', ['n5-v-19-verbs-b-031','n5-v-19-verbs-b-032','n4-k-18']),
    card(11,'室','しつ',['シツ'],[],'ruang; kamar',roof,9,['宀 di atas','至 di bawah'],'Bayangkan garis atap 宀 sebagai atap sebuah ruang; di bawahnya ada tanda 至 di pintu.',
      [['教室','きょうしつ','ruang kelas'],['職員室','しょくいんしつ','ruang staf atau guru'],['図書室','としょしつ','ruang perpustakaan']],
      ['昼休みには図書室で本が読めます。','ひるやすみ に は としょしつ で ほん が よめます。','Saat istirahat siang kita bisa membaca buku di ruang perpustakaan.'],
      ['先生は教室ではなく、職員室にいます。','せんせい は きょうしつ では なく、しょくいんしつ に います。','Guru berada di ruang guru, bukan di ruang kelas.'],
      'Pada ketiga papan ini, 室 dibaca しつ. Baca juga bagian sebelum 室 untuk mengetahui fungsi ruang.', ['n5-v-17-home-011']),
    card(12,'試','ためす・し',['シ'],['ためす'],'mencoba; menguji',B('言','ごんべん',149,'kata atau ujaran; 言 di kiri'),13,['言 di kiri','式 di kanan'],'Bayangkan 言 sebagai petunjuk lisan sebelum kamu mencoba cara yang ditulis di sebelah kanan.',
      [['試す','ためす','mencoba untuk mengecek'],['試験','しけん','ujian'],['試着','しちゃく','mencoba pakaian']],
      ['試験の前に、マイクを試してください。','しけん の まえ に、まいく を ためして ください。','Sebelum ujian, coba mikrofonnya.'],
      ['新しい制服はここで試着できます。','あたらしい せいふく は ここ で しちゃく できます。','Seragam baru boleh dicoba di sini.'],
      'Pada 試す, す adalah okurigana. 試験 adalah ujian, sedangkan 試着 khusus untuk mencoba pakaian.', ['n4-v-134','n4-k-13']),
    card(13,'験','けん',['ケン'],[],'uji; pengalaman (dalam kata majemuk)',B('馬','うまへん',187,'kuda; 馬 di kiri'),18,['馬 di kiri','bagian kanan berawal dengan bentuk seperti atap dan memiliki 口'],'Bayangkan kuda 馬 menunggu uji lari. Sesudah mencoba, penunggangnya punya pengalaman.',
      [['受験','じゅけん','mengikuti ujian'],['経験','けいけん','pengalaman'],['実験','じっけん','percobaan ilmiah']],
      ['受験番号を紙の表に書いてください。','じゅけんばんごう を かみ の おもて に かいて ください。','Tulis nomor peserta ujian di sisi depan kertas.'],
      ['理科の授業で水を使った実験をしました。','りか の じゅぎょう で みず を つかった じっけん を しました。','Dalam pelajaran sains kami melakukan percobaan menggunakan air.'],
      '験 dibaca けん pada ketiga contoh. 受験番号 adalah nomor peserta, bukan nilai ujian. Perhatikan っ kecil pada 実験.', ['n4-k-12','n4-v-134','n4-v-211']),
    card(14,'問','もん・とう',['モン'],['とう'],'bertanya; butir pertanyaan',B('口','くち',30,'mulut; indeks klasik'),11,['門 sebagai bingkai luar','口 di dalam'],'Bayangkan mulut 口 mengajukan pertanyaan dari balik gerbang 門.',
      [['質問','しつもん','pertanyaan; bertanya'],['問題','もんだい','soal; masalah'],['一問','いちもん','satu butir soal']],
      ['質問がある人は手を挙げてください。','しつもん が ある ひと は て を あげて ください。','Kalau ada pertanyaan, angkat tangan.'],
      ['最後の一問にはまだ答えていません。','さいご の いちもん に は まだ こたえて いません。','Saya belum menjawab soal yang terakhir.'],
      'Kamus berindeks klasik mencatat 問 di bawah 口. 門 tetap penting untuk mengenali bentuk; indeks Nelson justru memakai 門.', ['n4-k-15','n5-v-18-lesson-005','n5-v-18-lesson-006','n4-v-151','n4-v-171']),
    card(15,'題','だい',['ダイ'],[],'topik; judul; pokok soal',B('頁','おおがい',181,'kepala; 頁 di kanan'),18,['是 di kiri','頁 di kanan'],'Bayangkan 頁 sebagai kepala pembaca yang menoleh ke kiri untuk mencari judul karangan.',
      [['題名','だいめい','judul karya'],['宿題','しゅくだい','pekerjaan rumah'],['問題','もんだい','soal; masalah']],
      ['作文の一番上に題名を書きます。','さくぶん の いちばん うえ に だいめい を かきます。','Tulis judul di bagian paling atas karangan.'],
      ['今日の宿題は教科書の問題を二つ解くことです。','きょう の しゅくだい は きょうかしょ の もんだい を ふたつ とく こと です。','PR hari ini adalah mengerjakan dua soal dari buku pelajaran.'],
      '題名 meminta judul, 名前 meminta nama. Pada 問題, pelajari arti gabungannya; jangan terjemahkan tiap huruf secara terpisah.', ['n4-k-14','n5-v-18-lesson-006']),
    card(16,'答','こたえる・とう',['トウ'],['こたえる','こたえ'],'menjawab; jawaban',B('⺮','たけかんむり',118,'bambu; bentuk atas dari 竹'),12,['⺮ di atas','合 di bawah'],'Bayangkan dua potong bambu di atas disatukan seperti 合 saat kamu mencocokkan jawaban.',
      [['答える','こたえる','menjawab'],['答え','こたえ','jawaban'],['解答用紙','かいとうようし','lembar jawaban ujian']],
      ['質問に答える前に、少し考えました。','しつもん に こたえる まえ に、すこし かんがえました。','Saya berpikir sebentar sebelum menjawab pertanyaan.'],
      ['答えは問題用紙ではなく、解答用紙に書きます。','こたえ は もんだいようし では なく、かいとうようし に かきます。','Jawaban ditulis di lembar jawaban, bukan di lembar soal.'],
      '質問に答える memakai に untuk pertanyaan yang dijawab. 答え adalah kata benda, sedangkan 答える adalah kata kerja.', ['n5-v-18-lesson-007','n5-v-19-verbs-b-036','n4-v-194']),
    card(17,'紙','かみ・し',['シ'],['かみ'],'kertas',B('糸','いとへん',120,'benang; 糸 di kiri'),10,['糸 di kiri','氏 di kanan'],'Bayangkan benang 糸 mengikat setumpuk kertas yang diberi label 氏.',
      [['紙','かみ','kertas'],['用紙','ようし','lembar atau formulir untuk keperluan tertentu'],['手紙','てがみ','surat']],
      ['白い紙を一枚ずつ取ってください。','しろい かみ を いちまいずつ とって ください。','Silakan ambil masing-masing satu lembar kertas putih.'],
      ['申し込み用紙は受付の箱に入れてください。','もうしこみようし は うけつけ の はこ に いれて ください。','Masukkan formulir pendaftaran ke kotak di meja penerima tamu.'],
      '紙 dibaca かみ bila berdiri sendiri, がみ pada 手紙, dan し pada 用紙. Cari kata di depan 用紙 untuk mengetahui jenis lembar yang dimaksud.', ['n5-v-17-items-008']),
    card(18,'習','ならう・しゅう',['シュウ'],['ならう'],'belajar dari pengajar; berlatih',B('羽','はね',124,'sayap; 羽 di atas'),11,['羽 di atas','白 di bawah'],'Bayangkan sayap 羽 berulang kali berlatih di atas tanda putih 白.',
      [['習う','ならう','belajar dari seseorang'],['予習','よしゅう','belajar sebelum pelajaran'],['復習','ふくしゅう','mengulang setelah pelajaran']],
      ['習った漢字を家でもう一度書きました。','ならった かんじ を いえ で もう いちど かきました。','Di rumah saya menulis lagi kanji yang sudah dipelajari.'],
      ['明日の予習の前に、今日の復習をします。','あした の よしゅう の まえ に、きょう の ふくしゅう を します。','Sebelum mempersiapkan pelajaran besok, saya mengulang pelajaran hari ini.'],
      '先生に習う berarti belajar dari guru; 先生が教える berarti guru yang mengajarkan. 予習 dan 復習 menunjukkan urutan belajar yang berbeda.', ['n4-k-10','n5-v-19-verbs-b-032','n5-v-22-gaps-014']),
    card(19,'写','うつす・しゃ',['シャ'],['うつす','うつる'],'menyalin; merekam gambar',B('冖','わかんむり',14,'penutup; bentuk atas'),5,['冖 di atas','与 di bawah'],'Bayangkan penutup 冖 menaungi kertas kedua saat kamu menyalin bentuk 与.',
      [['写す','うつす','menyalin; memotret'],['写る','うつる','tampak atau terekam dalam gambar'],['写真','しゃしん','foto']],
      ['黒板の予定をノートに写してください。','こくばん の よてい を のーと に うつして ください。','Salin jadwal di papan tulis ke buku catatan.'],
      ['この写真には学校の入口が写っています。','この しゃしん に は がっこう の いりぐち が うつって います。','Pintu masuk sekolah tampak di foto ini.'],
      '予定を写す berarti menyalin jadwal itu. 写真に写る menjelaskan apa yang tampak dalam foto. Untuk memotret, 写真を撮る juga lazim.', ['n4-v-174','n4-v-173'])
  ];
  for (const c of cards) if (!level.kanji.some(k=>k.id===c.id)) level.kanji.push(c);
  const task = (id,title,jp,kana,idn,question,correct,wrong,why) => ({id,title,jp,kana,idn,question,correct,wrong,why});
  window.TENKA_N4_SCHOOL = {
    id:'pengumuman-sekolah',title:'Membaca pengumuman sekolah',intro:'Temukan ruang ujianmu, pilih lembar yang benar, dan ikuti instruksi belajar dari guru.',
    cardsLabel:'Pelajari kanji pengumuman sekolah',deckHint:'untuk membaca petunjuk kelas dan ujian',
    readingLabel:'Baca papan pengumuman',listeningLabel:'Simak petunjuk guru',
    kanji:cards.map(c=>c.id),vocab:['n4-v-134','n4-v-32','n4-v-33','n4-v-174'],
    reading:[
      task('ruang-ujian','Papan ruang ujian','読む試験：受験番号101～120は第一教室、121～140は第三教室です。聞く試験だけは番号に関係なく、全員第二教室に集まってください。',
        'よむ しけん：じゅけんばんごう ひゃくいち から ひゃくにじゅう は だいいちきょうしつ、ひゃくにじゅういち から ひゃくよんじゅう は だいさんきょうしつ です。きく しけん だけ は ばんごう に かんけい なく、ぜんいん だいにきょうしつ に あつまって ください。',
        'Ujian membaca: nomor 101–120 di ruang kelas 1, nomor 121–140 di ruang kelas 3. Khusus ujian menyimak, semua peserta berkumpul di ruang kelas 2 berapa pun nomornya.',
        'Nomor pesertamu 121. Ke ruang mana untuk masing-masing ujian?','Membaca: ruang 3; menyimak: ruang 2.',['Membaca: ruang 1; menyimak: ruang 2.','Membaca: ruang 3; menyimak: ruang 3.','Membaca: ruang 2; menyimak: ruang 3.'],
        '121 adalah nomor pertama pada rentang untuk 第三教室. Aturan 聞く試験だけ berlaku khusus saat menyimak: 全員 berarti semua peserta ke ruang 2.'),
      task('dua-lembar','Petunjuk di meja','解答用紙の表には受験番号を書いてください。名前を書くのは同じ紙の裏です。問題用紙には、名前も番号も書かないでください。',
        'かいとうようし の おもて に は じゅけんばんごう を かいて ください。なまえ を かく の は おなじ かみ の うら です。もんだいようし に は、なまえ も ばんごう も かかないで ください。',
        'Tulis nomor peserta di sisi depan lembar jawaban. Nama ditulis di belakang lembar yang sama. Jangan tulis nama maupun nomor di lembar soal.',
        'Nomor sudah tertulis di depan lembar jawaban. Di mana nama harus ditulis?','Di belakang lembar jawaban.',['Di depan lembar jawaban, di samping nomor.','Di belakang lembar soal.','Di depan lembar soal.'],
        '同じ紙 merujuk ke 解答用紙. 裏 adalah sisi belakang. 問題用紙 ialah lembar lain yang tidak boleh diberi nama atau nomor.'),
      task('pr-kamis','Catatan untuk Kamis','木曜日までの宿題：第五課で答えを間違えた問題だけ、もう一度解いてください。第六課は次の授業で習います。予習は新しい言葉を読むだけで、答えを書く必要はありません。',
        'もくようび まで の しゅくだい：だいごか で こたえ を まちがえた もんだい だけ、もう いちど といて ください。だいろっか は つぎ の じゅぎょう で ならいます。よしゅう は あたらしい ことば を よむ だけ で、こたえ を かく ひつよう は ありません。',
        'PR paling lambat Kamis: kerjakan lagi hanya soal bab 5 yang salah dijawab. Bab 6 akan dipelajari di kelas berikutnya. Untuk persiapan cukup baca kata-kata barunya, tanpa menulis jawaban.',
        'Tugas mana yang sesuai untuk kedua bab?','Ulangi soal bab 5 yang salah dan baca kata baru bab 6.',['Ulangi semua soal bab 5 dan tulis jawaban bab 6.','Baca kata baru bab 5 dan ulangi soal yang salah di bab 6.','Kerjakan semua soal di kedua bab.'],
        'だけ membatasi soal bab 5 pada yang salah. Untuk bab 6, 読むだけ meminta membaca saja dan 書く必要はありません berarti tidak perlu menulis.')
    ],
    listening:[
      task('halaman-kosong','Sebelum mulai mengerjakan','「先生、私の問題用紙は二ページ目が白いです。」「そこにも問題がありますよ。新しい用紙を持っていきますから、手を挙げたまま待っていてください。まだ書き始めないでくださいね。」',
        '「せんせい、わたし の もんだいようし は にぺーじめ が しろい です。」「そこ に も もんだい が あります よ。あたらしい ようし を もって いきます から、て を あげた まま まって いて ください。まだ かきはじめないで ください ね。」',
        '“Bu/Pak, halaman kedua lembar soal saya kosong.” “Di situ juga seharusnya ada soal. Saya akan membawakan lembar baru. Tunggu dengan tangan tetap terangkat. Jangan mulai menulis dulu, ya.”',
        'Apa yang harus dilakukan peserta sekarang?','Menunggu lembar baru dengan tangan tetap terangkat.',['Mengambil lembar sendiri di depan kelas.','Mulai mengerjakan halaman pertama.','Menulis jawaban di halaman kosong.'],
        'Guru yang akan membawakan lembar baru. 手を挙げたまま berarti tetap mengangkat tangan; まだ menegaskan bahwa belum waktunya mulai menulis.'),
      task('salin-tugas','Pesan sebelum pulang','「黒板の写真を撮ってもいいですか。」「今日は写真ではなく、ノートに写してください。全部ではありません。左の例は写さなくていいです。右の宿題の題名だけお願いします。」',
        '「こくばん の しゃしん を とっても いい です か。」「きょう は しゃしん では なく、のーと に うつして ください。ぜんぶ では ありません。ひだり の れい は うつさなくて いい です。みぎ の しゅくだい の だいめい だけ おねがい します。」',
        '“Bolehkah saya memotret papan?” “Hari ini salin ke buku catatan, jangan difoto. Tidak semuanya. Contoh di kiri tidak perlu disalin. Cukup judul PR yang di kanan.”',
        'Apa yang harus ada di buku catatan?','Hanya judul PR dari sisi kanan papan.',['Foto seluruh papan.','Contoh di kiri dan judul di kanan.','Hanya contoh dari sisi kiri papan.'],
        '写す di sini berarti menyalin ke ノート. Yang diminta ialah 右の宿題の題名だけ; contoh di kiri sengaja dikecualikan.'),
      task('tanya-guru','Memilih tempat bertanya','「昨日の宿題の答えについて質問があります。先生は今どこですか。」「今は職員室です。でも宿題の質問は、授業のあとで教室で聞いてください。次の試験の申し込みなら、今ここでできますよ。」「宿題のことなので、授業のあとにします。」',
        '「きのう の しゅくだい の こたえ に ついて しつもん が あります。せんせい は いま どこ です か。」「いま は しょくいんしつ です。でも しゅくだい の しつもん は、じゅぎょう の あと で きょうしつ で きいて ください。つぎ の しけん の もうしこみ なら、いま ここ で できます よ。」「しゅくだい の こと な ので、じゅぎょう の あと に します。」',
        '“Saya ingin bertanya tentang jawaban PR kemarin. Guru ada di mana sekarang?” “Sekarang di ruang guru. Tetapi tanyakan soal PR di ruang kelas setelah pelajaran. Kalau mau mendaftar ujian berikutnya, bisa di sini sekarang.” “Karena ini soal PR, saya akan bertanya setelah pelajaran.”',
        'Apa yang akhirnya dipilih siswa?','Bertanya tentang PR di ruang kelas setelah pelajaran.',['Langsung ke ruang guru untuk membahas PR.','Mendaftar ujian sekarang di loket.','Menunggu di ruang guru setelah pelajaran.'],
        '職員室 hanya menyebut lokasi guru saat ini. Untuk pertanyaan tentang PR, instruksinya 授業のあとで教室で. Tawaran pendaftaran ujian tidak dipakai.')
    ]
  };
})();
