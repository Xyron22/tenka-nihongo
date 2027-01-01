// Stage 10A-74: original Japanese situations for moving home.
(() => {
'use strict';
const level=window.TENKA_DATA?.jlpt?.N4;
if(!level)return;
function card(n,term,reading,meaning,a,b,note,quizAvoid=[]){
  return {id:'n4-v-'+n,term,reading,meaning,category:'Pindah rumah',example:a[0],exampleReading:a[1],exampleMeaning:a[2],
    extraExample:b[0],extraExampleReading:b[1],extraExampleMeaning:b[2],note,quizAvoid};
}
const cards=[
 card(200,'引っ越す','ひっこす','pindah tempat tinggal',
  ['来月、駅の近くに引っ越します。','らいげつ、えき の ちかく に ひっこします。','Bulan depan saya pindah ke dekat stasiun.'],
  ['去年、小さいアパートからこの家に引っ越しました。','きょねん、ちいさい あぱーと から この いえ に ひっこしました。','Tahun lalu saya pindah dari apartemen kecil ke rumah ini.'],
  'から menandai tempat asal; に atau へ menandai tujuan. 引っ越す berarti pindah tempat tinggal. Untuk mengangkut meja saja, gunakan 机を運ぶ.'),
 card(201,'比べる','くらべる','membandingkan dua hal',
  ['二つの部屋の家賃を比べました。','ふたつ の へや の やちん を くらべました。','Saya membandingkan uang sewa dua kamar.'],
  ['地図と写真を比べて、入口を探しました。','ちず と しゃしん を くらべて、いりぐち を さがしました。','Saya membandingkan peta dengan foto untuk mencari pintu masuk.'],
  'AとBを比べる menyebut dua hal yang dibandingkan. Kata 比べる saja belum memberi tahu mana yang lebih baik.'),
 card(202,'通う','かよう','rutin pergi ke suatu tempat',
  ['新しい家から会社までバスで通います。','あたらしい いえ から かいしゃ まで ばす で かよいます。','Dari rumah baru saya rutin pergi ke kantor naik bus.'],
  ['妹は週に二回、料理教室に通っています。','いもうと は しゅう に にかい、りょうりきょうしつ に かよって います。','Adik perempuan saya rutin ikut kelas memasak dua kali seminggu.'],
  '会社に通う berfokus pada perjalanan yang berulang. 駅の前を通る hanya menyebut tempat yang dilewati. 通う dibaca かよう; 通る dibaca とおる.',['n4-k-04']),
 card(203,'暖房','だんぼう','pemanas ruangan; mode pemanas',
  ['部屋が寒いので、暖房をつけました。','へや が さむい ので、だんぼう を つけました。','Karena kamar dingin, saya menyalakan pemanas.'],
  ['この部屋は暖房が使えますが、隣の部屋は冷房だけです。','この へや は だんぼう が つかえます が、となり の へや は れいぼう だけ です。','Pemanas bisa digunakan di kamar ini, tetapi kamar sebelah hanya punya pendingin.'],
  '暖房 menghangatkan ruangan; 冷房 mendinginkannya. エアコン menyebut alatnya. Periksa mode yang tersedia saat membaca iklan kamar.'),
 card(204,'冷える','ひえる','menjadi dingin',
  ['夜になると、窓の近くはよく冷えます。','よる に なる と、まど の ちかく は よく ひえます。','Pada malam hari, area dekat jendela menjadi dingin sekali.'],
  ['外で荷物を待っていたら、手が冷えました。','そと で にもつ を まって いたら、て が ひえました。','Saat saya menunggu barang di luar, tangan saya menjadi dingin.'],
  '手が冷える menyatakan perubahan suhu yang terjadi pada tangan. 飲み物を冷やす berarti seseorang mendinginkan minuman.'),
 card(205,'運ぶ','はこぶ','mengangkut atau membawa barang dari satu tempat ke tempat lain',
  ['二人で机を車まで運びました。','ふたり で つくえ を くるま まで はこびました。','Kami berdua mengangkut meja sampai ke mobil.'],
  ['本は重いので、小さい箱に入れて運びます。','ほん は おもい ので、ちいさい はこ に いれて はこびます。','Karena buku-bukunya berat, saya memasukkannya ke kotak kecil untuk dibawa.'],
  '運ぶ berfokus pada pemindahan benda. 届ける menekankan bahwa benda diantarkan ke tujuannya. Membawa seseorang ikut bersama biasa disebut 連れる.',['n4-k-08','n4-v-154','n4-v-181']),
 card(206,'変える','かえる','mengubah sesuatu',
  ['引っ越しの日を土曜日から日曜日に変えました。','ひっこし の ひ を どようび から にちようび に かえました。','Saya mengubah hari pindahan dari Sabtu menjadi Minggu.'],
  ['机の向きを変えると、窓がよく見えます。','つくえ の むき を かえる と、まど が よく みえます。','Jika arah meja diubah, jendela bisa terlihat jelas.'],
  '日を変える: seseorang mengubah harinya. 日が変わる: harinya berubah. 帰る juga dibaca かえる, tetapi artinya pulang. Perhatikan objek dan konteks.',['n4-v-207','n5-v-13']),
 card(207,'変わる','かわる','berubah; menjadi berbeda',
  ['工事でバスの乗り場が変わりました。','こうじ で ばす の のりば が かわりました。','Karena ada pekerjaan konstruksi, tempat naik bus berubah.'],
  ['住所は変わりましたが、電話番号は同じです。','じゅうしょ は かわりました が、でんわばんごう は おなじ です。','Alamat saya berubah, tetapi nomor telepon saya tetap sama.'],
  '乗り場が変わる menerangkan perubahan tanpa menyebut siapa yang melakukannya. 乗り場を変える menyebut tindakan mengubah tempat naik.',['n4-v-206'])
];
for(const c of cards)if(!level.vocab.some(x=>x.id===c.id))level.vocab.push(c);
function task(id,title,jp,kana,idn,question,correct,wrong,why){return{id,title,jp,kana,idn,question,correct,wrong,why};}
window.TENKA_N4_MOVING={
 id:'pindah-rumah',title:'Pindah rumah dan memilih layanan',intro:'Bandingkan kamar dan biaya angkut, lalu ikuti arahan tentang kunci, jadwal, dan barang yang dibawa.',
 cardsLabel:'Pelajari kosakata pindah rumah',deckHint:'untuk memilih kamar dan mengatur pindahan',
 readingLabel:'Baca petunjuk pindahan',listeningLabel:'Simak rencana pindah rumah',
 vocab:[...cards.map(c=>c.id),'n4-v-118','n4-v-119','n4-v-177','n4-v-179'],
 reading:[
  task('pilih-kamar','Tiga kamar yang tersedia','青の部屋：会社まで徒歩十分。冷房だけ。緑の部屋：会社まで徒歩十五分。冷房と暖房。白の部屋：会社まで徒歩二十分。冷房と暖房。',
   'あお の へや：かいしゃ まで とほ じゅっぷん。れいぼう だけ。みどり の へや：かいしゃ まで とほ じゅうごふん。れいぼう と だんぼう。しろ の へや：かいしゃ まで とほ にじゅっぷん。れいぼう と だんぼう。',
   'Kamar biru: 10 menit jalan kaki ke kantor, hanya pendingin. Kamar hijau: 15 menit, pendingin dan pemanas. Kamar putih: 20 menit, pendingin dan pemanas.',
   'Kamu ingin berjalan kaki ke kantor paling lama 15 menit dan perlu pemanas. Kamar mana yang memenuhi keduanya?','Kamar hijau.',['Kamar biru.','Kamar putih.','Kamar biru dan kamar hijau.'],'Biru lebih dekat tetapi hanya punya 冷房. Putih punya 暖房 tetapi perlu 20 menit. Hijau tepat di batas 15 menit dan punya pemanas.'),
  task('ongkos','Dua penawaran angkutan','さくら便は四千円ですが、階段を使うと千円多くかかります。そら便は階段を使っても四千五百円です。ほかにお金はかかりません。',
   'さくらびん は よんせんえん です が、かいだん を つかう と せんえん おおく かかります。そらびん は かいだん を つかっても よんせんごひゃくえん です。ほか に おかね は かかりません。',
   'Jasa Sakura memasang tarif 4.000 yen dan menambah 1.000 yen jika memakai tangga. Jasa Sora tetap 4.500 yen meskipun memakai tangga. Tidak ada biaya lain.',
   'Barang harus diangkut lewat tangga. Jasa mana yang lebih murah dan berapa selisihnya?','Sora, lebih murah 500 yen.',['Sakura, lebih murah 500 yen.','Sora, lebih murah 1.000 yen.','Keduanya sama mahal.'],'Dengan tangga, Sakura berharga 4.000 + 1.000 = 5.000 yen. Sora tetap 4.500 yen. Bandingkan tarif akhir.'),
  task('kunci','Pesan dari pengelola','日曜日に引っ越す方へ。日曜日は事務所が閉まっています。土曜日の午後一時から四時までの間に、事務所へ鍵を取りに来てください。新しい部屋に入れるのは日曜日からです。',
   'にちようび に ひっこす かた へ。にちようび は じむしょ が しまって います。どようび の ごご いちじ から よじ まで の あいだ に、じむしょ へ かぎ を とり に きて ください。あたらしい へや に はいれる の は にちようび から です。',
   'Bagi yang akan pindah pada Minggu: kantor tutup pada hari itu. Ambil kunci di kantor pada Sabtu antara pukul satu dan empat sore. Kamar baru boleh dimasuki mulai Minggu.',
   'Rencana mana yang sesuai dengan pemberitahuan?','Ambil kunci Sabtu pukul dua siang, masuk kamar Minggu.',['Ambil kunci Sabtu pukul dua siang dan langsung masuk kamar.','Ambil kunci Minggu pukul dua siang dan langsung masuk kamar.','Ambil kunci Sabtu pukul lima sore, masuk kamar Minggu.'],'Sabtu pukul dua berada dalam rentang 13.00–16.00 untuk pengambilan kunci. 日曜日から berarti izin masuk baru berlaku mulai Minggu.')],
 listening:[
  task('jemput','Telepon dari jasa angkutan','「明日は十時に古い家へ行く予定でしたが、十一時に変えてもいいですか。」「はい。新しい家ではなく、古い家で待てばいいですね。」「そうです。よろしくお願いします。」',
   '「あした は じゅうじ に ふるい いえ へ いく よてい でした が、じゅういちじ に かえても いい です か。」「はい。あたらしい いえ では なく、ふるい いえ で まてば いい です ね。」「そう です。よろしく おねがい します。」',
   '“Besok kami tadinya akan datang ke rumah lama pukul sepuluh. Bolehkah diubah menjadi pukul sebelas?” “Baik. Jadi saya menunggu di rumah lama, bukan rumah baru, ya?” “Betul. Terima kasih.”',
   'Di mana dan pukul berapa pelanggan menunggu besok?','Di rumah lama pukul sebelas.',['Di rumah lama pukul sepuluh.','Di rumah baru pukul sebelas.','Di rumah baru pukul sepuluh.'],'十一時に変えてもいいですか mengusulkan jam baru dan disetujui. 古い家で待てばいいですね memastikan lokasinya tetap rumah lama.'),
  task('berangkat','Perjalanan ke kantor','「引っ越したら、どうやって会社に通うの。」「前は電車だったけど、新しい家からはバス一本で行けるよ。雨の日も同じバスで行くつもり。」「今日は？」「今日は休みだから行かないよ。」',
   '「ひっこしたら、どうやって かいしゃ に かよう の。」「まえ は でんしゃ だった けど、あたらしい いえ から は ばす いっぽん で いける よ。あめ の ひ も おなじ ばす で いく つもり。」「きょう は？」「きょう は やすみ だから いかない よ。」',
   '“Setelah pindah, bagaimana kamu berangkat ke kantor?” “Dulu naik kereta, tetapi dari rumah baru bisa langsung naik satu bus. Saat hujan pun aku berencana naik bus yang sama.” “Kalau hari ini?” “Hari ini libur, jadi tidak pergi.”',
   'Bagaimana rencana perjalanan rutinnya setelah pindah?','Naik bus langsung, termasuk saat hujan.',['Selalu naik kereta seperti dulu.','Naik bus lalu pindah ke kereta.','Saat hujan ia tidak pergi ke kantor.'],'前は menandai kebiasaan lama. バス一本 berarti cukup satu bus. Hari ini ia tidak pergi karena libur, bukan karena hujan.'),
  task('barang-dahulu','Arahan saat truk tiba','「先に本の箱を運びますか。」「いいえ、本はあとでいいです。まず赤い椅子を玄関の中へ運んでください。机は大きいので、もう一人来てから一緒に運びましょう。」',
   '「さき に ほん の はこ を はこびます か。」「いいえ、ほん は あと で いい です。まず あかい いす を げんかん の なか へ はこんで ください。つくえ は おおきい ので、もう ひとり きて から いっしょ に はこびましょう。」',
   '“Kotak buku diangkut dulu?” “Tidak, buku nanti saja. Tolong bawa kursi merah dulu ke dalam area pintu masuk. Meja besar, jadi kita angkut bersama setelah satu orang lagi datang.”',
   'Apa yang diminta untuk dilakukan terlebih dahulu?','Membawa kursi merah ke dalam area pintu masuk.',['Membawa kotak buku ke dalam area pintu masuk.','Membawa kursi merah ke luar rumah.','Langsung membawa meja besar sendirian.'],'まず menunjuk tugas pertama: kursi merah dibawa ke 玄関の中. Buku menyusul; meja menunggu satu orang lagi.')]
};
})();
