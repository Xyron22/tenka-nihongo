// Stage 10A-19: original N4 lexical applications and contextual kana practice.
(()=>{
'use strict';
const D=window.TENKA_DATA;if(!D?.jlpt?.N4)return;
// Enrich the two legacy cards without changing their IDs or existing fields.
const legacy={
  'n4-v-01':{category:'Tindakan dan kelanjutan',exampleReading:'しごと に まにあいました。',note:'間に合う berarti sempat atau tiba sebelum batas waktu. Gunakan 仕事に間に合う. Bedakan 間に合わない (tidak sempat) dari ゆっくり (perlahan); bukan semua tindakan lambat pasti terlambat.'},
  'n4-v-02':{category:'Tindakan dan kelanjutan',exampleReading:'べんきょう を つづけます。',note:'続ける ialah verba transitif: 勉強を続ける berarti melanjutkan belajar. 続く menyebut sesuatu berlanjut. どんどん menerangkan laju atau perkembangan, sedangkan 続ける menyebut tindakan melanjutkan.'}
};
for(const [id,fields] of Object.entries(legacy)){const c=D.jlpt.N4.vocab.find(v=>v.id===id);if(c)for(const [key,value] of Object.entries(fields))if(c[key]===undefined)c[key]=value;}
const rows=[
  {
    id:'n4-v-03',term:'どんどん',reading:'どんどん',meaning:'terus berkembang dengan cepat / berturut-turut',category:'Laju dan urutan',
    example:'朝から、お客さんがどんどん来ています。',exampleReading:'あさ から、おきゃくさん が どんどん きて います。',exampleMeaning:'Sejak pagi, para pelanggan terus berdatangan silih berganti.',
    note:'どんどん menonjolkan perkembangan atau tindakan yang terus maju dengan kuat atau cepat. だんだん menonjolkan perubahan bertahap. Ini perbedaan penekanan, bukan ukuran kecepatan yang memiliki angka tetap. Bunyi ketukan どんどん memiliki pemakaian lain; kartu ini melatih perkembangan.'
  },
  {
    id:'n4-v-04',term:'まず',reading:'まず',meaning:'pertama-tama / dahulukan langkah ini',category:'Laju dan urutan',
    example:'まず、問題を読んでから、答えを書いてください。',exampleReading:'まず、もんだい を よんで から、こたえ を かいて ください。',exampleMeaning:'Pertama-tama bacalah soalnya, lalu tulis jawabannya.',
    note:'まず mengatur hal yang dilakukan atau dibicarakan lebih dahulu. Ini bukan kata untuk peringkat juara satu. 初めに dapat beririsan pada urutan langkah; jangan menganggap keduanya selalu saling bertentangan.'
  },
  {
    id:'n4-v-05',term:'とうとう',reading:'とうとう',meaning:'akhirnya terjadi setelah suatu proses',category:'Hasil dan harapan',quizGroup:'final-outcome',
    example:'何度も直しましたが、古い時計はとうとう動かなくなりました。',exampleReading:'なんど も なおしました が、ふるい とけい は とうとう うごかなく なりました。',exampleMeaning:'Sudah berkali-kali diperbaiki, tetapi jam lama itu akhirnya berhenti berfungsi.',
    extraExample:'長い間探していた本を、とうとう見つけました。',extraExampleReading:'ながい あいだ さがして いた ほん を、とうとう みつけました。',extraExampleMeaning:'Akhirnya saya menemukan buku yang sudah lama saya cari.',
    note:'とうとう menyoroti hasil akhir setelah proses atau waktu berlalu. Hasilnya dapat diharapkan maupun tidak diharapkan. やっと sering menonjolkan susah payah atau penantian dan rasa berhasil; pada hasil yang diharapkan keduanya dapat beririsan, sehingga tidak dijadikan pengecoh satu sama lain.'
  },
  {
    id:'n4-v-06',term:'なるべく',reading:'なるべく',meaning:'sebisa mungkin / sedapat mungkin',category:'Hasil dan harapan',
    example:'明日は、なるべく早く家を出るつもりです。',exampleReading:'あした は、なるべく はやく いえ を でる つもり です。',exampleMeaning:'Besok saya berniat berangkat dari rumah sepagi mungkin.',
    note:'なるべく menyatakan upaya dalam batas yang memungkinkan; tidak menjamin rencana pasti tercapai. できるだけ dapat mempunyai arti yang beririsan. きっと menyatakan keyakinan atau perkiraan kuat, sedangkan なるべく menerangkan usaha sedapat mungkin.'
  },
  {
    id:'n4-v-07',term:'やっと',reading:'やっと',meaning:'akhirnya berhasil / dengan susah payah baru bisa',category:'Hasil dan harapan',quizGroup:'final-outcome',
    example:'何度も練習して、やっとこの漢字が書けました。',exampleReading:'なんど も れんしゅう して、やっと この かんじ が かけました。',exampleMeaning:'Setelah berlatih berkali-kali, akhirnya saya bisa menulis kanji ini.',
    extraExample:'一人でこの箱を持つのがやっとです。',extraExampleReading:'ひとり で この はこ を もつ の が やっと です。',extraExampleMeaning:'Saya hanya sanggup membawa kotak ini sendirian dengan susah payah.',
    note:'やっと dapat menonjolkan keberhasilan setelah usaha atau penantian. Dalam ～のがやっと, kemampuannya nyaris pada batas: baru sanggup melakukan hal itu. とうとう dapat beririsan pada arti akhirnya; jangan membuat aturan bahwa hanya satu kata selalu benar untuk semua hasil yang diharapkan.'
  },
  {
    id:'n4-v-08',term:'きっと',reading:'きっと',meaning:'saya yakin / besar kemungkinan menurut pembicara',category:'Hasil dan harapan',
    example:'山田さんは、きっと来ると思います。',exampleReading:'やまださん は、きっと くる と おもいます。',exampleMeaning:'Saya yakin Yamada akan datang.',
    note:'きっと menonjolkan keyakinan kuat pembicara. Pada perkiraan ini, hasilnya belum menjadi fakta terverifikasi dan tidak memiliki persentase tetap. ぜひ menonjolkan keinginan atau ajakan kuat, bukan perkiraan peluang kedatangan seseorang.'
  },
  {
    id:'n4-v-09',term:'急に',reading:'きゅうに',meaning:'tiba-tiba / secara mendadak',category:'Laju dan urutan',
    example:'静かだった子どもが、急に泣き始めました。',exampleReading:'しずか だった こども が、きゅうに なきはじめました。',exampleMeaning:'Anak yang tadinya tenang tiba-tiba mulai menangis.',
    note:'急に menerangkan perubahan atau kejadian mendadak. 急いで berarti dengan bergegas dan tidak selalu berarti mendadak. どんどん menyoroti perkembangan berkelanjutan, sedangkan 急に menyoroti kemendadakan.'
  },
  {
    id:'n4-v-10',term:'さっき',reading:'さっき',meaning:'tadi / beberapa saat yang lalu',category:'Waktu dan perkiraan',
    example:'さっき、駅で田中さんに会いました。',exampleReading:'さっき、えき で たなかさん に あいました。',exampleMeaning:'Tadi saya bertemu Tanaka di stasiun.',
    note:'さっき menunjuk waktu yang terasa baru saja berlalu menurut konteks. Tidak ada batas menit universal. Ini berbeda dari 昨日 (kemarin). Untuk kejadian sekitar seminggu lalu, この前 atau 先週 dapat lebih sesuai daripada memaksakan さっき.'
  },
  {
    id:'n4-v-11',term:'ぜひ',reading:'ぜひ',meaning:'sangat ingin / sungguh menganjurkan agar dilakukan',category:'Hasil dan harapan',
    example:'福岡に来たら、ぜひこの店に寄ってください。',exampleReading:'ふくおか に きたら、ぜひ この みせ に よって ください。',exampleMeaning:'Kalau datang ke Fukuoka, saya sangat menganjurkan Anda mampir ke toko ini.',
    extraExample:'私もぜひ参加したいです。',extraExampleReading:'わたし も ぜひ さんか したい です。',extraExampleMeaning:'Saya juga sangat ingin ikut serta.',
    note:'ぜひ menguatkan keinginan, ajakan atau permintaan, misalnya ぜひ参加したい dan ぜひ来てください. Ini tidak memastikan orang lain akan datang atau menyetujui permintaan. Bedakan keyakinan きっと dari keinginan atau dorongan ぜひ.'
  },
  {
    id:'n4-v-12',term:'だいたい',reading:'だいたい',meaning:'kira-kira / kurang lebih (jumlah atau waktu)',category:'Waktu dan perkiraan',
    example:'家から駅までは、歩いてだいたい十五分かかります。',exampleReading:'いえ から えき までは、あるいて だいたい じゅうごふん かかります。',exampleMeaning:'Dari rumah ke stasiun perlu kira-kira lima belas menit berjalan kaki.',
    extraExample:'会議には、だいたい二十人が来ます。',extraExampleReading:'かいぎ には、だいたい にじゅうにん が きます。',extraExampleMeaning:'Kira-kira dua puluh orang akan datang ke rapat.',
    note:'Kartu aplikasi N4 dari prasyarat N5 だいたい. Di depan jumlah atau durasi, artinya perkiraan, bukan angka tepat. だいたい分かる yang sudah dipelajari berarti memahami sebagian besar; bukan memahami lima belas hal. ぐらい juga dapat menyatakan perkiraan dan tidak otomatis salah.'
  },
  {
    id:'n4-v-13',term:'また',reading:'また',meaning:'selain itu / juga (menambahkan informasi)',category:'Hubungan informasi',
    example:'この町には図書館があります。また、公園もあります。',exampleReading:'この まち には としょかん が あります。また、こうえん も あります。',exampleMeaning:'Di kota ini ada perpustakaan. Selain itu, ada taman juga.',
    note:'Kartu aplikasi N4 dari また yang pada N5 sudah berarti lagi atau juga. Di sini また menghubungkan tambahan informasi, bukan menyatakan taman terjadi lagi. また明日 datang lagi besok memakai arti pengulangan. または adalah penghubung pilihan atau dan perlu dipelajari terpisah.'
  },
  {
    id:'n4-v-14',term:'取り出す',reading:'とりだす',meaning:'mengambil keluar dari dalam sesuatu',category:'Tindakan dan kelanjutan',
    example:'かばんから財布を取り出しました。',exampleReading:'かばん から さいふ を とりだしました。',exampleMeaning:'Saya mengambil dompet dari dalam tas.',
    extraExample:'ポケットから鍵を取り出してください。',extraExampleReading:'ポケット から かぎ を とりだして ください。',extraExampleMeaning:'Tolong keluarkan kunci dari saku.',
    note:'取り出す melatih makna keluar pada kata majemuk: sumber + から, benda + を. Ini bukan mulai mengambil secara mendadak. 泣き出す pada bunpou menyoroti mulai menangis; jangan menyimpulkan semua kata berakhiran 出す selalu berarti mulai atau selalu berarti keluar. Pelajari arti tiap kata majemuk.'
  },
  {
    "id": "n4-v-15",
    "term": "聞こえる",
    "reading": "きこえる",
    "meaning": "terdengar",
    "category": "Suara dan penglihatan",
    "example": "台所にいても、玄関のベルが聞こえます。",
    "exampleReading": "だいどころ に いても、げんかん の ベル が きこえます。",
    "exampleMeaning": "Meski berada di dapur, saya bisa mendengar bel pintu depan.",
    "extraExample": "窓を閉めたら、雨の音が聞こえなくなりました。",
    "extraExampleReading": "まど を しめたら、あめ の おと が きこえなく なりました。",
    "extraExampleMeaning": "Setelah jendela ditutup, suara hujan tidak terdengar lagi.",
    "note": "音が聞こえる menyatakan suara sampai ke telinga. 音楽を聞く menyatakan tindakan mendengarkan musik; objek tindakan itu memakai を."
  },
  {
    "id": "n4-v-16",
    "term": "見える",
    "reading": "みえる",
    "meaning": "terlihat dari posisi pengamat",
    "category": "Suara dan penglihatan",
    "example": "橋の上から、学校の時計が見えます。",
    "exampleReading": "はし の うえ から、がっこう の とけい が みえます。",
    "exampleMeaning": "Dari atas jembatan, jam sekolah terlihat.",
    "extraExample": "前の人が座って、舞台がよく見えるようになりました。",
    "extraExampleReading": "まえ の ひと が すわって、ぶたい が よく みえる ように なりました。",
    "extraExampleMeaning": "Setelah orang di depan duduk, panggung terlihat jelas.",
    "note": "舞台が見える menjelaskan apa yang tampak dari tempat kita berada. 舞台を見る berarti sengaja menonton panggung. Bedakan juga 広く見える: ruangan tampak luas, yaitu kesan tentang sifatnya."
  },
  {
    "id": "n4-v-17",
    "term": "または",
    "reading": "または",
    "meaning": "atau (menghubungkan pilihan)",
    "category": "Hubungan informasi",
    "example": "名前は鉛筆またはペンで書いてください。",
    "exampleReading": "なまえ は えんぴつ または ペン で かいて ください。",
    "exampleMeaning": "Tulislah nama dengan pensil atau pena.",
    "extraExample": "申し込みは電話またはメールで受け付けます。",
    "extraExampleReading": "もうしこみ は でんわ または メール で うけつけます。",
    "extraExampleMeaning": "Pendaftaran diterima lewat telepon atau surel.",
    "note": "または menawarkan alternatif, lazim pada petunjuk tertulis. Pada contoh pendaftaran, satu cara cukup. また di awal kalimat dapat menambahkan informasi; jangan menghilangkan は jika maksudnya menyajikan pilihan."
  },
  {
    "id": "n4-v-18",
    "term": "たとえば",
    "reading": "たとえば",
    "meaning": "misalnya (memberi contoh)",
    "category": "Hubungan informasi",
    "example": "この店では、たとえば古い時計を直してもらえます。",
    "exampleReading": "この みせ では、たとえば ふるい とけい を なおして もらえます。",
    "exampleMeaning": "Di toko ini, misalnya, kita bisa meminta jam lama diperbaiki.",
    "extraExample": "白い花、たとえば白いバラを飾りましょう。",
    "extraExampleReading": "しろい はな、たとえば しろい バラ を かざりましょう。",
    "extraExampleMeaning": "Mari kita pasang bunga putih, misalnya mawar putih, sebagai hiasan.",
    "note": "たとえば memperkenalkan satu contoh dari kemungkinan yang ada. Mawar bukan satu-satunya bunga putih. Berbeda dengan まず yang memperkenalkan langkah pertama."
  },
  {
    "id": "n4-v-19",
    "term": "そんなに",
    "reading": "そんなに",
    "meaning": "sampai sebegitu / sedemikian",
    "category": "Derajat dan perbandingan",
    "example": "この坂は長いですが、そんなに急ではありません。",
    "exampleReading": "この さか は ながい です が、そんなに きゅう では ありません。",
    "exampleMeaning": "Tanjakan ini panjang, tapi tidak securam itu.",
    "extraExample": "そんなに重いなら、二人で持ちましょう。",
    "extraExampleReading": "そんなに おもい なら、ふたり で もちましょう。",
    "extraExampleMeaning": "Kalau seberat itu, mari kita angkat berdua.",
    "note": "そんなに menerangkan derajat sifat atau tindakan. Bentuk negatif berarti tidak sampai sebegitu; pada kalimat positif maknanya tetap sebegitu. Bedakan そんな荷物 (barang seperti itu) dari そんなに重い荷物 (barang yang seberat itu)."
  },
  {
    id:'n4-v-20',term:'～代',reading:'～だい',meaning:'kelompok usia …-an / dekade tahun …-an',category:'Usia dan kelompok',
    example:'祖父は七十代ですが、毎朝散歩しています。',exampleReading:'そふ は ななじゅうだい です が、まいあさ さんぽ して います。',exampleMeaning:'Kakek saya berusia tujuh puluhan, tetapi berjalan-jalan setiap pagi.',
    extraExample:'母は九十年代の音楽をよく聞きます。',extraExampleReading:'はは は きゅうじゅうねんだい の おんがく を よく ききます。',extraExampleMeaning:'Ibu saya sering mendengarkan musik era 1990-an.',
    note:'Angka puluhan + 代 menyebut kelompok usia, misalnya 七十代. Tahun atau angka dekade + 年代 menyebut suatu era, misalnya 九十年代. Ini bukan umur tepat: 七十代 tidak menyatakan tepat 70 tahun. Bedakan 電気代, yang memakai 代 dengan arti biaya.'
  },
  {
    id:'n4-v-21',term:'ほとんど',reading:'ほとんど',meaning:'hampir semua / hampir tidak ada (dengan negatif)',category:'Jumlah dan derajat',
    example:'会議の資料は、ほとんどできました。',exampleReading:'かいぎ の しりょう は、ほとんど できました。',exampleMeaning:'Bahan rapat hampir semuanya sudah selesai.',
    extraExample:'冷蔵庫には、野菜がほとんどありません。',extraExampleReading:'れいぞうこ には、やさい が ほとんど ありません。',extraExampleMeaning:'Di kulkas hampir tidak ada sayuran.',
    note:'ほとんど melihat keseluruhan lalu menyatakan bagian yang mendekati semuanya. Dengan bentuk negatif, artinya mendekati tidak ada. だいたい dapat berarti kira-kira di depan angka; ほとんど tidak menggantikan だいたい pada だいたい十五分.'
  },
  {
    id:'n4-v-22',term:'各',reading:'かく',meaning:'setiap / masing-masing (awalan pada nomina)',category:'Jumlah dan derajat',
    example:'この電車は各駅に止まります。',exampleReading:'この でんしゃ は かくえき に とまります。',exampleMeaning:'Kereta ini berhenti di setiap stasiun.',
    extraExample:'各グループから一人ずつ発表してください。',extraExampleReading:'かく グループ から ひとり ずつ はっぴょう して ください。',extraExampleMeaning:'Dari setiap kelompok, satu orang silakan melakukan presentasi.',
    note:'各 ditempatkan langsung sebelum nomina untuk melihat anggota satu per satu dalam suatu kelompok, misalnya 各駅 dan 各グループ. ～ずつ dapat menyatakan pembagian jumlah; pada 各グループから一人ずつ, 各 menandai setiap kelompok dan 一人ずつ menandai satu orang per kelompok.'
  },
  {
    id:'n4-v-23',term:'ずっと',reading:'ずっと',meaning:'terus-menerus sepanjang waktu',category:'Waktu dan perkiraan',
    example:'朝からずっと雨が降っています。',exampleReading:'あさ から ずっと あめ が ふって います。',exampleMeaning:'Sejak pagi hujan terus turun.',
    extraExample:'高校を卒業してから、ずっと福岡に住んでいます。',extraExampleReading:'こうこう を そつぎょう して から、ずっと ふくおか に すんで います。',extraExampleMeaning:'Sejak lulus SMA, saya terus tinggal di Fukuoka.',
    note:'Kartu ini melatih kelanjutan tanpa putus selama rentang waktu, sering bersama から. Jangan mencampurnya dengan perbandingan ずっと seperti こちらのほうがずっと安い (jauh lebih murah), yang merupakan pemakaian derajat dan berada di luar sasaran kartu ini.'
  },
  {
    id:'n4-v-24',term:'少しも～ない',reading:'すこしも～ない',meaning:'sama sekali tidak / sedikit pun tidak',category:'Jumlah dan derajat',quizGroup:'opposite-quantity',
    example:'説明を聞きましたが、少しも分かりませんでした。',exampleReading:'せつめい を ききました が、すこしも わかりません でした。',exampleMeaning:'Saya sudah mendengar penjelasannya, tetapi sama sekali tidak mengerti.',
    extraExample:'今日は風が弱くて、少しも寒くありません。',extraExampleReading:'きょう は かぜ が よわくて、すこしも さむく ありません。',extraExampleMeaning:'Hari ini anginnya lemah dan sama sekali tidak dingin.',
    note:'少しも menguatkan bentuk negatif: bahkan sedikit pun tidak. Predikatnya harus menyatakan negasi pada sasaran ini. 少し分かる berarti mengerti sedikit dan maknanya berlawanan arah. Jangan tertukar dengan 少なくない, yang berarti jumlahnya tidak sedikit.'
  },
  {
    id:'n4-v-25',term:'少なくない',reading:'すくなくない',meaning:'tidak sedikit / cukup banyak',category:'Jumlah dan derajat',quizGroup:'opposite-quantity',
    example:'自転車で駅へ行く人は少なくありません。',exampleReading:'じてんしゃ で えき へ いく ひと は すくなく ありません。',exampleMeaning:'Orang yang pergi ke stasiun dengan sepeda tidak sedikit.',
    extraExample:'この仕事に興味を持つ学生も少なくないです。',extraExampleReading:'この しごと に きょうみ を もつ がくせい も すくなくない です。',extraExampleMeaning:'Cukup banyak pelajar yang tertarik pada pekerjaan ini.',
    note:'少なくない secara harfiah menegasikan 少ない dan menyampaikan jumlah yang cukup banyak. Bentuk ini tidak memberi angka pasti dan dapat terdengar lebih tidak langsung daripada 多い. 少しも～ない justru menekankan ketiadaan; keduanya tidak boleh dipertukarkan.'
  },
  {
    id:'n4-v-26',term:'こんな・そんな・あんな・どんな',reading:'こんな・そんな・あんな・どんな',meaning:'jenis seperti ini/itu / jenis apa',category:'Penunjuk dan jenis',
    example:'私はこんな軽いかばんを探しています。妹はそんなかばんが好きです。',exampleReading:'わたし は こんな かるい かばん を さがして います。いもうと は そんな かばん が すき です。',exampleMeaning:'Saya sedang mencari tas ringan seperti ini. Adik perempuan saya menyukai tas semacam itu.',
    extraExample:'あんな遠い店まで行くなら、どんな靴を買いたいですか。',extraExampleReading:'あんな とおい みせ まで いく なら、どんな くつ を かいたい です か。',extraExampleMeaning:'Kalau pergi sampai ke toko sejauh itu, sepatu jenis apa yang ingin Anda beli?',
    note:'Keempat bentuk ini langsung menerangkan nomina. こんな mengarah pada jenis yang dekat dengan pembicara, そんな pada hal yang terkait lawan bicara atau baru disebut, あんな pada yang jauh dari keduanya, dan どんな menanyakan jenis. Bedakan そんなかばん (tas seperti itu) dari そんなに重い (seberat itu), yang menerangkan derajat.'
  },
  {
    id:'n4-v-27',term:'真（ま・まっ・まん）～',reading:'ま・まっ・まん～',meaning:'sepenuhnya / tepat di ... (dalam gabungan tetap)',category:'Jumlah dan derajat',
    example:'朝起きたら、庭が雪で真っ白でした。',exampleReading:'あさ おきたら、にわ が ゆき で まっしろ でした。',exampleMeaning:'Ketika bangun pagi, halaman sepenuhnya putih karena salju.',
    extraExample:'机を部屋の真ん中に置きました。',extraExampleReading:'つくえ を へや の まんなか に おきました。',extraExampleMeaning:'Saya meletakkan meja tepat di tengah kamar.',
    note:'真 menguatkan arti dalam gabungan tetap seperti 真っ白 dan 真ん中. Bentuk bunyinya mengikuti kata yang sudah lazim: ま・まっ・まん tidak dipilih bebas. Jangan menambahkan 真っ ke semua warna atau posisi tanpa memastikan katanya memang digunakan.'
  },
  {
    id:'n4-v-28',term:'ほかに（も）・ほかには',reading:'ほかに（も）・ほかには',meaning:'selain itu / yang lain / selain ...',category:'Hubungan informasi',
    example:'牛乳のほかに、卵も買ってください。',exampleReading:'ぎゅうにゅう の ほか に、たまご も かって ください。',exampleMeaning:'Selain susu, tolong beli telur juga.',
    extraExample:'質問はほかにはありませんか。',extraExampleReading:'しつもん は ほか には ありません か。',extraExampleMeaning:'Apakah tidak ada pertanyaan lain?',
    note:'Nのほかに menambahkan hal di luar N; も dapat menegaskan bahwa hal lain juga termasuk. ほかには sering menyoroti apakah masih ada alternatif lain. N5 ほかの langsung menerangkan nomina, misalnya ほかの本; kartu ini melatih gabungan partikel dan fokusnya.'
  },
  {
    id:'n4-v-29',term:'～化する',reading:'～かする',meaning:'mengubah atau menjadi ... / proses ...isasi',category:'Perubahan dan gaya',
    example:'来月から、受付を自動化する予定です。',exampleReading:'らいげつ から、うけつけ を じどうか する よてい です。',exampleMeaning:'Mulai bulan depan, bagian penerimaan direncanakan akan diotomatisasi.',
    extraExample:'この町は少しずつ国際化しています。',extraExampleReading:'この まち は すこし ずつ こくさいか して います。',extraExampleMeaning:'Kota ini sedikit demi sedikit menjadi semakin internasional.',
    note:'化 membentuk kata yang menyatakan perubahan keadaan; 化する dapat bersifat transitif seperti 受付を自動化する atau menggambarkan perubahan seperti 町が国際化する. Pola ini umum pada gabungan kanji dan kata serapan tertentu, tetapi bukan akhiran yang dapat ditempelkan bebas ke setiap nomina.'
  },
  {
    id:'n4-v-30',term:'～風',reading:'～ふう',meaning:'bergaya / ala ...',category:'Perubahan dan gaya',
    example:'この部屋は日本風に作られています。',exampleReading:'この へや は にほんふう に つくられて います。',exampleMeaning:'Kamar ini dibuat dengan gaya Jepang.',
    extraExample:'母はインドネシア風の焼き飯を作りました。',extraExampleReading:'はは は インドネシアふう の やきめし を つくりました。',extraExampleMeaning:'Ibu membuat nasi goreng ala Indonesia.',
    note:'N風 menyatakan gaya atau corak yang menyerupai N. N風の menerangkan nomina, sedangkan N風に dapat menerangkan cara atau hasil. Bacaan ふう pada akhiran ini berbeda dari 風（かぜ） yang berarti angin; kesamaan kanji tidak membuat maknanya sama.'
  },
  {
    id:'n4-v-31',term:'さすが',reading:'さすが',meaning:'sesuai dugaan atau reputasi / bahkan ... pun',category:'Hasil dan harapan',
    example:'さすが田中さん、難しい問題もすぐに解けました。',exampleReading:'さすが たなかさん、むずかしい もんだい も すぐ に とけました。',exampleMeaning:'Sesuai dugaan dari Tanaka, soal sulit pun langsung dapat diselesaikannya.',
    extraExample:'さすがの先生も、この質問には答えられませんでした。',extraExampleReading:'さすが の せんせい も、この しつもん には こたえられません でした。',extraExampleMeaning:'Bahkan guru sehebat itu pun tidak dapat menjawab pertanyaan ini.',
    note:'さすが dapat menyatakan bahwa hasil cocok dengan reputasi atau harapan, sering dengan rasa kagum. Bentuk さすがのNも menyoroti bahwa bahkan orang atau hal yang biasanya andal memiliki batas. きっと adalah keyakinan sebelum hasil diketahui; さすが menilai kecocokan dengan harapan atau reputasi dalam konteks.'
  },
  {"id":"n4-v-32","term":"予習","reading":"よしゅう","meaning":"mempelajari materi sebelum diajarkan","category":"Kegiatan belajar","example":"明日の授業の予習で、新しい言葉を調べました。","exampleReading":"あした の じゅぎょう の よしゅう で、あたらしい ことば を しらべました。","exampleMeaning":"Untuk mempersiapkan pelajaran besok, saya mencari arti kata-kata baru.","extraExample":"授業の前に次のページを読んで予習します。","extraExampleReading":"じゅぎょう の まえ に つぎ の ぺーじ を よんで よしゅう します。","extraExampleMeaning":"Sebelum kelas, saya membaca halaman berikutnya untuk mempelajarinya lebih dulu.","note":"予習 atau 予習する berarti mempelajari isi pelajaran terlebih dahulu. Menyiapkan tas saja bukan 予習. Patokannya kapan materi diajarkan: membaca bab untuk kelas besok adalah 予習 jika bab itu belum dibahas."},
  {"id":"n4-v-33","term":"復習","reading":"ふくしゅう","meaning":"mengulang materi yang sudah diajarkan","category":"Kegiatan belajar","example":"家で今日の授業の復習をしました。","exampleReading":"いえ で きょう の じゅぎょう の ふくしゅう を しました。","exampleMeaning":"Di rumah saya mengulang pelajaran dari kelas hari ini.","extraExample":"次の授業の前に、昨日習った漢字を復習します。","extraExampleReading":"つぎ の じゅぎょう の まえ に、きのう ならった かんじ を ふくしゅう します。","extraExampleMeaning":"Sebelum kelas berikutnya, saya mengulang kanji yang dipelajari kemarin.","note":"Gunakan 復習する untuk meninjau kembali pelajaran. Belajar sebelum kelas pun bisa disebut 復習 kalau yang diulang sudah pernah diajarkan; 予習 khusus untuk materi yang akan dibahas."},
{
  "id": "n4-v-34",
  "term": "入学",
  "reading": "にゅうがく",
  "meaning": "mulai bersekolah sebagai siswa baru",
  "category": "Kehidupan sekolah",
  "example": "妹は四月に高校に入学します。",
  "exampleReading": "いもうと は しがつ に こうこう に にゅうがく します。",
  "exampleMeaning": "Adik perempuan saya mulai bersekolah di SMA pada bulan April.",
  "extraExample": "入学する前に、学校から手紙が来ました。",
  "extraExampleReading": "にゅうがく する まえ に、がっこう から てがみ が きました。",
  "extraExampleMeaning": "Sebelum saya mulai bersekolah, ada surat dari sekolah.",
  "note": "Pakai 学校に入学する untuk mulai menjadi siswa di sekolah itu. Sekadar masuk ke gedung sekolah disebut 学校に入る; itu belum tentu 入学."
},
{
  "id": "n4-v-35",
  "term": "卒業",
  "reading": "そつぎょう",
  "meaning": "lulus dari sekolah setelah menyelesaikan pendidikan",
  "category": "Kehidupan sekolah",
  "example": "姉は去年、大学を卒業しました。",
  "exampleReading": "あね は きょねん、だいがく を そつぎょう しました。",
  "exampleMeaning": "Kakak perempuan saya lulus dari universitas tahun lalu.",
  "extraExample": "卒業してからも、毎月クラスの友達に会っています。",
  "extraExampleReading": "そつぎょう して から も、まいつき くらす の ともだち に あって います。",
  "extraExampleMeaning": "Setelah lulus pun saya masih bertemu teman sekelas setiap bulan.",
  "note": "Nama sekolah biasanya diikuti を: 高校を卒業する. Lulus dari sekolah berbeda dengan lulus satu ujian, yang disebut 試験に合格する."
},
{
  "id": "n4-v-36",
  "term": "乗り換える",
  "reading": "のりかえる",
  "meaning": "berganti kendaraan dalam perjalanan",
  "category": "Perjalanan",
  "example": "駅で電車からバスに乗り換えました。",
  "exampleReading": "えき で でんしゃ から ばす に のりかえました。",
  "exampleMeaning": "Di stasiun saya turun dari kereta lalu melanjutkan perjalanan dengan bus.",
  "extraExample": "この電車なら、乗り換えないで空港まで行けます。",
  "extraExampleReading": "この でんしゃ なら、のりかえないで くうこう まで いけます。",
  "extraExampleMeaning": "Kalau naik kereta ini, kita bisa sampai ke bandara tanpa berganti kereta.",
  "note": "Untuk menjelaskan rute, pakai AからBに乗り換える: A kendaraan pertama, B kendaraan berikutnya. 乗る saja berarti naik; tidak harus ada perpindahan dari kendaraan lain."
},
{
  "id": "n4-v-37",
  "term": "乗り物",
  "reading": "のりもの",
  "meaning": "kendaraan atau alat transportasi",
  "category": "Perjalanan",
  "example": "この島には、バスやタクシーなどの乗り物がありません。",
  "exampleReading": "この しま には、ばす や たくしー など の のりもの が ありません。",
  "exampleMeaning": "Di pulau ini tidak ada kendaraan seperti bus atau taksi.",
  "extraExample": "弟は乗り物が好きで、よく船の絵を描きます。",
  "extraExampleReading": "おとうと は のりもの が すき で、よく ふね の え を かきます。",
  "extraExampleMeaning": "Adik laki-laki saya suka kendaraan dan sering menggambar kapal.",
  "note": "乗り物 menyebut kategori benda yang dinaiki, termasuk kapal. Kalau menanyakan tempat naik bus, gunakan バス乗り場, bukan バスの乗り物."
},
{
  "id": "n4-v-38",
  "term": "決まる",
  "reading": "きまる",
  "meaning": "menjadi pasti atau sudah ditetapkan",
  "category": "Rencana dan keputusan",
  "example": "旅行の日が決まりました。六月十日です。",
  "exampleReading": "りょこう の ひ が きまりました。ろくがつ とおか です。",
  "exampleMeaning": "Tanggal perjalanan sudah ditetapkan, yaitu 10 Juni.",
  "extraExample": "集合場所はまだ決まっていません。",
  "extraExampleReading": "しゅうごう ばしょ は まだ きまって いません。",
  "extraExampleMeaning": "Tempat berkumpulnya belum ditentukan.",
  "note": "Pakai Nが決まる ketika mengabarkan hasilnya. Tidak perlu menyebut siapa yang memutuskan. Untuk mengatakan bahwa kamu sendiri menentukan tanggal, gunakan 日を決める."
},
{
  "id": "n4-v-39",
  "term": "決める",
  "reading": "きめる",
  "meaning": "menentukan pilihan atau menetapkan sesuatu",
  "category": "Rencana dan keputusan",
  "example": "私たちは旅行の日を六月十日に決めました。",
  "exampleReading": "わたしたち は りょこう の ひ を ろくがつ とおか に きめました。",
  "exampleMeaning": "Kami menetapkan tanggal 10 Juni sebagai hari perjalanan.",
  "extraExample": "どの部屋を使うか、明日みんなで決めましょう。",
  "extraExampleReading": "どの へや を つかう か、あした みんな で きめましょう。",
  "extraExampleMeaning": "Besok mari kita putuskan bersama ruangan mana yang akan dipakai.",
  "note": "Pakai Nを決める untuk tindakan memilih atau menetapkan. Dalam 日を六月十日に決める, を menandai hal yang ditentukan dan に menandai hasil pilihan. Untuk mengabarkan hasil saja, gunakan 日が決まった."
},
{
  "id": "n4-v-40",
  "term": "集まる",
  "reading": "あつまる",
  "meaning": "berkumpul atau terkumpul",
  "category": "Kegiatan bersama",
  "example": "朝八時に、学生が駅の前に集まりました。",
  "exampleReading": "あさ はちじ に、がくせい が えき の まえ に あつまりました。",
  "exampleMeaning": "Pukul delapan pagi, para siswa berkumpul di depan stasiun.",
  "extraExample": "お祭りの写真がたくさん集まりました。",
  "extraExampleReading": "おまつり の しゃしん が たくさん あつまりました。",
  "extraExampleMeaning": "Banyak foto festival sudah terkumpul.",
  "note": "Gunakan が untuk orang atau benda yang berkumpul: 学生が集まる. に menunjukkan tempat berkumpul. Kalimat ini tidak menyebut siapa yang mengumpulkan mereka."
},
{
  "id": "n4-v-41",
  "term": "集める",
  "reading": "あつめる",
  "meaning": "mengumpulkan orang atau benda",
  "category": "Kegiatan bersama",
  "example": "先生は駅の前に学生を集めました。",
  "exampleReading": "せんせい は えき の まえ に がくせい を あつめました。",
  "exampleMeaning": "Guru mengumpulkan para siswa di depan stasiun.",
  "extraExample": "クラスの新聞を作るために、お祭りの写真を集めています。",
  "extraExampleReading": "くらす の しんぶん を つくる ため に、おまつり の しゃしん を あつめて います。",
  "extraExampleMeaning": "Untuk membuat koran kelas, kami sedang mengumpulkan foto-foto festival.",
  "note": "Gunakan を untuk yang dikumpulkan: 写真を集める. Pelakunya boleh tidak disebut jika sudah jelas. Kalau yang ingin dikabarkan adalah hasilnya, gunakan 写真が集まった."
},
{
  "id": "n4-v-42",
  "term": "直る",
  "reading": "なおる",
  "meaning": "kembali berfungsi setelah rusak",
  "category": "Kondisi dan perubahan",
  "quizGroup": "naoru",
  "example": "昨日、壊れた時計が直りました。",
  "exampleReading": "きのう、こわれた とけい が なおりました。",
  "exampleMeaning": "Kemarin, jam yang rusak itu kembali berfungsi.",
  "extraExample": "自転車はもう直ったので、明日は自転車で行きます。",
  "extraExampleReading": "じてんしゃ は もう なおった ので、あした は じてんしゃ で いきます。",
  "extraExampleMeaning": "Sepeda saya sudah beres diperbaiki, jadi besok saya akan naik sepeda.",
  "note": "Pakai 直る saat melaporkan kondisi benda: 時計が直った. Untuk menyebut tindakan orang yang memperbaikinya, gunakan 時計を直した. Bunyi なおる juga dapat ditulis 治る bila yang pulih adalah tubuh."
},
{
  "id": "n4-v-43",
  "term": "治る",
  "reading": "なおる",
  "meaning": "sembuh dari sakit atau cedera",
  "category": "Kondisi dan perubahan",
  "quizGroup": "naoru",
  "example": "風邪が治って、また学校に行けるようになりました。",
  "exampleReading": "かぜ が なおって、また がっこう に いける よう に なりました。",
  "exampleMeaning": "Saya sudah sembuh dari pilek dan bisa kembali ke sekolah.",
  "extraExample": "足のけがはまだ治っていません。",
  "extraExampleReading": "あし の けが は まだ なおって いません。",
  "extraExampleMeaning": "Cedera kaki saya belum sembuh.",
  "note": "Pakai 治る untuk penyakit atau cedera yang sembuh: けがが治った. Subjeknya ditandai が. Untuk sepeda atau jam yang kembali berfungsi, bacaannya sama tetapi tulisannya 直る."
},
{
  "id": "n4-v-44",
  "term": "落ちる",
  "reading": "おちる",
  "meaning": "jatuh dari suatu tempat",
  "category": "Gerak dan kejadian",
  "example": "かばんから鍵が落ちました。",
  "exampleReading": "かばん から かぎ が おちました。",
  "exampleMeaning": "Kunci jatuh dari tas.",
  "extraExample": "窓を開けたら、机の上の紙が床に落ちました。",
  "extraExampleReading": "まど を あけたら、つくえ の うえ の かみ が ゆか に おちました。",
  "extraExampleMeaning": "Saat jendela dibuka, kertas di atas meja jatuh ke lantai.",
  "note": "Dalam 鍵が落ちる, が menandai benda yang jatuh. から menunjukkan asal dan に menunjukkan tempat jatuhnya. Gunakan bentuk ini saat menceritakan apa yang terjadi pada bendanya."
},
{
  "id": "n4-v-45",
  "term": "落とす",
  "reading": "おとす",
  "meaning": "menjatuhkan sesuatu",
  "category": "Gerak dan kejadian",
  "example": "かばんを開けたとき、鍵を落としました。",
  "exampleReading": "かばん を あけた とき、かぎ を おとしました。",
  "exampleMeaning": "Saat membuka tas, saya tidak sengaja menjatuhkan kunci.",
  "extraExample": "この箱は重いですよ。落とさないでください。",
  "extraExampleReading": "この はこ は おもい です よ。おとさないで ください。",
  "extraExampleMeaning": "Kotak ini berat. Tolong jangan sampai menjatuhkannya.",
  "note": "Dalam 鍵を落とす, を menandai benda yang dijatuhkan. 落とす bisa dipakai untuk kejadian yang tidak disengaja. Jika hanya melihat kuncinya jatuh tanpa menyebut pelakunya, katakan 鍵が落ちた."
},
{
  "id": "n4-v-46",
  "term": "案内",
  "reading": "あんない",
  "meaning": "memandu atau menunjukkan jalan",
  "category": "Tempat dan situasi",
  "example": "受付の人が私を会議室まで案内してくれました。",
  "exampleReading": "うけつけ の ひと が わたし を かいぎしつ まで あんない して くれました。",
  "exampleMeaning": "Petugas resepsionis mengantar saya sampai ke ruang rapat.",
  "extraExample": "初めて来た友達に町を案内します。",
  "extraExampleReading": "はじめて きた ともだち に まち を あんない します。",
  "extraExampleMeaning": "Saya akan mengajak teman yang baru pertama kali datang berkeliling kota.",
  "note": "Dalam 人を場所まで案内する, を menandai orang yang dipandu. Dalam 友達に町を案内する, に menandai orangnya dan を menandai tempat yang diperkenalkan. 道を教える cukup memberi petunjuk arah, tanpa harus ikut berjalan."
},
{
  "id": "n4-v-47",
  "term": "安心",
  "reading": "あんしん",
  "meaning": "rasa lega atau tenang setelah kekhawatiran berkurang",
  "category": "Tempat dan situasi",
  "example": "弟から電話が来て、安心しました。",
  "exampleReading": "おとうと から でんわ が きて、あんしん しました。",
  "exampleMeaning": "Saya merasa lega setelah adik laki-laki saya menelepon.",
  "extraExample": "先生がそばにいると、安心して話せます。",
  "extraExampleReading": "せんせい が そば に いる と、あんしん して はなせます。",
  "extraExampleMeaning": "Kalau guru ada di dekat saya, saya bisa berbicara dengan tenang.",
  "note": "安心する menjelaskan perasaan seseorang. 安心して話す berarti berbicara tanpa khawatir. Merasa tenang berbeda dari mengatakan bahwa suatu tempat aman, yaitu 安全だ."
},
{
  "id": "n4-v-48",
  "term": "安全",
  "reading": "あんぜん",
  "meaning": "aman dari bahaya",
  "category": "Tempat dan situasi",
  "example": "ここは車が通らないので、子どもが遊ぶのに安全です。",
  "exampleReading": "ここ は くるま が とおらない ので、こども が あそぶ の に あんぜん です。",
  "exampleMeaning": "Karena tidak ada mobil yang lewat, tempat ini aman untuk anak-anak bermain.",
  "extraExample": "道を渡る前に、左右を見て安全を確かめます。",
  "extraExampleReading": "みち を わたる まえ に、さゆう を みて あんぜん を たしかめます。",
  "extraExampleMeaning": "Sebelum menyeberang, saya melihat ke kiri dan ke kanan untuk memastikan keadaan aman.",
  "note": "Gunakan 安全な sebelum kata benda, misalnya 安全な場所. 安全を確かめる berarti memastikan tidak ada bahaya. Untuk menyatakan perasaan lega sesudah memeriksanya, gunakan 安心した."
},
{
  "id": "n4-v-49",
  "term": "浅い",
  "reading": "あさい",
  "meaning": "dangkal",
  "category": "Ukuran dan bentuk",
  "example": "この皿は浅いので、スープは少ししか入りません。",
  "exampleReading": "この さら は あさい ので、すーぷ は すこし しか はいりません。",
  "exampleMeaning": "Karena piring ini dangkal, hanya sedikit sup yang bisa ditampung.",
  "extraExample": "川は橋の近くだけ浅くなっています。",
  "extraExampleReading": "かわ は はし の ちかく だけ あさく なって います。",
  "extraExampleMeaning": "Sungai itu dangkal hanya di dekat jembatan.",
  "note": "浅い menjelaskan jarak yang pendek dari permukaan atau tepi ke dasar. Piring yang lebar tetap bisa dangkal. Untuk lebar atau sempitnya suatu ruang, gunakan 広い atau 狭い."
},
{
  "id": "n4-v-50",
  "term": "深い",
  "reading": "ふかい",
  "meaning": "dalam (jarak ke dasar)",
  "category": "Ukuran dan bentuk",
  "example": "スープがこぼれないように、深い皿を使いましょう。",
  "exampleReading": "すーぷ が こぼれない よう に、ふかい さら を つかいましょう。",
  "exampleMeaning": "Supaya supnya tidak tumpah, mari gunakan piring yang dalam.",
  "extraExample": "この箱は思ったより深くて、底にある鍵に手が届きません。",
  "extraExampleReading": "この はこ は おもった より ふかくて、そこ に ある かぎ に て が とどきません。",
  "extraExampleMeaning": "Kotak ini lebih dalam dari yang saya kira, sehingga tangan saya tidak bisa menjangkau kunci di dasarnya.",
  "note": "深い menjelaskan jarak yang jauh ke dasar. 深い箱 tidak harus lebar. Gunakan 高い jika yang dibicarakan adalah tinggi benda dari luar. Sebelum kata benda, langsung tulis 深い皿 tanpa な."
},
{
  "id": "n4-v-51",
  "term": "恥ずかしい",
  "reading": "はずかしい",
  "meaning": "malu",
  "category": "Perasaan",
  "example": "みんなの前で名前を間違えて、恥ずかしかったです。",
  "exampleReading": "みんな の まえ で なまえ を まちがえて、はずかしかった です。",
  "exampleMeaning": "Saya malu karena salah menyebut nama di depan semua orang.",
  "extraExample": "初めて書いた手紙を見せるのは、ちょっと恥ずかしいです。",
  "extraExampleReading": "はじめて かいた てがみ を みせる の は、ちょっと はずかしい です。",
  "extraExampleMeaning": "Saya agak malu memperlihatkan surat pertama yang saya tulis.",
  "note": "Gunakan 恥ずかしい saat merasa malu, misalnya karena melakukan kesalahan di depan orang. Untuk mengatakan bahwa kamu sedih, gunakan 悲しい. Bentuk lampau 恥ずかしかった berarti “waktu itu saya malu”."
},
{
  "id": "n4-v-52",
  "term": "悲しい",
  "reading": "かなしい",
  "meaning": "sedih",
  "category": "Perasaan",
  "example": "友だちが遠くの町に引っ越すと聞いて、悲しくなりました。",
  "exampleReading": "ともだち が とおく の まち に ひっこす と きいて、かなしく なりました。",
  "exampleMeaning": "Saya jadi sedih saat mendengar teman saya akan pindah ke kota yang jauh.",
  "extraExample": "この映画は最後に犬がいなくなるので、悲しいです。",
  "extraExampleReading": "この えいが は さいご に いぬ が いなく なる ので、かなしい です。",
  "extraExampleMeaning": "Film ini menyedihkan karena anjingnya menghilang di akhir cerita.",
  "note": "悲しい bisa menjelaskan perasaanmu atau cerita yang membuatmu sedih. Untuk mengatakan “jadi sedih”, ubah い menjadi く: 悲しくなる. Kalau perasaanmu timbul karena salah tingkah di depan orang, 恥ずかしい lebih tepat."
},
{
  "id": "n4-v-53",
  "term": "硬い",
  "reading": "かたい",
  "meaning": "keras (tekstur)",
  "category": "Tekstur",
  "example": "このパンは昨日より硬いです。",
  "exampleReading": "この ぱん は きのう より かたい です。",
  "exampleMeaning": "Roti ini lebih keras daripada kemarin.",
  "extraExample": "この椅子は座るところが硬いので、クッションを使っています。",
  "extraExampleReading": "この いす は すわる ところ が かたい ので、くっしょん を つかって います。",
  "extraExampleMeaning": "Karena dudukan kursi ini keras, saya memakai bantalan.",
  "note": "Gunakan 硬い untuk benda yang terasa keras saat ditekan atau digigit. Kalau soal ujian terasa sulit, gunakan 難しい."
},
{
  "id": "n4-v-54",
  "term": "柔らかい",
  "reading": "やわらかい",
  "meaning": "lunak / empuk",
  "category": "Tekstur",
  "example": "このパンは中が柔らかいです。",
  "exampleReading": "この ぱん は なか が やわらかい です。",
  "exampleMeaning": "Bagian dalam roti ini empuk.",
  "extraExample": "にんじんが柔らかくなるまで煮てください。",
  "extraExampleReading": "にんじん が やわらかく なる まで にて ください。",
  "extraExampleMeaning": "Masak wortelnya dalam air sampai empuk.",
  "note": "柔らかいパン berarti roti yang empuk. Untuk perubahan tekstur, pakai 柔らかくなる (menjadi empuk). Jangan tertukar dengan 優しい yang berarti baik hati saat menggambarkan orang."
},
{
  "id": "n4-v-55",
  "term": "眠い",
  "reading": "ねむい",
  "meaning": "mengantuk",
  "category": "Kondisi tubuh",
  "example": "昨日はあまり寝なかったので、今朝はまだ眠いです。",
  "exampleReading": "きのう は あまり ねなかった ので、けさ は まだ ねむい です。",
  "exampleMeaning": "Kemarin saya kurang tidur, jadi pagi ini saya masih mengantuk.",
  "extraExample": "本を読んでいるうちに、眠くなりました。",
  "extraExampleReading": "ほん を よんで いる うち に、ねむく なりました。",
  "extraExampleMeaning": "Saat sedang membaca buku, saya mulai mengantuk.",
  "note": "眠い adalah keadaan saat kamu merasa ingin tidur. 寝る berarti pergi tidur. Orang yang mengatakan 眠いです masih bisa terjaga; もう寝ました berarti sudah tidur."
},
{
  "id": "n4-v-56",
  "term": "苦い",
  "reading": "にがい",
  "meaning": "pahit",
  "category": "Rasa",
  "example": "このお茶は少し苦いです。",
  "exampleReading": "この おちゃ は すこし にがい です。",
  "exampleMeaning": "Teh ini agak pahit.",
  "extraExample": "このチョコレートは甘くなくて、苦いです。",
  "extraExampleReading": "この ちょこれーと は あまく なくて、にがい です。",
  "extraExampleMeaning": "Cokelat ini tidak manis, rasanya pahit.",
  "note": "苦い menjelaskan rasa yang kamu kecap. Bedakan 苦いお茶 (teh pahit) dari お茶が苦手です (saya kurang suka teh): yang kedua menyatakan selera, bukan rasa tehnya."
},
{
  "id": "n4-v-57",
  "term": "厳しい",
  "reading": "きびしい",
  "meaning": "tegas / ketat",
  "category": "Sikap dan aturan",
  "example": "先生は時間に厳しいので、みんな授業の前に来ます。",
  "exampleReading": "せんせい は じかん に きびしい ので、みんな じゅぎょう の まえ に きます。",
  "exampleMeaning": "Guru kami tegas soal waktu, jadi semua datang sebelum pelajaran dimulai.",
  "extraExample": "この寮は前に住んでいた寮より規則が厳しいです。",
  "extraExampleReading": "この りょう は まえ に すんで いた りょう より きそく が きびしい です。",
  "extraExampleMeaning": "Aturan asrama ini lebih ketat daripada aturan asrama tempat saya tinggal dulu.",
  "note": "時間に厳しい berarti tegas soal ketepatan waktu. Orang yang tegas belum tentu memperlakukan orang lain dengan buruk. Untuk mengeluhkan perlakuan yang keterlaluan, gunakan ひどい."
},
{
  "id": "n4-v-58",
  "term": "酷い",
  "reading": "ひどい",
  "meaning": "keterlaluan / kejam",
  "category": "Sikap dan aturan",
  "example": "友だちが失敗したとき、みんなで笑うのはひどいです。",
  "exampleReading": "ともだち が しっぱい した とき、みんな で わらう の は ひどい です。",
  "exampleMeaning": "Menertawakan teman beramai-ramai saat dia melakukan kesalahan itu keterlaluan.",
  "extraExample": "妹にひどいことを言ってしまったので、すぐに謝りました。",
  "extraExampleReading": "いもうと に ひどい こと を いって しまった ので、すぐ に あやまりました。",
  "extraExampleMeaning": "Saya terlanjur mengatakan hal yang menyakitkan kepada adik perempuan saya, jadi saya langsung meminta maaf.",
  "note": "酷い juga ditulis ひどい. Dalam dua contoh ini, pembicara mengecam perlakuan atau ucapan yang menyakiti orang. Kalau maksudmu hanya aturan yang ketat, gunakan 厳しい."
},
{
  "id": "n4-v-59",
  "term": "珍しい",
  "reading": "めずらしい",
  "meaning": "jarang dijumpai",
  "category": "Pengamatan sehari-hari",
  "example": "この町では、四月に雪が降るのは珍しいです。",
  "exampleReading": "この まち では、しがつ に ゆき が ふる の は めずらしい です。",
  "exampleMeaning": "Di kota ini, salju jarang turun pada bulan April.",
  "extraExample": "朝の散歩で、珍しい鳥を見ました。",
  "extraExampleReading": "あさ の さんぽ で、めずらしい とり を みました。",
  "extraExampleMeaning": "Saat berjalan-jalan pagi, saya melihat burung yang jarang dijumpai.",
  "note": "珍しい menunjukkan bahwa sesuatu jarang terlihat atau terjadi. 珍しい鳥 bisa menarik untuk dilihat; tidak ada kesan bahwa burung itu bermasalah."
},
{
  "id": "n4-v-60",
  "term": "おかしい",
  "reading": "おかしい",
  "meaning": "janggal / ada yang tidak beres",
  "category": "Pengamatan sehari-hari",
  "example": "時計がおかしいです。さっきからずっと三時です。",
  "exampleReading": "とけい が おかしい です。さっき から ずっと さんじ です。",
  "exampleMeaning": "Ada yang tidak beres dengan jamnya. Dari tadi jarumnya terus menunjukkan pukul tiga.",
  "extraExample": "このレシートの金額はおかしいです。パンは一つしか買っていません。",
  "extraExampleReading": "この れしーと の きんがく は おかしい です。ぱん は ひとつ しか かって いません。",
  "extraExampleMeaning": "Jumlah di struk ini janggal. Saya hanya membeli satu roti.",
  "note": "おかしい (juga ditulis 可笑しい) di sini menandakan ada sesuatu yang tidak sesuai dugaan dan perlu diperiksa. Jika maksudmu hanya jarang terjadi, gunakan 珍しい. Dalam konteks lain, おかしい juga bisa berarti lucu."
},
{
  "id": "n4-v-61",
  "term": "怖い",
  "reading": "こわい",
  "meaning": "takut / menakutkan",
  "category": "Perasaan",
  "example": "夜、一人でこの暗い道を歩くのは怖いです。",
  "exampleReading": "よる、ひとり で この くらい みち を あるく の は こわい です。",
  "exampleMeaning": "Saya takut berjalan sendirian di jalan gelap ini pada malam hari.",
  "extraExample": "雷が怖いので、窓から離れました。",
  "extraExampleReading": "かみなり が こわい ので、まど から はなれました。",
  "extraExampleMeaning": "Karena takut petir, saya menjauh dari jendela.",
  "note": "Dalam 雷が怖い, yang ditandai が adalah hal yang ditakuti. 怖い映画 berarti film yang menakutkan. Jika kamu ingin ditemani karena merasa kesepian, gunakan 寂しい."
},
{
  "id": "n4-v-62",
  "term": "寂しい",
  "reading": "さびしい",
  "meaning": "kesepian",
  "category": "Perasaan",
  "example": "引っ越したばかりで、一人で夕ご飯を食べるのは寂しいです。",
  "exampleReading": "ひっこした ばかり で、ひとり で ゆうごはん を たべる の は さびしい です。",
  "exampleMeaning": "Saya baru pindah dan merasa kesepian saat makan malam sendirian.",
  "extraExample": "友だちがみんな帰ったあと、急に寂しくなりました。",
  "extraExampleReading": "ともだち が みんな かえった あと、きゅう に さびしく なりました。",
  "extraExampleMeaning": "Setelah semua teman pulang, saya tiba-tiba merasa kesepian.",
  "note": "一人で menjelaskan bahwa kamu sedang sendiri; 寂しい menjelaskan perasaanmu karena merindukan kehadiran seseorang. Tidak semua orang yang sedang sendiri merasa 寂しい."
},
{
  "id": "n4-v-63",
  "term": "細かい",
  "reading": "こまかい",
  "meaning": "halus / kecil-kecil",
  "category": "Bentuk dan penampilan",
  "example": "この浜の砂はとても細かいです。",
  "exampleReading": "この はま の すな は とても こまかい です。",
  "exampleMeaning": "Butiran pasir di pantai ini sangat halus.",
  "extraExample": "玉ねぎを細かく切って、スープに入れました。",
  "extraExampleReading": "たまねぎ を こまかく きって、すーぷ に いれました。",
  "extraExampleMeaning": "Saya memotong bawang bombai kecil-kecil lalu memasukkannya ke sup.",
  "note": "小さい玉ねぎ berarti satu bawang berukuran kecil. 玉ねぎを細かく切る menjelaskan ukuran potongannya: bawangnya bisa besar, tetapi dipotong kecil-kecil."
},
{
  "id": "n4-v-64",
  "term": "美しい",
  "reading": "うつくしい",
  "meaning": "indah",
  "category": "Bentuk dan penampilan",
  "example": "橋の上から美しい夕焼けが見えました。",
  "exampleReading": "はし の うえ から うつくしい ゆうやけ が みえました。",
  "exampleMeaning": "Dari atas jembatan terlihat langit senja yang indah.",
  "extraExample": "雪が降ったあとの庭は、とても美しかったです。",
  "extraExampleReading": "ゆき が ふった あと の にわ は、とても うつくしかった です。",
  "extraExampleMeaning": "Taman itu sangat indah setelah salju turun.",
  "note": "Langsung letakkan 美しい sebelum kata benda: 美しい庭. Ungkapan yang mirip adalah きれいな庭. Untuk mengatakan meja sudah bersih setelah dilap, gunakan きれいになりました."
},
{
  "id": "n4-v-65",
  "term": "素晴らしい",
  "reading": "すばらしい",
  "meaning": "luar biasa bagusnya",
  "category": "Pujian dan kesan",
  "quizGroup": "strong-impression",
  "example": "みんなで力を合わせて、素晴らしい劇を作りました。",
  "exampleReading": "みんな で ちから を あわせて、すばらしい げき を つくりました。",
  "exampleMeaning": "Kami bekerja sama dan membuat pertunjukan drama yang luar biasa bagus.",
  "extraExample": "先生は「素晴らしい考えですね」と言いました。",
  "extraExampleReading": "せんせい は「すばらしい かんがえ です ね」と いいました。",
  "extraExampleMeaning": "Guru berkata, “Itu ide yang bagus sekali.”",
  "note": "素晴らしい考え adalah pujian untuk mutu sebuah ide. Untuk hujan yang luar biasa deras sampai membuatmu terkejut, すごい雨 lebih cocok: kamu tidak sedang memuji hujannya."
},
{
  "id": "n4-v-66",
  "term": "すごい",
  "reading": "すごい",
  "meaning": "hebat / dahsyat",
  "category": "Pujian dan kesan",
  "quizGroup": "strong-impression",
  "example": "外はすごい雨で、前がよく見えません。",
  "exampleReading": "そと は すごい あめ で、まえ が よく みえません。",
  "exampleMeaning": "Di luar hujannya begitu deras sampai saya sulit melihat ke depan.",
  "extraExample": "「一人でこの船を作ったんですか。すごいですね！」",
  "extraExampleReading": "「ひとり で この ふね を つくった ん です か。すごい です ね！」",
  "extraExampleMeaning": "“Anda membuat perahu ini sendiri? Hebat sekali!”",
  "note": "すごい (凄い) bisa menunjukkan rasa kagum atau betapa kuatnya sesuatu. Bandingkan すごい雨 (hujan yang dahsyat) dengan すごく寒い (sangat dingin): gunakan bentuk すごく untuk menerangkan kata sifat dalam pola ini."
},
{
  "id": "n4-v-67",
  "term": "丁寧",
  "reading": "ていねい",
  "meaning": "sopan / teliti dalam melakukan sesuatu",
  "category": "Sikap dan cara bertindak",
  "example": "受付では、丁寧な言葉で話しました。",
  "exampleReading": "うけつけ では、ていねいな ことば で はなしました。",
  "exampleMeaning": "Di meja resepsionis, saya berbicara dengan bahasa yang sopan.",
  "extraExample": "祖母は写真を一枚ずつ丁寧に包みました。",
  "extraExampleReading": "そぼ は しゃしん を いちまいずつ ていねいに つつみました。",
  "extraExampleMeaning": "Nenek membungkus foto-foto itu satu per satu dengan hati-hati.",
  "note": "丁寧な言葉 menjelaskan bahasa yang sopan. 丁寧に包む menjelaskan cara membungkus dengan teliti. Walau bacaannya berakhir dengan い, gunakan な sebelum kata benda dan に sebelum kata kerja."
},
{
  "id": "n4-v-68",
  "term": "不便",
  "reading": "ふべん",
  "meaning": "tidak praktis / menyulitkan",
  "category": "Kemudahan dan batas kemampuan",
  "example": "この町は夜のバスが少なくて、不便です。",
  "exampleReading": "この まち は よる の ばす が すくなくて、ふべん です。",
  "exampleMeaning": "Di kota ini bus malam jarang lewat, jadi bepergian tidak praktis.",
  "extraExample": "近くに店がないので、買い物に不便な場所です。",
  "extraExampleReading": "ちかく に みせ が ない ので、かいもの に ふべんな ばしょ です。",
  "extraExampleMeaning": "Karena tidak ada toko di dekat sini, tempat ini kurang praktis untuk berbelanja.",
  "note": "便利 berarti praktis. 不便 menunjukkan ada hambatan: kalau busnya jarang, kamu masih bisa pergi, tetapi harus menunggu lama."
},
{
  "id": "n4-v-69",
  "term": "無理",
  "reading": "むり",
  "meaning": "tidak sanggup / tidak mungkin dalam kondisi itu",
  "category": "Kemudahan dan batas kemampuan",
  "example": "この机を一人で運ぶのは無理です。",
  "exampleReading": "この つくえ を ひとり で はこぶ の は むり です。",
  "exampleMeaning": "Saya tidak sanggup mengangkat dan memindahkan meja ini sendirian.",
  "extraExample": "駅まで歩いて二十分かかるので、五分で着くのは無理です。",
  "extraExampleReading": "えき まで あるいて にじゅっぷん かかる ので、ごふん で つく の は むり です。",
  "extraExampleMeaning": "Jalan kaki ke stasiun perlu dua puluh menit, jadi tidak mungkin tiba dalam lima menit.",
  "note": "難しい berarti sulit, tetapi mungkin masih bisa dilakukan. 無理です menyatakan bahwa syarat saat ini melampaui kemampuan atau waktu yang tersedia."
},
{
  "id": "n4-v-70",
  "term": "複雑",
  "reading": "ふくざつ",
  "meaning": "rumit / terdiri dari banyak bagian",
  "category": "Menilai situasi",
  "example": "この駅の中は複雑で、出口がなかなか見つかりませんでした。",
  "exampleReading": "この えき の なか は ふくざつ で、でぐち が なかなか みつかりません でした。",
  "exampleMeaning": "Tata letak stasiun ini rumit, jadi saya kesulitan menemukan pintu keluar.",
  "extraExample": "このゲームには複雑なルールがたくさんあります。",
  "extraExampleReading": "この げーむ には ふくざつな るーる が たくさん あります。",
  "extraExampleMeaning": "Permainan ini punya banyak aturan yang rumit.",
  "note": "複雑なルール berarti aturan yang rumit karena banyak bagian saling berkaitan. 難しい berarti sulit dilakukan atau dipahami; aturan sederhana pun bisa sulit diikuti."
},
{
  "id": "n4-v-71",
  "term": "危険",
  "reading": "きけん",
  "meaning": "bahaya / berbahaya",
  "category": "Menilai situasi",
  "example": "この道は車が多くて、歩いて渡るのは危険です。",
  "exampleReading": "この みち は くるま が おおくて、あるいて わたる の は きけん です。",
  "exampleMeaning": "Jalan ini ramai kendaraan, jadi berbahaya untuk menyeberang dengan berjalan kaki.",
  "extraExample": "地図には危険な場所が赤く書いてあります。",
  "extraExampleReading": "ちず には きけんな ばしょ が あかく かいて あります。",
  "extraExampleMeaning": "Di peta, tempat-tempat berbahaya ditandai dengan warna merah.",
  "note": "危険な場所 dan 危ない場所 sama-sama berarti tempat berbahaya. Pakai な setelah 危険 sebelum kata benda. 危ない sudah berupa kata sifat berakhiran い, jadi langsung diikuti 場所."
},
{
  "id": "n4-v-72",
  "term": "自由",
  "reading": "じゆう",
  "meaning": "bebas menentukan pilihan",
  "category": "Pilihan dan pendapat",
  "example": "発表のテーマは自由です。",
  "exampleReading": "はっぴょう の てーま は じゆう です。",
  "exampleMeaning": "Kalian bebas memilih topik presentasi.",
  "extraExample": "この箱から好きな色を自由に選んでください。",
  "extraExampleReading": "この はこ から すきな いろ を じゆう に えらんで ください。",
  "extraExampleMeaning": "Silakan pilih warna apa pun yang kalian suka dari kotak ini.",
  "note": "自由に選ぶ berarti bebas memilih. 自由 tidak menyatakan harga: kalau yang dimaksud gratis, gunakan 無料（むりょう）."
},
{
  "id": "n4-v-73",
  "term": "反対",
  "reading": "はんたい",
  "meaning": "tidak setuju / menentang usulan",
  "category": "Pilihan dan pendapat",
  "example": "私は旅行の日を変えることに反対です。",
  "exampleReading": "わたし は りょこう の ひ を かえる こと に はんたい です。",
  "exampleMeaning": "Saya tidak setuju tanggal perjalanan diubah.",
  "extraExample": "会議で二人がその計画に反対しました。",
  "extraExampleReading": "かいぎ で ふたり が その けいかく に はんたい しました。",
  "extraExampleMeaning": "Dalam rapat, dua orang menentang rencana itu.",
  "note": "Tandai usulan yang ditentang dengan に: 計画に反対する. Dalam 反対の方向, artinya berbeda: arah yang berlawanan. Tidak ada usulan yang sedang ditolak."
},
{
  "id": "n4-v-74",
  "term": "大事",
  "reading": "だいじ",
  "meaning": "penting / berharga",
  "category": "Kepentingan dan perubahan",
  "example": "明日は大事な試合があります。",
  "exampleReading": "あした は だいじな しあい が あります。",
  "exampleMeaning": "Besok ada pertandingan penting.",
  "extraExample": "祖父からもらった時計を大事にしています。",
  "extraExampleReading": "そふ から もらった とけい を だいじ に して います。",
  "extraExampleMeaning": "Saya merawat baik-baik jam yang saya terima dari kakek.",
  "note": "大事な試合 menyatakan bahwa pertandingannya penting. Dalam 時計を大事にする, yang ditekankan adalah cara memperlakukan barang yang berharga. 大切 juga bisa dipakai dalam kedua konteks ini."
},
{
  "id": "n4-v-75",
  "term": "急",
  "reading": "きゅう",
  "meaning": "mendadak / tiba-tiba",
  "category": "Kepentingan dan perubahan",
  "example": "急な予定の変更で、集合時間が変わりました。",
  "exampleReading": "きゅうな よてい の へんこう で、しゅうごう じかん が かわりました。",
  "exampleMeaning": "Karena ada perubahan rencana mendadak, waktu berkumpul pun berubah.",
  "extraExample": "家を出たら、急に雨が降り始めました。",
  "extraExampleReading": "いえ を でたら、きゅう に あめ が ふりはじめました。",
  "extraExampleMeaning": "Begitu saya keluar rumah, hujan tiba-tiba mulai turun.",
  "note": "急な変更 menerangkan perubahan; 急に降る menerangkan bagaimana hujan mulai turun. Untuk menyuruh orang bergegas, gunakan 急いで（いそいで）."
},
{
  "id": "n4-v-76",
  "term": "盛ん",
  "reading": "さかん",
  "meaning": "marak / banyak dilakukan",
  "category": "Kegiatan dan usaha",
  "example": "この町では冬でもテニスが盛んです。",
  "exampleReading": "この まち では ふゆ でも てにす が さかん です。",
  "exampleMeaning": "Di kota ini, tenis banyak dimainkan bahkan pada musim dingin.",
  "extraExample": "ここはお茶の生産が盛んな村です。",
  "extraExampleReading": "ここ は おちゃ の せいさん が さかんな むら です。",
  "extraExampleMeaning": "Ini desa yang banyak memproduksi teh.",
  "note": "活動が盛んです menggambarkan kegiatan yang banyak dilakukan di suatu tempat. Untuk menyatakan bahwa satu orang mahir bermain tenis, gunakan テニスが上手です."
},
{
  "id": "n4-v-77",
  "term": "一生懸命",
  "reading": "いっしょうけんめい",
  "meaning": "dengan sekuat tenaga / sungguh-sungguh",
  "category": "Kegiatan dan usaha",
  "example": "妹は大会のために一生懸命泳ぎました。",
  "exampleReading": "いもうと は たいかい の ため に いっしょうけんめい およぎました。",
  "exampleMeaning": "Adik perempuan saya berenang dengan sekuat tenaga untuk menghadapi perlombaan.",
  "extraExample": "みんなで一生懸命探しましたが、鍵は見つかりませんでした。",
  "extraExampleReading": "みんな で いっしょうけんめい さがしました が、かぎ は みつかりません でした。",
  "extraExampleMeaning": "Kami semua sudah mencari dengan sungguh-sungguh, tetapi kuncinya tidak ditemukan.",
  "note": "一生懸命 menerangkan besarnya usaha. Dalam 一生懸命探す, kata ini langsung mendahului kata kerja. Usaha keras tidak berarti hasilnya pasti berhasil."
},
{
  "id": "n4-v-78",
  "term": "十分",
  "reading": "じゅうぶん",
  "meaning": "cukup / memadai",
  "category": "Jumlah dan kecukupan",
  "example": "いすは五つあれば十分です。",
  "exampleReading": "いす は いつつ あれば じゅうぶん です。",
  "exampleMeaning": "Lima kursi sudah cukup.",
  "extraExample": "まだ十分な時間があるので、ゆっくり選んでください。",
  "extraExampleReading": "まだ じゅうぶんな じかん が ある ので、ゆっくり えらんで ください。",
  "extraExampleMeaning": "Waktunya masih cukup, jadi silakan pilih pelan-pelan.",
  "note": "十分な時間（じゅうぶんなじかん）berarti waktu yang cukup. Dalam 十分待つ, konteks menentukan apakah orang menunggu sepuluh menit（じゅっぷん）atau cukup lama（じゅうぶん）."
},
{
  "id": "n4-v-79",
  "term": "久しぶり",
  "reading": "ひさしぶり",
  "meaning": "setelah sekian lama",
  "category": "Jeda waktu dan pertemuan",
  "example": "久しぶりに兄と映画を見ました。",
  "exampleReading": "ひさしぶり に あに と えいが を みました。",
  "exampleMeaning": "Setelah sekian lama, saya akhirnya menonton film lagi bersama kakak laki-laki saya.",
  "extraExample": "「お久しぶりです。お元気でしたか。」",
  "extraExampleReading": "「おひさしぶり です。おげんき でした か。」",
  "extraExampleMeaning": "“Sudah lama kita tidak bertemu. Bagaimana kabar Anda selama ini?”",
  "note": "久しぶりに泳ぐ berarti berenang lagi setelah lama tidak berenang. Kalau maksudnya berenang untuk pertama kali, gunakan 初めて泳ぐ."
},
{
  "id": "n4-v-80",
  "term": "親切",
  "reading": "しんせつ",
  "meaning": "baik hati / suka membantu",
  "category": "Sikap terhadap orang lain",
  "example": "親切な店員が荷物を運んでくれました。",
  "exampleReading": "しんせつな てんいん が にもつ を はこんで くれました。",
  "exampleMeaning": "Pegawai toko yang baik hati membantu membawakan barang saya.",
  "extraExample": "道に迷った時、近所の人が親切に教えてくれました。",
  "extraExampleReading": "みち に まよった とき、きんじょ の ひと が しんせつに おしえて くれました。",
  "extraExampleMeaning": "Saat tersesat, orang di sekitar dengan baik hati memberi saya petunjuk.",
  "note": "親切な人 adalah orang yang bersikap baik dan membantu. 親切に教える menunjukkan cara memperlakukan orang lain. 優しい (N5) juga dapat berarti lembut; 丁寧 menekankan kesopanan atau ketelitian, bukan selalu bantuan."
},
{
  "id": "n4-v-81",
  "term": "楽しみ",
  "reading": "たのしみ",
  "meaning": "hal yang dinanti dengan senang hati",
  "category": "Harapan dan kesenangan",
  "example": "来週、友達と旅行するのが楽しみです。",
  "exampleReading": "らいしゅう、ともだち と りょこう する のが たのしみ です。",
  "exampleMeaning": "Saya menantikan perjalanan bersama teman minggu depan.",
  "extraExample": "また会えるのを楽しみにしています。",
  "extraExampleReading": "また あえる のを たのしみに しています。",
  "extraExampleMeaning": "Saya menantikan kesempatan bertemu lagi.",
  "note": "楽しみだ dan 楽しみにしている menunjukkan antisipasi dengan perasaan senang. 楽しい (N5) menerangkan sesuatu yang menyenangkan, sedangkan 楽しみ juga bisa berarti kesenangan sebagai nomina. Di sini fokusnya menantikan sesuatu."
}
];
for(const row of rows){const old=D.jlpt.N4.vocab.find(v=>v.id===row.id);if(old)Object.assign(old,row);else D.jlpt.N4.vocab.push(row);}
// Exclude competing translations while retaining every card for study and SRS.
const stop=new Set(['yang','atau','dari','untuk','dengan','secara','dalam','menurut','pembicara']);
function allowed(a,b){
  if(a.id===b.id||(a.term||a.kanji)===(b.term||b.kanji)||a.quizGroup&&a.quizGroup===b.quizGroup)return false;
  const words=c=>{
    const gloss=String(c.meaning||'').toLowerCase().replace(/\([^)]*\)/g,' ').trim();
    const tokens=gloss.split(/[^a-z]+/).filter(w=>w.length>=4&&!stop.has(w));
    return tokens.length?tokens:gloss?[gloss]:[]; // A short conjunction such as ‘atau’ is itself the gloss.
  };
  const x=words(a),y=words(b);return x.length>0&&y.length>0&&!x.some(w=>y.includes(w));
}
function primaryReading(c){return String(c.reading||c.term||c.kanji||'').split('・')[0].trim()}
function voice(c){return c.exampleReading?primaryReading(c)+'。'+c.exampleReading:primaryReading(c)}
window.TENKA_N4_QUIZ={allowed,primaryReading,voice};
})();
