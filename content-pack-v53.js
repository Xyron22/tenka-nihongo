// Stage 10A-73: original community-centre dialogues and notices.
(() => {
'use strict';
const level=window.TENKA_DATA?.jlpt?.N4;
if(!level)return;
function card(n,term,reading,meaning,first,second,note,quizAvoid=[]){
  return {id:'n4-v-'+n,term,reading,meaning,category:'Layanan di pusat kegiatan warga',
    example:first[0],exampleReading:first[1],exampleMeaning:first[2],
    extraExample:second[0],extraExampleReading:second[1],extraExampleMeaning:second[2],note,quizAvoid};
}
const cards=[
  card(192,'注意','ちゅうい','perhatian; berhati-hati terhadap sesuatu',
    ['入口の段差に注意してください。','いりぐち の だんさ に ちゅうい して ください。','Hati-hati, ada perbedaan tinggi lantai di pintu masuk.'],
    ['後ろから来る自転車に注意しましょう。','うしろ から くる じてんしゃ に ちゅうい しましょう。','Mari berhati-hati terhadap sepeda yang datang dari belakang.'],
    'Dalam 段差に注意する, に menandai hal yang perlu diwaspadai. 注意 juga bisa berarti teguran; pada pengumuman di sini maksudnya agar pembaca berhati-hati.'),
  card(193,'拾う','ひろう','memungut benda yang terjatuh',
    ['廊下で鍵を拾って、受付に届けました。','ろうか で かぎ を ひろって、うけつけ に とどけました。','Saya memungut kunci di lorong lalu menyerahkannya ke loket.'],
    ['床に落ちた切符を拾いました。','ゆか に おちた きっぷ を ひろいました。','Saya memungut tiket yang jatuh ke lantai.'],
    '拾う menyebut tindakan mengambil benda yang jatuh atau tercecer. 見つかる hanya menyatakan benda ditemukan; 届ける menyebut pengantaran setelahnya. Bentuk て dari 拾う adalah 拾って.'),
  card(194,'返事','へんじ','balasan; menjawab panggilan atau pesan',
    ['予約についてメールを送りましたが、まだ返事が来ません。','よやく に ついて めーる を おくりました が、まだ へんじ が きません。','Saya sudah mengirim surel tentang reservasi, tetapi belum menerima balasan.'],
    ['名前を呼ばれたら、「はい」と返事をしてください。','なまえ を よばれたら、「はい」と へんじ を して ください。','Saat namamu dipanggil, jawablah “ya”.'],
    '返事 adalah tanggapan terhadap panggilan, pertanyaan atau pesan. 連絡 lebih luas: seseorang dapat menghubungi lebih dulu, sebelum ada sesuatu untuk dibalas.',['n4-v-119']),
  card(195,'準備','じゅんび','persiapan; menyiapkan sesuatu sebelum kegiatan',
    ['部屋の準備ができたら、受付に電話してください。','へや の じゅんび が できたら、うけつけ に でんわ して ください。','Setelah ruangan siap, teleponlah loket.'],
    ['説明会の前に、資料を十人分準備しました。','せつめいかい の まえ に、しりょう を じゅうにんぶん じゅんび しました。','Sebelum pertemuan penjelasan, saya menyiapkan bahan untuk sepuluh orang.'],
    '準備ができた berarti persiapan sudah selesai. Dalam 資料を準備する, を menandai yang disiapkan. 用意 sering juga cocok untuk menyiapkan perlengkapan; keduanya tidak selalu dapat dibedakan hanya dari terjemahan.',['n4-v-178']),
  card(196,'故障','こしょう','gangguan fungsi; mesin atau alat tidak bekerja',
    ['コピー機は故障中です。受付のコピー機を使ってください。','こぴーき は こしょうちゅう です。うけつけ の こぴーき を つかって ください。','Mesin fotokopi ini sedang rusak. Gunakan mesin fotokopi di loket.'],
    ['エアコンが故障して、冷たい風が出なくなりました。','えあこん が こしょう して、つめたい かぜ が でなく なりました。','AC rusak dan tidak lagi mengeluarkan udara dingin.'],
    '故障する berfokus pada fungsi alat atau mesin. 故障中 pada papan berarti alat sedang tidak berfungsi. Kotak kardus yang rusak biasanya dijelaskan dengan 壊れる, bukan 故障する.',['n4-v-197']),
  card(197,'壊れる','こわれる','menjadi rusak (benda sebagai subjek)',
    ['箱のふたが壊れて、閉まらなくなりました。','はこ の ふた が こわれて、しまらなく なりました。','Tutup kotaknya rusak dan tidak bisa ditutup lagi.'],
    ['この椅子は足が壊れているので、使わないでください。','この いす は あし が こわれて いる ので、つかわないで ください。','Jangan gunakan kursi ini karena kakinya rusak.'],
    '椅子が壊れる menerangkan apa yang terjadi pada kursi tanpa menyebut siapa penyebabnya. 椅子を壊す menyebut tindakan yang menyebabkan kerusakan.',['n4-v-198','n4-v-164']),
  card(198,'壊す','こわす','merusakkan benda (ada penyebab yang bertindak)',
    ['引き出しを強く引いて、取っ手を壊してしまいました。','ひきだし を つよく ひいて、とって を こわして しまいました。','Saya menarik laci terlalu keras sehingga tanpa sengaja merusak gagangnya.'],
    ['子どもが紙の家を壊して、新しい家を作りました。','こども が かみ の いえ を こわして、あたらしい いえ を つくりました。','Anak itu membongkar rumah kertasnya lalu membuat rumah baru.'],
    '取っ手を壊す menunjukkan bahwa tindakan seseorang merusakkan gagang. Tindakan itu dapat disengaja atau tidak. 取っ手が壊れる hanya menggambarkan perubahan pada gagangnya.',['n4-v-196','n4-v-197']),
  card(199,'間違える','まちがえる','keliru memilih, menyebutkan, atau mengisi sesuatu',
    ['部屋の番号を間違えて、隣の部屋に入りました。','へや の ばんごう を まちがえて、となり の へや に はいりました。','Saya salah nomor ruangan dan masuk ke ruangan sebelah.'],
    ['申込書に電話番号を間違えて書いてしまいました。','もうしこみしょ に でんわばんごう を まちがえて かいて しまいました。','Saya salah menuliskan nomor telepon di formulir pendaftaran.'],
    '番号を間違える berarti keliru mengenai nomornya. 間違えて書く menerangkan bahwa sesuatu salah ditulis; 書き直す adalah menulisnya kembali untuk memperbaiki.')
];
for(const c of cards)if(!level.vocab.some(x=>x.id===c.id))level.vocab.push(c);

function task(id,title,jp,kana,idn,question,correct,wrong,why){return{id,title,jp,kana,idn,question,correct,wrong,why};}
window.TENKA_N4_COUNTER={
  id:'loket-warga',title:'Di loket pusat kegiatan warga',
  intro:'Pahami pesan di loket: cek apakah reservasi sudah pasti, laporkan barang temuan, dan tentukan apa yang perlu dibawa.',
  cardsLabel:'Pelajari kosakata loket',deckHint:'untuk bertanya dan menanggapi petugas',
  readingLabel:'Baca pemberitahuan di loket',listeningLabel:'Simak percakapan di loket',
  vocab:[...cards.map(c=>c.id),'n4-v-154','n4-v-179','n4-v-119','n4-v-85'],
  reading:[
    task('loker','Catatan tentang loker',
      '一階のロッカーは故障中です。荷物が小さい人は、二階のロッカーを使ってください。大きい荷物は二階のロッカーに入りません。今日だけ、受付でお預かりします。',
      'いっかい の ろっかー は こしょうちゅう です。にもつ が ちいさい ひと は、にかい の ろっかー を つかって ください。おおきい にもつ は にかい の ろっかー に はいりません。きょう だけ、うけつけ で おあずかり します。',
      'Loker lantai satu sedang rusak. Pengunjung dengan barang kecil dapat menggunakan loker lantai dua. Barang besar tidak muat di sana. Khusus hari ini, loket menerima titipan barang besar.',
      'Hari ini kamu datang dengan koper besar. Di mana kamu bisa menitipkannya?',
      'Di loket.',['Di loker lantai satu.','Di loker lantai dua.','Di tangga menuju lantai dua.'],
      '故障中 menutup pilihan lantai satu. 大きい荷物は…入りません menyingkirkan loker lantai dua untuk koper besar. 受付でお預かりします menawarkan tempat titip hari ini.'),
    task('konfirmasi','Petunjuk reservasi ruangan',
      '部屋を使いたい方は、希望の日をメールでお知らせください。メールを送っただけでは、まだ予約はできていません。受付から「部屋が決まりました」という返事が来たら、予約ができたことになります。',
      'へや を つかいたい かた は、きぼう の ひ を めーる で おしらせ ください。めーる を おくった だけ では、まだ よやく は できて いません。うけつけ から「へや が きまりました」と いう へんじ が きたら、よやく が できた こと に なります。',
      'Kirim tanggal yang diinginkan melalui surel. Mengirim surel saja belum berarti mendapat reservasi. Reservasi menjadi pasti setelah loket membalas bahwa ruangannya telah ditetapkan.',
      'Kapan kamu tahu reservasi ruanganmu sudah pasti?',
      'Saat loket membalas bahwa ruangannya sudah ditetapkan.',['Saat kamu memilih tanggal.','Saat kamu mengirim permintaan pertama.','Saat kamu mengirim permintaan yang sama untuk kedua kalinya.'],
      '送っただけでは…まだ membedakan permintaan dari konfirmasi. Syaratnya adalah menerima 返事 dari loket dengan isi 部屋が決まりました.'),
    task('payung','Pemberitahuan barang temuan',
      '玄関で青い傘を二本拾いました。どちらも長い傘です。傘を取りに来た方は、持ち手に書いてある名前を受付で言ってください。色だけではお返しできません。',
      'げんかん で あおい かさ を にほん ひろいました。どちら も ながい かさ です。かさ を とり に きた かた は、もちて に かいて ある なまえ を うけつけ で いって ください。いろ だけ では おかえし できません。',
      'Kami menemukan dua payung panjang berwarna biru di pintu masuk. Saat mengambil payung, sebutkan kepada petugas nama yang tertulis di gagangnya. Warna saja tidak cukup untuk mengambilnya.',
      'Keterangan mana yang diminta petugas untuk menyerahkan payung?',
      'Nama yang tertulis di gagang payung.',['Warna kain payung.','Panjang payung.','Nama orang yang menemukan payung.'],
      'Kedua payung sama-sama panjang dan biru. 持ち手に書いてある名前 adalah nama pada gagangnya, bukan nama penemu.')
  ],
  listening:[
    task('kotak','Percakapan tentang kotak',
      '「この箱、ふたが壊れていますね。捨てましょうか。」「いいえ、捨てないでください。中に大事な紙があります。箱はそのまま受付に持ってきてください。」',
      '「この はこ、ふた が こわれて います ね。すてましょう か。」「いいえ、すてないで ください。なか に だいじ な かみ が あります。はこ は そのまま うけつけ に もって きて ください。」',
      '“Tutup kotak ini rusak. Perlu saya buang?” “Jangan dibuang. Di dalamnya ada dokumen penting. Bawa kotaknya ke loket seperti sekarang.”',
      'Apa yang harus dilakukan pada kotak itu?',
      'Membawa kotak beserta isinya ke loket.',['Membuang kotak beserta kertas di dalamnya.','Membawa kertasnya saja lalu membuang kotaknya.','Memperbaiki tutupnya sebelum membawa kotak.'],
      '捨てないで menolak usul pertama. そのまま bersama 箱は…持ってきて berarti kotak dibawa dalam keadaan sekarang, termasuk isinya.'),
    task('nomor','Koreksi dari petugas',
      '「今日の会話教室は二時から、三階の三〇二号室ですね。」「すみません、さっき部屋の番号を間違えて言いました。三階ですが、三〇五号室です。時間は二時のままです。」',
      '「きょう の かいわきょうしつ は にじ から、さんがい の さんまるにごうしつ です ね。」「すみません、さっき へや の ばんごう を まちがえて いいました。さんがい です が、さんまるごごうしつ です。じかん は にじ の まま です。」',
      '“Kelas percakapan hari ini mulai jam dua, di ruang 302 lantai tiga, ya?” “Maaf, tadi saya keliru menyebutkan nomor ruangan. Lantainya tiga, tetapi ruangnya 305. Waktunya tetap jam dua.”',
      'Setelah menerima koreksi, kapan dan ke mana kamu harus datang?',
      'Pukul dua ke ruang 305.',['Pukul dua ke ruang 302.','Pukul tiga ke ruang 305.','Pukul tiga ke ruang 302.'],
      '三〇五号室 mengganti nomor lama 三〇二. Petugas mengatakan 二時のまま, jadi waktunya tetap pukul dua. 三階 berarti lantai tiga.'),
    task('perlengkapan','Pesan sebelum pertemuan',
      '「明日の会の準備で、何を持っていけばいいですか。紙とペンですか。」「紙はもうこちらで用意しました。ペンだけ持ってきてください。机もこちらで並べます。」',
      '「あした の かい の じゅんび で、なに を もって いけば いい です か。かみ と ぺん です か。」「かみ は もう こちら で ようい しました。ぺん だけ もって きて ください。つくえ も こちら で ならべます。」',
      '“Untuk persiapan pertemuan besok, apa yang perlu saya bawa? Kertas dan pena?” “Kami sudah menyiapkan kertas. Bawa pena saja. Kami juga akan menata meja.”',
      'Apa yang perlu disiapkan sendiri oleh peserta?',
      'Pena saja.',['Kertas dan pena.','Kertas saja.','Meja dan pena.'],
      '紙はもうこちらで用意しました berarti kertas sudah tersedia. ペンだけ membatasi bawaan peserta; yang akan menata meja adalah pihak petugas.')
  ]
};
})();
