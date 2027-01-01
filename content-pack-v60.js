// Stage 10A-80: what a score, an announcement and a teammate's words actually tell you.
(() => {
  'use strict';
  const level = window.TENKA_DATA?.jlpt?.N4;
  if (!level) return;
  function word(n,term,reading,meaning,a,b,note,quizAvoid=[]) {
    return {id:'n4-v-'+n,term,reading,meaning,category:'Hari olahraga',
      example:a[0],exampleReading:a[1],exampleMeaning:a[2],
      extraExample:b[0],extraExampleReading:b[1],extraExampleMeaning:b[2],note,quizAvoid};
  }
  const cards = [
    word(240,'競争','きょうそう','persaingan atau kegiatan berlomba untuk mengungguli yang lain',
      ['庭で、どちらが多くの落ち葉を集められるか、弟と競争しました。','にわ で、どちら が おおく の おちば を あつめられる か、おとうと と きょうそう しました。','Di halaman, saya berlomba dengan adik laki-laki saya untuk melihat siapa yang bisa mengumpulkan lebih banyak daun gugur.'],
      ['この二つの店は、同じ町で長い間競争してきました。','この ふたつ の みせ は、おなじ まち で ながい あいだ きょうそう して きました。','Kedua toko ini sudah lama bersaing di kota yang sama.'],
      '相手と競争する: bersaing dengan seseorang. 競争 bisa mengenai kecepatan, jumlah, atau penjualan. 試合 menyebut pertandingan tertentu, sedangkan 競争 juga bisa berlangsung tanpa satu pertandingan resmi.', ['n4-v-132']),
    word(241,'勝つ','かつ','menang atau mengalahkan lawan dalam pertandingan',
      ['昨日、卓球で初めて兄に勝ちました。','きのう、たっきゅう で はじめて あに に かちました。','Kemarin untuk pertama kalinya saya menang melawan kakak laki-laki saya dalam tenis meja.'],
      ['次の試合に勝てば、日曜日もこの体育館で試合ができます。','つぎ の しあい に かてば、にちようび も この たいいくかん で しあい が できます。','Kalau menang dalam pertandingan berikutnya, kami bisa bertanding lagi di gedung olahraga ini pada hari Minggu.'],
      'Dalam 兄に勝つ, 兄 adalah lawan yang dikalahkan. Dalam 試合に勝つ, 試合 adalah pertandingan yang dimenangi. Bentuk lampau 勝った dibaca かった; perhatikan konteks karena 買った juga berbunyi かった.'),
    word(242,'負ける','まける','kalah dari lawan atau mengalami kekalahan dalam pertandingan',
      ['赤組は最後の試合で白組に一点差で負けました。','あかぐみ は さいご の しあい で しろぐみ に いってんさ で まけました。','Tim merah kalah satu poin dari tim putih pada pertandingan terakhir.'],
      ['一度負けても、もう一度やってみたいです。','いちど まけても、もう いちど やって みたい です。','Walaupun sudah kalah sekali, saya ingin mencobanya lagi.'],
      '赤組が白組に負けた: yang kalah adalah 赤組, bukan 白組. Jika sudut pandangnya dibalik, 白組が赤組に勝った menyatakan hasil yang sama.'),
    word(243,'増える','ふえる','bertambah jumlahnya',
      ['今年の運動会では、参加者が去年より十人増えました。','ことし の うんどうかい で は、さんかしゃ が きょねん より じゅうにん ふえました。','Tahun ini peserta hari olahraga bertambah sepuluh orang dibanding tahun lalu.'],
      ['新しい駅ができてから、この店のお客さんが増えています。','あたらしい えき が できて から、この みせ の おきゃくさん が ふえて います。','Sejak ada stasiun baru, pelanggan toko ini semakin banyak.'],
      '人が増える menyatakan jumlah orang bertambah. 参加者が十人増えた berarti bertambah sepuluh orang; 十人に増えた berarti jumlah akhirnya sepuluh. 増やす dipakai bila seseorang menambah jumlahnya.'),
    word(244,'褒める','ほめる','memuji seseorang atas sikap atau hasil kerjanya',
      ['先生は、転んだ友だちを助けた子を褒めました。','せんせい は、ころんだ ともだち を たすけた こ を ほめました。','Guru memuji anak yang menolong temannya yang jatuh.'],
      ['父に「最後までよく走ったね」と褒められて、うれしかったです。','ちち に「さいご まで よく はしった ね」と ほめられて、うれしかった です。','Saya senang dipuji ayah: “Kamu hebat, bisa berlari sampai akhir.”'],
      '先生が選手を褒めた: guru memuji atlet. 選手が先生に褒められた menceritakan hal yang sama dari sisi atlet. Orang yang dipuji belum tentu menang.'),
    word(245,'祈る','いのる','berdoa atau menyampaikan harapan yang sungguh-sungguh',
      ['妹は、試合に出る姉のために勝利を祈りました。','いもうと は、しあい に でる あね の ため に しょうり を いのりました。','Adik perempuan saya berdoa agar kakak perempuan saya menang dalam pertandingan.'],
      ['明日の運動会で雨が降りませんようにと祈っています。','あした の うんどうかい で あめ が ふりません よう に と いのって います。','Saya berharap sungguh-sungguh agar besok tidak hujan saat hari olahraga.'],
      '勝利を祈る mengungkapkan harapan untuk menang. 勝った melaporkan hasil yang sudah terjadi. Dari ～ようにと祈った saja, hasil akhirnya belum bisa diketahui.'),
    word(246,'怪我','けが','cedera atau luka akibat suatu kejadian',
      ['練習中に足をけがしたので、今日は走りません。','れんしゅうちゅう に あし を けが した ので、きょう は はしりません。','Karena kaki saya cedera saat latihan, hari ini saya tidak ikut berlari.'],
      ['自転車が倒れましたが、誰もけがをしませんでした。','じてんしゃ が たおれました が、だれ も けが を しませんでした。','Sepedanya jatuh, tetapi tidak ada yang terluka.'],
      'Sering ditulis けが. けがをする berarti mengalami cedera; 足をけがする menyebut bagian yang cedera. 痛い menyatakan rasa sakit, sedangkan けが menyebut cederanya.', ['n5-v-19-feelings-013','n5-v-22-gaps-001']),
    word(247,'喧嘩','けんか','pertengkaran atau perkelahian',
      ['ボールを誰が使うかで、弟とけんかをしました。','ぼーる を だれ が つかう か で、おとうと と けんか を しました。','Saya bertengkar dengan adik laki-laki saya soal siapa yang boleh memakai bola.'],
      ['二人はけんかをした後で、お互いに「ごめんね」と言いました。','ふたり は けんか を した あと で、おたがい に「ごめん ね」と いいました。','Setelah bertengkar, keduanya saling meminta maaf.'],
      'Sering ditulis けんか. 友だちとけんかする berarti bertengkar dengan teman; bisa hanya adu mulut. Berkompetisi dengan tertib adalah 競争する, tidak otomatis けんかする.')
  ];
  for (const c of cards) if (!level.vocab.some(v=>v.id===c.id)) level.vocab.push(c);
  const task=(id,title,jp,kana,idn,question,correct,wrong,why)=>({id,title,jp,kana,idn,question,correct,wrong,why});
  window.TENKA_N4_SPORTS_DAY = {
    id:'hasil-lomba',title:'Membaca hasil lomba sekolah',
    intro:'Baca papan skor dan jadwal start, lalu simak panitia dan teman satu tim. Bedakan pemenang, orang yang dipuji, dan tim yang baru diharapkan menang.',
    cardsLabel:'Pelajari kosakata lomba',deckHint:'untuk memahami lawan, skor, dan sikap peserta',
    readingLabel:'Baca papan hasil dan jadwal lomba',listeningLabel:'Simak percakapan hari olahraga',
    vocab:[...cards.map(v=>v.id),'n4-v-132','n4-v-201','n4-v-234'],
    reading:[
      task('papan-poin','Papan skor sebelum dan sesudah laga',
        '最後の試合の前：赤組12点、白組10点。試合に勝った組には3点を足します。負けた組の点は変わりません。最後の試合では、赤組が白組に負けました。二つの組の合計を比べて、点が多い組に旗を渡してください。',
        'さいご の しあい の まえ：あかぐみ じゅうにてん、しろぐみ じゅってん。しあい に かった くみ に は さんてん を たします。まけた くみ の てん は かわりません。さいご の しあい で は、あかぐみ が しろぐみ に まけました。ふたつ の くみ の ごうけい を くらべて、てん が おおい くみ に はた を わたして ください。',
        'Sebelum laga terakhir: tim merah 12 poin, tim putih 10 poin. Tambahkan 3 poin untuk tim yang menang. Poin tim yang kalah tidak berubah. Pada laga terakhir tim merah kalah dari tim putih. Bandingkan total kedua tim dan berikan bendera kepada tim dengan poin lebih banyak.',
        'Kepada tim mana bendera diberikan, dan berapa skor akhir tim itu?',
        'Tim putih, 13 poin.',['Tim merah, 15 poin.','Tim merah, 12 poin.','Tim putih, 10 poin.'],
        'Dalam 赤組が白組に負けました, tim merah yang kalah. Merah tetap mendapat total 12; putih mendapat 10 + 3 = 13. Karena 13 lebih besar dari 12, bendera menjadi milik tim putih.'),
      task('giliran-start','Pengumuman untuk pelari pagi',
        '午前のレースに出る人が8人から12人に増えました。1組4人で、全員が1回ずつ走ります。1組目は10時にスタートし、その後は5分ごとに次の組がスタートします。',
        'ごぜん の れーす に でる ひと が はちにん から じゅうににん に ふえました。ひとくみ よにん で、ぜんいん が いっかい ずつ はしります。ひとくみめ は じゅうじ に すたーと し、その あと は ごふん ごと に つぎ の くみ が すたーと します。',
        'Jumlah peserta lomba pagi bertambah dari 8 menjadi 12 orang. Setiap kelompok berisi 4 orang dan semuanya berlari satu kali. Kelompok pertama mulai pukul 10.00; setelah itu kelompok berikutnya mulai setiap 5 menit.',
        'Rina berada di kelompok terakhir. Pukul berapa kelompoknya mulai?',
        'Pukul 10.10.',['Pukul 10.00.','Pukul 10.05.','Pukul 10.15.'],
        '12人に増えた berarti jumlah akhirnya 12 orang. Dengan empat orang per kelompok ada tiga kelompok. Kelompok pertama sudah mulai pada 10.00, jadi kelompok ketiga mulai dua selang lima menit kemudian.'),
      task('pesan-sebelum-lomba','Catatan di belakang foto',
        '写真の裏のメモ：「日曜の朝、妹と競争する前に、弟が私に『お姉ちゃん、勝てるように祈ってるよ』と言ってくれた。スタートの線に妹と並んだとき、父がこの写真を撮った。」',
        'しゃしん の うら の めも：「にちよう の あさ、いもうと と きょうそう する まえ に、おとうと が わたし に『おねえちゃん、かてる よう に いのってる よ』と いって くれた。すたーと の せん に いもうと と ならんだ とき、ちち が この しゃしん を とった。」',
        'Catatan di belakang foto: “Minggu pagi, sebelum aku berlomba melawan adik perempuanku, adik laki-lakiku berkata kepadaku, ‘Kak, aku berdoa supaya Kakak menang.’ Saat aku dan adik perempuanku berdiri berjajar di garis start, ayah mengambil foto ini.”',
        'Apa yang dapat dipastikan dari catatan itu?',
        'Adik laki-laki mendoakan penulis sebelum lomba; siapa yang menang belum diketahui.',
        ['Penulis menang melawan adik perempuannya; foto diambil sesudah lomba.','Adik laki-laki ikut berlomba melawan penulis dan berhasil menang.','Ayah mendoakan adik perempuan; foto menunjukkan pemenangnya.'],
        '妹と競争する menyebut lawan penulis. Yang berbicara kepada penulis adalah 弟. Ucapan 勝てるように祈ってるよ adalah doa supaya kakaknya menang. Foto di garis start tidak menunjukkan hasil lomba.')
    ],
    listening:[
      task('tugas-garis-akhir','Perubahan tugas pagi ini',
        '「放送で、リレーの人は入口に集まってくださいって。ユキさんも行く？」「今日は足にけがをしていて、私は走らないの。代わりにゴールで水を渡すから、そこに行くよ。入口にはミキさんが行くよ。」',
        '「ほうそう で、りれー の ひと は いりぐち に あつまって ください って。ゆきさん も いく？」「きょう は あし に けが を して いて、わたし は はしらない の。かわり に ごーる で みず を わたす から、そこ に いく よ。いりぐち に は みきさん が いく よ。」',
        '“Tadi ada pengumuman supaya pelari estafet berkumpul di pintu masuk. Yuki juga ke sana?” “Hari ini kakiku cedera, jadi aku tidak berlari. Sebagai gantinya aku membagikan air di garis akhir, jadi aku ke sana. Miki yang pergi ke pintu masuk.”',
        'Ke mana Yuki pergi, dan untuk apa?',
        'Ke garis akhir untuk membagikan air.',['Ke pintu masuk untuk membagikan air.','Ke garis akhir untuk ikut estafet.','Ke pintu masuk untuk menunggu giliran berlari.'],
        'Pengumuman di awal ditujukan kepada pelari. Yuki mengatakan 私は走らない dan mengganti tugasnya dengan ゴールで水を渡す. Yang ke pintu masuk adalah Miki.'),
      task('pujian-pelatih','Sesudah estafet',
        '「先生がケン君を褒めていたね。あのチームが勝ったから？」「ううん、ケン君のチームは二番だったよ。バトンを落とした友だちに『大丈夫、最後まで一緒に頑張ろう』と言ったのを、先生が聞いていたんだ。」',
        '「せんせい が けんくん を ほめて いた ね。あの ちーむ が かった から？」「ううん、けんくん の ちーむ は にばん だった よ。ばとん を おとした ともだち に『だいじょうぶ、さいご まで いっしょ に がんばろう』と いった の を、せんせい が きいて いた ん だ。」',
        '“Guru memuji Ken, ya. Karena timnya menang?” “Bukan, tim Ken nomor dua. Guru mendengar Ken berkata kepada teman yang menjatuhkan tongkat, ‘Tidak apa-apa, ayo kita berusaha bersama sampai akhir.’”',
        'Mengapa guru memuji Ken?',
        'Karena Ken menyemangati temannya setelah tongkat estafet terjatuh.',
        ['Karena Ken membawa timnya menjadi juara pertama.','Karena Ken menemukan tongkat yang hilang sebelum lomba.','Karena Ken berhasil mendahului pelari kedua.'],
        'ううん menyangkal dugaan bahwa tim Ken menang. Guru mendengar ucapannya kepada teman yang menjatuhkan tongkat. Pujian itu untuk sikap Ken.'),
      task('dua-pencatat','Di meja pencatat hasil',
        '「さっき、二人は試合の点のことでけんかをしていたの？」「二人が書いた点は同じだったよ。ペンが一本しかなくて、どちらが先に使うかでけんかになったんだ。私がもう一本持ってきたら、二人とも『ごめんね』って言ったよ。」',
        '「さっき、ふたり は しあい の てん の こと で けんか を して いた の？」「ふたり が かいた てん は おなじ だった よ。ぺん が いっぽん しか なくて、どちら が さき に つかう か で けんか に なった ん だ。わたし が もう いっぽん もって きたら、ふたり とも『ごめん ね』って いった よ。」',
        '“Tadi mereka bertengkar soal skor pertandingan?” “Skor yang mereka tulis sama, kok. Penanya cuma satu, jadi mereka bertengkar soal siapa yang memakainya lebih dulu. Setelah aku membawakan satu pena lagi, keduanya saling meminta maaf.”',
        'Apa penyebab pertengkaran kedua pencatat?',
        'Mereka ingin memakai satu-satunya pena lebih dulu.',
        ['Mereka mencatat skor pertandingan yang berbeda.','Mereka berebut menjadi pelari pertama.','Mereka kehilangan kedua pena setelah pertandingan.'],
        'Pertanyaan pertama hanya dugaan. ～しかなくて menunjukkan keterbatasannya: hanya ada satu pena. どちらが先に使うか menyebut hal yang mereka perselisihkan.')
    ]
  };
})();
