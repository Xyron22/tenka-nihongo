// Stage 10A-72. Original TENKA lessons; see docs/N4_TRANSIT_SOURCES.md.
(() => {
'use strict';
const level=window.TENKA_DATA?.jlpt?.N4;
if(!level)return;
const word=(term,reading,meaning)=>({term,reading,meaning});
const bushu=(symbol,name,number,meaning)=>({symbol,name,number,meaning});
const road=bushu('辶','しんにょう',162,'jalan atau gerak; bentuk komponen dari 辵');
function card(id,kanji,reading,onyomi,kunyomi,meaning,bushu,strokeCount,components,mnemonic,words,first,second,note,quizAvoid=[]){
  return {id,kanji,reading,onyomi,kunyomi,meaning,bushu,strokeCount,components,mnemonic,words,
    example:first[0],exampleReading:first[1],exampleMeaning:first[2],
    extraExample:second[0],extraExampleReading:second[1],extraExampleMeaning:second[2],
    note,quizAvoid,kanjiSource:'transit',category:'Perjalanan'};
}
const cards=[
 card('n4-k-02','歩','あるく・ほ',['ホ'],['あるく'],'berjalan kaki',bushu('止','とめる',77,'berhenti'),8,['止 di atas','少 di bawah'],'Bayangkan berhenti di tanda 止, lalu berjalan beberapa langkah kecil lagi.',
  [word('歩く','あるく','berjalan kaki'),word('徒歩','とほ','dengan berjalan kaki'),word('散歩','さんぽ','jalan-jalan')],
  ['駅から家まで歩いて帰りました。','えき から いえ まで あるいて かえりました。','Saya pulang berjalan kaki dari stasiun sampai rumah.'],
  ['ここから駅まで徒歩で十分です。','ここ から えき まで とほ で じゅっぷん です。','Dari sini ke stasiun perlu sepuluh menit berjalan kaki.'],'Pada petunjuk perjalanan, 徒歩 dibaca とほ. Dalam 散歩, kata utuhnya dibaca さんぽ.'),
 card('n4-k-03','走','はしる・そう',['ソウ'],['はしる'],'berlari; melaju (kendaraan)',bushu('走','はしる',156,'berlari'),7,['bagian atas mirip 土','sapuan panjang ke kanan di bawah'],'Bayangkan tanah sebagai garis start dan sapuan panjang sebagai langkah pertama pelari.',
  [word('走る','はしる','berlari; melaju'),word('走行中','そうこうちゅう','sedang melaju, untuk kendaraan')],
  ['弟は家からバス停まで走りました。','おとうと は いえ から ばすてい まで はしりました。','Adik laki-laki saya berlari dari rumah sampai halte.'],
  ['この道を青いバスが走っています。','この みち を あおい ばす が はしって います。','Sebuah bus biru sedang melaju di jalan ini.'],'走る dengan orang sebagai subjek berarti berlari. Untuk kendaraan, terjemahkan sesuai konteks: melaju atau beroperasi.',['n4-v-161']),
 card('n4-k-04','通','とおる・かよう・つう',['ツウ'],['とおる','かよう'],'melintas; pergi secara rutin',road,10,['辶 di luar','甬 di dalam'],'Bayangkan sapuan 辶 sebagai rute bus yang melewati bangunan berbentuk 甬.',
  [word('通る','とおる','melewati tempat'),word('通う','かよう','pergi ke suatu tempat secara rutin'),word('通学','つうがく','perjalanan rutin ke sekolah')],
  ['このバスは橋を通ります。','この ばす は はし を とおります。','Bus ini melewati jembatan.'],
  ['兄は電車で学校に通っています。','あに は でんしゃ で がっこう に かよって います。','Kakak laki-laki saya rutin pergi ke sekolah naik kereta.'],'通る menunjukkan rute yang dilewati. Kata itu saja belum memberi tahu apakah kendaraan berhenti. 通う menunjukkan perjalanan yang berulang.',['n4-v-168']),
 card('n4-k-05','待','まつ・たい',['タイ'],['まつ'],'menunggu',bushu('彳','ぎょうにんべん',60,'langkah'),9,['彳 di kiri','寺 di kanan'],'Bayangkan langkah kecil berhenti di depan kuil 寺 untuk menunggu teman.',
  [word('待つ','まつ','menunggu'),word('待合室','まちあいしつ','ruang tunggu'),word('招待','しょうたい','undangan; mengundang')],
  ['雨なので、駅の中で待ちましょう。','あめ なので、えき の なか で まちましょう。','Karena hujan, mari menunggu di dalam stasiun.'],
  ['待合室で友達と会いました。','まちあいしつ で ともだち と あいました。','Saya bertemu teman di ruang tunggu.'],'駅で待つ menyebut tempat menunggu. バスを待つ menyebut yang ditunggu.'),
 card('n4-k-06','発','はつ',['ハツ'],[],'berangkat (penanda jadwal)',bushu('癶','はつがしら',105,'bagian atas pada 発'),9,['癶 di atas','dua garis mendatar dan bentuk seperti kaki di bawah'],'Bayangkan dua kaki di bawah melangkah keluar saat papan keberangkatan menyala.',
  [word('出発','しゅっぱつ','keberangkatan; berangkat'),word('発車','はっしゃ','keberangkatan kendaraan'),word('九時発','くじはつ','berangkat pukul sembilan')],
  ['妹は九時発の電車に乗ります。','いもうと は くじはつ の でんしゃ に のります。','Adik perempuan saya naik kereta yang berangkat pukul sembilan.'],
  ['次のバスは駅の東口から発車します。','つぎ の ばす は えき の ひがしぐち から はっしゃ します。','Bus berikutnya berangkat dari pintu timur stasiun.'],'九時発 menyebut jam keberangkatan. Perhatikan っ kecil pada 出発 dan 発車.'),
 card('n4-k-07','着','つく・ちゃく・きる',['チャク'],['つく','きる'],'tiba (perjalanan); mengenakan (pakaian)',bushu('目','め',109,'mata; indeks klasik'),12,['bagian atas mirip 羊 dengan sapuan miring','目 di bawah'],'Bayangkan mata 目 penumpang mencari nama stasiun untuk memastikan sudah tiba.',
  [word('着く','つく','tiba'),word('到着','とうちゃく','kedatangan; tiba'),word('着る','きる','mengenakan pakaian')],
  ['バスは八時に駅に着きました。','ばす は はちじ に えき に つきました。','Bus tiba di stasiun pukul delapan.'],
  ['駅に到着したら、電話してください。','えき に とうちゃく したら、でんわ して ください。','Kalau sudah tiba di stasiun, tolong telepon.'],'駅に着く: tiba di stasiun. かばんに泥が付く: lumpur menempel pada tas. Pada jadwal, 着 dibaca ちゃく. Kamus Nelson mengindeks 着 di 羊, berbeda dari indeks klasik 目.',['n4-v-159']),
 card('n4-k-08','運','はこぶ・うん',['ウン'],['はこぶ'],'mengangkut barang',road,12,['辶 di luar','軍 di dalam, dengan bentuk 車'],'Bayangkan 車 di dalam 軍 seperti troli penuh koper. Sapuan panjang 辶 adalah jalan yang dilaluinya.',
  [word('運ぶ','はこぶ','membawa dari satu tempat ke tempat lain'),word('運転','うんてん','mengemudikan; pengoperasian')],
  ['荷物を駅の入口まで運びました。','にもつ を えき の いりぐち まで はこびました。','Saya membawa barang bawaan sampai pintu masuk stasiun.'],
  ['父は駅まで車を運転しました。','ちち は えき まで くるま を うんてん しました。','Ayah mengemudikan mobil sampai stasiun.'],'荷物を運ぶ berfokus pada barang yang dipindahkan; 車を運転する berfokus pada mengemudikan kendaraan.'),
 card('n4-k-09','転','ころぶ・てん',['テン'],['ころぶ','ころがる'],'terjatuh; berguling',bushu('車','くるまへん',159,'kendaraan; 車 di kiri'),11,['車 di kiri','云 di kanan'],'Bayangkan roda 車 bergulir melintasi dua garis mendatar pada 云 seperti garis cat di jalan.',
  [word('転ぶ','ころぶ','terjatuh'),word('転がる','ころがる','berguling'),word('自転車','じてんしゃ','sepeda')],
  ['駅の階段で滑って転びました。','えき の かいだん で すべって ころびました。','Saya terpeleset dan terjatuh di tangga stasiun.'],
  ['坂の上からボールが転がってきました。','さか の うえ から ぼーる が ころがって きました。','Sebuah bola menggelinding ke arah saya dari atas tanjakan.'],'転ぶ untuk terjatuh; 転がる untuk berguling. Untuk belok di persimpangan, gunakan 曲がる.',['n4-v-44','n4-v-147'])
];
for(const c of cards){if(!level.kanji.some(k=>k.id===c.id))level.kanji.push(c);}
function task(id,title,jp,kana,idn,question,correct,wrong,why){return{id,title,jp,kana,idn,question,correct,wrong,why};}
window.TENKA_N4_TRANSIT={
 id:'transportasi',title:'Mencari jalan dan naik kendaraan',intro:'Baca papan jadwal, ikuti petunjuk belok, dan tentukan kendaraan yang harus dinaiki. Nama tempat dan jadwal di sini adalah contoh latihan.',
 cardsLabel:'Pelajari kanji dan kata perjalanan',deckHint:'untuk membaca rute dan jadwal',
 readingLabel:'Baca jadwal dan petunjuk jalan',listeningLabel:'Simak pengumuman perjalanan',
 kanji:cards.map(c=>c.id),vocab:['n4-v-145','n4-v-168','n4-v-36','n4-v-01'],
 reading:[
 task('batas-tiba','Jadwal bus pagi','午前のバス（駅前発 → 図書館前着）：8:05 → 8:25 ／ 8:15 → 8:40 ／ 8:25 → 8:50 ／ 8:35 → 9:00。','ごぜん の ばす（えきまえ はつ → としょかんまえ ちゃく）：はちじ ごふん → はちじ にじゅうごふん ／ はちじ じゅうごふん → はちじ よんじゅっぷん ／ はちじ にじゅうごふん → はちじ ごじゅっぷん ／ はちじ さんじゅうごふん → くじ。','Bus pagi dari depan stasiun ke depan perpustakaan. Waktu berangkat dan tiba: 08.05–08.25, 08.15–08.40, 08.25–08.50, dan 08.35–09.00.','Kamu baru sampai di halte depan stasiun pukul 08.10. Bus mana yang masih bisa kamu naiki agar tiba di depan perpustakaan sebelum 08.45?','Bus pukul 08.15.',['Bus pukul 08.05.','Bus pukul 08.25.','Bus pukul 08.35.'],'発 adalah jam berangkat, 着 jam tiba. Bus pertama sudah berangkat; hanya bus 08.15 yang masih bisa dinaiki dan tiba sebelum 08.45, yaitu 08.40.'),
 task('belokan-bank','Petunjuk dari pintu timur','駅の東口を出て、まっすぐ進んでください。銀行の手前では曲がりません。銀行の前を通ってから、最初の角を左に曲がると、右に図書館があります。','えき の ひがしぐち を でて、まっすぐ すすんで ください。ぎんこう の てまえ では まがりません。ぎんこう の まえ を とおって から、さいしょ の かど を ひだり に まがる と、みぎ に としょかん が あります。','Keluar dari pintu timur dan jalan lurus. Jangan berbelok sebelum bank. Setelah melewati bank, belok kiri di tikungan pertama. Perpustakaan ada di kanan.','Di mana kamu harus berbelok menuju perpustakaan?','Di tikungan pertama setelah bank, ke kiri.',['Sebelum bank, ke kiri.','Di tikungan pertama setelah bank, ke kanan.','Sebelum bank, ke kanan.'],'通ってから menempatkan belokan setelah bank. 左 adalah arah belok; 右 posisi perpustakaan setelah belok.'),
 task('sambungan-bus','Perubahan layanan kereta','今日は工事のため、川口駅から港駅まで電車は走っていません。山田駅から川口駅までは、いつもどおり電車で行けます。港駅へ行く人は、川口駅の西口でバスに乗り換えてください。','きょう は こうじ の ため、かわぐちえき から みなとえき まで でんしゃ は はしって いません。やまだえき から かわぐちえき まで は、いつもどおり でんしゃ で いけます。みなとえき へ いく ひと は、かわぐちえき の にしぐち で ばす に のりかえて ください。','Karena ada pekerjaan konstruksi, kereta antara Kawaguchi dan Minato tidak beroperasi hari ini. Kereta dari Yamada ke Kawaguchi berjalan seperti biasa. Untuk ke Minato, pindah ke bus di pintu barat Stasiun Kawaguchi.','Kamu berangkat dari Yamada menuju Minato. Bagaimana rutenya hari ini?','Naik kereta ke Kawaguchi, lalu pindah ke bus di pintu barat.',['Tetap di kereta dari Yamada sampai Minato.','Naik kereta ke Kawaguchi, lalu pindah ke bus di pintu timur.','Naik bus ke Kawaguchi, lalu lanjut dengan kereta ke Minato.'],'Kereta dari Yamada masih sampai di Kawaguchi. 川口駅の西口 menentukan tempat pindah ke bus untuk bagian yang tidak dilayani kereta.')],
 listening:[
 task('tujuan-akhir','Pengumuman di peron','二番線に着く電車は、この駅までです。その先には行きません。空港へ行く方は、向かい側の三番線でお待ちください。空港行きの電車は三番線から出ます。','にばんせん に つく でんしゃ は、この えき まで です。その さき に は いきません。くうこう へ いく かた は、むかいがわ の さんばんせん で おまち ください。くうこうゆき の でんしゃ は さんばんせん から でます。','Kereta yang tiba di jalur dua mengakhiri perjalanan di stasiun ini. Penumpang tujuan bandara diminta menunggu di jalur tiga di seberang. Kereta ke bandara berangkat dari jalur tiga.','Apa yang perlu dilakukan penumpang tujuan bandara?','Menunggu di jalur tiga; kereta di jalur dua berakhir di sini.',['Menunggu di jalur dua; kereta yang datang langsung menuju bandara.','Naik kereta di jalur tiga, lalu wajib pindah lagi di stasiun berikutnya.','Naik kereta di jalur dua lalu pindah di stasiun berikutnya.'],'この駅まで membatasi perjalanan kereta jalur dua. 三番線でお待ちください memberi petunjuk bagi penumpang tujuan bandara.'),
 task('mengejar-kereta','Percakapan sebelum berangkat','「九時の電車に間に合うかな。」「今は八時四十分だよ。ここから駅まで歩いて十分。バスは八時五十五分まで来ないよ。」「じゃあ、バスを待たないで歩いて行こう。」「うん。走らなくても大丈夫だね。」','「くじ の でんしゃ に まにあう かな。」「いま は はちじ よんじゅっぷん だ よ。ここ から えき まで あるいて じゅっぷん。ばす は はちじ ごじゅうごふん まで こない よ。」「じゃあ、ばす を またない で あるいて いこう。」「うん。はしらなくても だいじょうぶ だ ね。」','“Apa kita sempat naik kereta pukul sembilan?” “Sekarang 08.40. Jalan kaki ke stasiun sepuluh menit. Bus baru datang pukul 08.55.” “Kalau begitu ayo jalan kaki saja tanpa menunggu bus.” “Ya. Kita tidak perlu berlari.”','Apa yang akhirnya mereka sepakati?','Berjalan kaki sekarang tanpa perlu berlari.',['Menunggu bus sampai 08.55.','Berlari karena berjalan kaki tidak cukup cepat.','Menunggu kereta berikutnya karena kereta pukul sembilan sudah berangkat.'],'待たないで歩いて行こう adalah keputusan mereka. Berjalan sepuluh menit dari 08.40 berarti tiba sekitar 08.50, sebelum kereta pukul sembilan.'),
 task('lewat-tanpa-berhenti','Pesan dari teman di bus','さっき運転手さんに聞いたよ。このバスは駅の前を通るけど、そこには止まらないんだって。駅に行くなら、次の郵便局前で降りて、橋を渡るといいよ。','さっき うんてんしゅさん に きいた よ。この ばす は えき の まえ を とおる けど、そこ に は とまらない ん だって。えき に いく なら、つぎ の ゆうびんきょくまえ で おりて、はし を わたる と いい よ。','Tadi aku bertanya kepada sopir. Katanya bus lewat di depan stasiun, tetapi tidak berhenti di sana. Kalau mau ke stasiun, turunlah di halte berikutnya di depan kantor pos, lalu seberangi jembatan.','Kamu ingin ke stasiun. Apa saran temanmu?','Turun di depan kantor pos, lalu seberangi jembatan.',['Tetap di bus dan turun tepat di depan stasiun.','Turun satu halte setelah kantor pos, lalu seberangi jembatan.','Turun di depan kantor pos tetapi jangan menyeberangi jembatan.'],'通る hanya menyebut rute. そこには止まらない memastikan penumpang tidak bisa turun di depan stasiun; 郵便局前で降りて menyebut tempat turun.')],
};
})();
