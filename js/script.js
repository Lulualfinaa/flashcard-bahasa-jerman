/* Flashcard Bahasa Jerman A1 — logika aplikasi: data 324 kartu, reading teks panjang, kuis, tulis, artikel, simulasi Goethe, progres localStorage. */
(function(){
  "use strict";

  var BAB = {
    1:"Bab 1 · Perkenalan & Sapaan",
    2:"Bab 2 · Angka, Waktu & Tanggal",
    3:"Bab 3 · Keluarga & Orang",
    4:"Bab 4 · Keseharian & Jam",
    5:"Bab 5 · Makan, Minum & Belanja",
    6:"Bab 6 · Kerja & Profesi",
    7:"Bab 7 · Rumah & Kota",
    8:"Bab 8 · Hobi & Cuaca",
    9:"Bab 9 · Kesehatan & Pakaian",
    10:"Bab 10 · Perjalanan & Arah"
  };

  /* ================= KALIMAT ================= */
  var KALIMAT = [
    /* Bab 1 */
    {bab:1,de:"Hallo! Ich heiße Sari.",id:"Halo! Nama saya Sari.",baca:"ha-lo ikh hai-se Sari"},
    {bab:1,de:"Ich komme aus Indonesien.",id:"Saya berasal dari Indonesia.",baca:"ikh ko-me aus in-do-ne-zi-en"},
    {bab:1,de:"Ich wohne in Bandung.",id:"Saya tinggal di Bandung.",baca:"ikh vo-ne in Bandung"},
    {bab:1,de:"Ich bin sechsundzwanzig Jahre alt.",id:"Saya berumur 26 tahun.",baca:"ikh bin zeks-unt-tsvan-tsikh ya-re alt",note:"sechsundzwanzig = 26. Pelan-pelan aja: zeks-unt-tsvan-tsikh."},
    {bab:1,de:"Ich habe Wirtschaft an der Universität studiert.",id:"Saya telah kuliah Ekonomi di universitas.",baca:"ikh ha-be virt-shaft an der u-ni-ver-zi-tet shtu-dirt"},
    {bab:1,de:"Ich liebe Kaffee mit Milch und Zucker.",id:"Saya suka sekali kopi dengan susu dan gula.",baca:"ikh li-be ka-fe mit milkh unt tsu-ker"},
    {bab:1,de:"Guten Morgen!",id:"Selamat pagi!",baca:"gu-ten mor-gen"},
    {bab:1,de:"Guten Tag!",id:"Selamat siang!",baca:"gu-ten tak"},
    {bab:1,de:"Guten Abend!",id:"Selamat sore/malam!",baca:"gu-ten a-bent"},
    {bab:1,de:"Wie geht es dir?",id:"Apa kabar?",baca:"vi get es dir",note:"dir dibaca pendek “dir” — bukan “dear”, bukan “dia”."},
    {bab:1,de:"Mir geht es gut, danke.",id:"Kabarku baik, terima kasih.",baca:"mir get es gut, dang-ke"},
    {bab:1,de:"Und dir?",id:"Dan kamu?",baca:"unt dir"},
    {bab:1,de:"Wie heißt du? Woher kommst du?",id:"Siapa namamu? Kamu berasal dari mana?",baca:"vi haist du? vo-her komst du?"},
    {bab:1,de:"Ich spreche Indonesisch und ein bisschen Deutsch.",id:"Saya bicara bahasa Indonesia dan sedikit bahasa Jerman.",baca:"ikh shpre-khe in-do-ne-zish unt ain bis-khen doitsh"},
    {bab:1,de:"Freut mich! Auf Wiedersehen!",id:"Senang bertemu! Sampai jumpa!",baca:"froit mikh! auf vi-der-ze-en"},
    {bab:1,de:"Entschuldigung, wie bitte?",id:"Permisi / maaf, apa? (minta diulang)",baca:"ent-shul-di-gung, vi bi-te"},
    /* Bab 2 */
    {bab:2,de:"eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn",id:"satu, dua, tiga, empat, lima, enam, tujuh, delapan, sembilan, sepuluh",baca:"ains, tsvai, drai, fir, fynf, zeks, zi-ben, akht, noin, tsen"},
    {bab:2,de:"elf, zwölf, dreizehn, zwanzig, dreißig, hundert",id:"sebelas, dua belas, tiga belas, dua puluh, tiga puluh, seratus",baca:"elf, tsvoelf, drai-tsen, tsvan-tsikh, drai-sikh, hun-dert"},
    {bab:2,de:"Heute ist Montag. Morgen ist Dienstag.",id:"Hari ini Senin. Besok Selasa.",baca:"hoi-te ist mon-tak. mor-gen ist dins-tak"},
    {bab:2,de:"Am Wochenende habe ich frei.",id:"Di akhir pekan saya libur.",baca:"am vo-khen-en-de ha-be ikh frai"},
    {bab:2,de:"Mein Geburtstag ist im Juni.",id:"Ulang tahun saya di bulan Juni.",baca:"main ge-burts-tak ist im yu-ni"},
    {bab:2,de:"Der Termin ist am dritten Mai um zehn Uhr.",id:"Janji temu/jadwalnya tanggal 3 Mei jam 10.",baca:"der ter-min ist am dri-ten mai um tsen ur"},
    {bab:2,de:"Wie viel Uhr ist es? Es ist halb neun.",id:"Jam berapa? Jam setengah sembilan (08.30).",baca:"vi fil ur ist es? es ist halp noin",note:"Hati-hati: halb neun = 08.30, bukan 09.30. “Setengah menuju sembilan”."},
    {bab:2,de:"Das kostet fünfzehn Euro fünfzig.",id:"Harganya 15 euro 50 sen.",baca:"das kos-tet fynf-tsen oi-ro fynf-tsikh"},
    /* Bab 3 */
    {bab:3,de:"Das ist meine Mutter. Sie heißt Sinta.",id:"Ini ibu saya. Namanya Sinta.",baca:"das ist mai-ne mu-ter. zi haist Sinta"},
    {bab:3,de:"Mein Vater arbeitet in einem Büro.",id:"Ayah saya bekerja di kantor.",baca:"main fa-ter ar-bai-tet in ai-nem by-ro"},
    {bab:3,de:"Ich habe eine Schwester. Sie ist jünger als ich.",id:"Saya punya satu saudara perempuan. Dia lebih muda dari saya.",baca:"ikh ha-be ai-ne shves-ter. zi ist yung-er als ikh"},
    {bab:3,de:"Meine Freundin ist sehr nett und lustig.",id:"Teman perempuan saya sangat baik dan lucu.",baca:"mai-ne froin-din ist zer net unt lus-tikh"},
    {bab:3,de:"Hast du Kinder? Nein, ich habe keine Kinder.",id:"Kamu punya anak? Tidak, saya tidak punya anak.",baca:"hast du kin-der? nain, ikh ha-be kai-ne kin-der"},
    {bab:3,de:"Er ist groß und sie ist klein.",id:"Dia (laki-laki) tinggi dan dia (perempuan) kecil/pendek.",baca:"er ist gros unt zi ist klain"},
    {bab:3,de:"Wir sind eine kleine Familie.",id:"Kami keluarga kecil.",baca:"vir zint ai-ne klai-ne fa-mi-li-e"},
    /* Bab 4 */
    {bab:4,de:"Ich stehe um sechs Uhr auf.",id:"Saya bangun jam enam.",baca:"ikh shte-e um zeks ur auf",note:"aufstehen = bangun. Kata auf pindah ke akhir kalimat."},
    {bab:4,de:"Dann frühstücke ich und trinke Kaffee.",id:"Lalu saya sarapan dan minum kopi.",baca:"dan fry-shty-ke ikh unt tring-ke ka-fe"},
    {bab:4,de:"Ich fahre mit dem Bus zur Arbeit.",id:"Saya naik bus ke tempat kerja.",baca:"ikh fa-re mit dem bus tsur ar-bait"},
    {bab:4,de:"Am Abend koche ich und sehe fern.",id:"Malam hari saya masak dan nonton TV.",baca:"am a-bent ko-khe ikh unt ze-e fern"},
    {bab:4,de:"Ich gehe um elf Uhr ins Bett.",id:"Saya pergi tidur jam sebelas malam.",baca:"ikh ge-e um elf ur ins bet"},
    {bab:4,de:"Wann beginnt der Kurs? Um neun Uhr.",id:"Kapan kursusnya mulai? Jam sembilan.",baca:"van be-gint der kurs? um noin ur"},
    {bab:4,de:"Ich habe heute viel zu tun.",id:"Saya banyak urusan hari ini.",baca:"ikh ha-be hoi-te fil tsu tun"},
    {bab:4,de:"Am Sonntag schlafe ich lange.",id:"Hari Minggu saya tidur lama (bangun siang).",baca:"am zon-tak shla-fe ikh lang-e"},
    /* Bab 5 */
    {bab:5,de:"Ich möchte einen Kaffee, bitte.",id:"Saya mau satu kopi, tolong.",baca:"ikh moekh-te ai-nen ka-fe, bi-te"},
    {bab:5,de:"Was möchten Sie trinken?",id:"Anda mau minum apa?",baca:"vas moekh-ten zi tring-ken"},
    {bab:5,de:"Ich hätte gern ein Wasser ohne Kohlensäure.",id:"Saya mau air putih tanpa soda.",baca:"ikh he-te gern ain va-ser o-ne ko-len-zoi-re"},
    {bab:5,de:"Die Rechnung, bitte. Zusammen oder getrennt?",id:"Bonnya, tolong. Bayar bersama atau terpisah?",baca:"di rekh-nung, bi-te. tsu-za-men o-der ge-trent"},
    {bab:5,de:"Ich kaufe Brot, Käse und Äpfel im Supermarkt.",id:"Saya beli roti, keju, dan apel di supermarket.",baca:"ikh kau-fe brot, ke-ze unt ep-fel im zu-per-markt"},
    {bab:5,de:"Wie viel kostet das Kilo Tomaten?",id:"Berapa harga sekilo tomat?",baca:"vi fil kos-tet das ki-lo to-ma-ten"},
    {bab:5,de:"Das ist zu teuer. Haben Sie etwas Billigeres?",id:"Itu terlalu mahal. Ada yang lebih murah?",baca:"das ist tsu toi-er. ha-ben zi et-vas bi-li-ge-res"},
    {bab:5,de:"Guten Appetit! Das schmeckt sehr gut.",id:"Selamat makan! Ini enak sekali.",baca:"gu-ten a-pe-tit! das shmekt zer gut"},
    /* Bab 6 */
    {bab:6,de:"Was sind Sie von Beruf?",id:"Apa pekerjaan Anda?",baca:"vas zint zi fon be-ruf"},
    {bab:6,de:"Ich suche eine Arbeit im Büro.",id:"Saya mencari pekerjaan di kantor.",baca:"ikh zu-khe ai-ne ar-bait im by-ro"},
    {bab:6,de:"Ich kann gut mit dem Computer arbeiten.",id:"Saya bisa bekerja dengan komputer dengan baik.",baca:"ikh kan gut mit dem kom-pyu-ter ar-bai-ten"},
    {bab:6,de:"Mein Chef ist freundlich. Die Kollegen sind nett.",id:"Atasan saya ramah. Rekan-rekan kerja baik.",baca:"main shef ist froint-likh. di ko-le-gen zint net"},
    {bab:6,de:"Ich muss heute bis achtzehn Uhr arbeiten.",id:"Saya harus bekerja hari ini sampai jam 18.00.",baca:"ikh mus hoi-te bis akht-tsen ur ar-bai-ten"},
    {bab:6,de:"Der Termin mit dem Kunden ist morgen.",id:"Pertemuan dengan klien besok.",baca:"der ter-min mit dem kun-den ist mor-gen"},
    {bab:6,de:"Ich schreibe eine E-Mail an meine Kollegin.",id:"Saya menulis email ke rekan kerja perempuan saya.",baca:"ikh shrai-be ai-ne i-meil an mai-ne ko-le-gin"},
    {bab:6,de:"Ich lerne Deutsch für meine Zukunft.",id:"Saya belajar bahasa Jerman untuk masa depan saya.",baca:"ikh ler-ne doitsh fyr mai-ne tsu-kunft"},
    /* Bab 7 */
    {bab:7,de:"Meine Wohnung ist klein, aber gemütlich.",id:"Apartemen saya kecil, tapi nyaman.",baca:"mai-ne vo-nung ist klain, a-ber ge-myt-likh"},
    {bab:7,de:"Die Küche ist neben dem Bad.",id:"Dapurnya di samping kamar mandi.",baca:"di ky-khe ist ne-ben dem bat"},
    {bab:7,de:"Auf dem Tisch liegt ein Buch.",id:"Di atas meja ada sebuah buku.",baca:"auf dem tish likt ain bukh"},
    {bab:7,de:"Die Stadt ist groß und laut.",id:"Kotanya besar dan ramai/berisik.",baca:"di shtat ist gros unt laut"},
    {bab:7,de:"Der Supermarkt ist in der Nähe.",id:"Supermarketnya dekat sini.",baca:"der zu-per-markt ist in der ne-e"},
    {bab:7,de:"Ich wohne im dritten Stock.",id:"Saya tinggal di lantai tiga.",baca:"ikh vo-ne im dri-ten shtok",note:"Di Jerman lantai dasar = Erdgeschoss, jadi lantai 3 mereka setara lantai 4 kita."},
    {bab:7,de:"Gibt es hier eine Apotheke?",id:"Apakah di sini ada apotek?",baca:"gipt es hir ai-ne a-po-te-ke"},
    /* Bab 8 */
    {bab:8,de:"In meiner Freizeit höre ich Musik.",id:"Di waktu luang saya dengar musik.",baca:"in mai-ner frai-tsait hoe-re ikh mu-zik"},
    {bab:8,de:"Ich spiele gern Fußball, aber ich schwimme lieber.",id:"Saya suka main sepak bola, tapi lebih suka berenang.",baca:"ikh shpi-le gern fus-bal, a-ber ikh shvi-me li-ber"},
    {bab:8,de:"Am liebsten reise ich mit Freunden.",id:"Paling suka saya bepergian dengan teman.",baca:"am lip-sten rai-ze ikh mit froin-den"},
    {bab:8,de:"Heute ist das Wetter schön und sonnig.",id:"Hari ini cuacanya bagus dan cerah.",baca:"hoi-te ist das ve-ter shoen unt zo-nikh"},
    {bab:8,de:"Es regnet. Ich brauche einen Regenschirm.",id:"Hujan. Saya butuh payung.",baca:"es reg-net. ikh brau-khe ai-nen re-gen-shirm"},
    {bab:8,de:"Im Winter ist es kalt, im Sommer warm.",id:"Di musim dingin dingin, di musim panas hangat.",baca:"im vin-ter ist es kalt, im zo-mer varm"},
    {bab:8,de:"Hast du am Samstag Zeit? Gehen wir ins Kino?",id:"Kamu ada waktu Sabtu? Kita ke bioskop yuk?",baca:"hast du am zams-tak tsait? ge-en vir ins ki-no"},
    /* Bab 9 */
    {bab:9,de:"Mir geht es nicht gut. Ich habe Kopfschmerzen.",id:"Saya tidak enak badan. Kepala saya sakit.",baca:"mir get es nikht gut. ikh ha-be kopf-shmer-tsen"},
    {bab:9,de:"Ich muss zum Arzt gehen.",id:"Saya harus pergi ke dokter.",baca:"ikh mus tsum artst ge-en"},
    {bab:9,de:"Haben Sie Fieber? Nehmen Sie diese Tabletten.",id:"Anda demam? Minum tablet ini.",baca:"ha-ben zi fi-ber? ne-men zi di-ze ta-ble-ten"},
    {bab:9,de:"Ich trage heute ein rotes Kleid.",id:"Hari ini saya pakai gaun merah.",baca:"ikh tra-ge hoi-te ain ro-tes klait"},
    {bab:9,de:"Die Hose ist zu groß. Haben Sie sie kleiner?",id:"Celananya terlalu besar. Ada yang lebih kecil?",baca:"di ho-ze ist tsu gros. ha-ben zi zi klai-ner"},
    {bab:9,de:"Welche Farbe möchtest du? Blau oder grün?",id:"Warna apa yang kamu mau? Biru atau hijau?",baca:"vel-khe far-be moekh-test du? blau o-der gryn"},
    {bab:9,de:"Gute Besserung!",id:"Semoga cepat sembuh!",baca:"gu-te be-se-rung"},
    /* Bab 10 */
    {bab:10,de:"Entschuldigung, wo ist der Bahnhof?",id:"Permisi, di mana stasiun kereta?",baca:"ent-shul-di-gung, vo ist der ban-hof"},
    {bab:10,de:"Gehen Sie geradeaus und dann links.",id:"Jalan lurus lalu belok kiri.",baca:"ge-en zi ge-ra-de-aus unt dan links"},
    {bab:10,de:"Der Zug nach Berlin fährt um acht Uhr ab.",id:"Kereta ke Berlin berangkat jam delapan.",baca:"der tsuk nakh ber-lin fert um akht ur ap"},
    {bab:10,de:"Ich brauche eine Fahrkarte nach München.",id:"Saya butuh tiket ke München.",baca:"ikh brau-khe ai-ne far-kar-te nakh myn-khen"},
    {bab:10,de:"Ist der Platz noch frei?",id:"Tempat duduk ini masih kosong?",baca:"ist der plats nokh frai"},
    {bab:10,de:"Ich fahre mit dem Fahrrad zur Schule.",id:"Saya naik sepeda ke sekolah.",baca:"ikh fa-re mit dem far-rat tsur shu-le"},
    {bab:10,de:"Vorsicht! Das Auto kommt.",id:"Hati-hati! Ada mobil datang.",baca:"for-zikht! das au-to komt"},
    {bab:10,de:"Gute Reise und viel Spaß!",id:"Selamat jalan dan bersenang-senanglah!",baca:"gu-te rai-ze unt fil shpas"}
  ];

  /* ================= KOSAKATA =================
     Urutan array = nomor file audio (kosakata-001, -002, …), jangan diacak.
     Bab tiap kartu mengikuti topik katanya (mis. der Zucker di bab 5
     Makan & Belanja), bukan kalimat tempat kata itu pertama muncul. */
  var KOSAKATA = [
    /* Bab 1 */
    {bab:1,de:"ich",id:"saya",baca:"ikh",note:"Selalu huruf kecil, kecuali di awal kalimat."},
    {bab:1,de:"heißen",id:"bernama",baca:"hai-sen",note:"ich heiße … · du heißt … · Sie heißen …\nß bunyinya seperti “s” panjang."},
    {bab:1,de:"kommen aus",id:"berasal dari",baca:"ko-men aus",note:"ich komme aus … · du kommst aus …"},
    {bab:1,de:"wohnen",id:"tinggal",baca:"vo-nen",note:"ich wohne … · du wohnst …\nw dalam bahasa Jerman bunyinya seperti “v”."},
    {bab:1,de:"sein",id:"adalah / berada",baca:"zain",note:"ich bin · du bist · er/sie ist\nKata ini berubah total, hafalkan paketnya."},
    {bab:2,de:"das Jahr, -e",id:"tahun",baca:"das yar",note:"Kata benda selalu huruf besar. -e = bentuk jamak Jahre."},
    {bab:2,de:"alt",id:"berumur / tua",baca:"alt"},
    {bab:6,de:"studieren",id:"kuliah / belajar di universitas",baca:"shtu-di-ren",note:"ich habe … studiert = saya telah kuliah …"},
    {bab:8,de:"lieben",id:"suka sekali / cinta",baca:"li-ben",note:"ich liebe … · du liebst …"},
    {bab:5,de:"der Kaffee",id:"kopi",baca:"der ka-fe"},
    {bab:5,de:"die Milch",id:"susu",baca:"di milkh"},
    {bab:5,de:"der Zucker",id:"gula",baca:"der tsu-ker",note:"Z bunyinya “ts”."},
    {bab:1,de:"und",id:"dan",baca:"unt",note:"d di akhir kata bunyinya jadi “t”."},
    {bab:2,de:"der Morgen, -",id:"pagi",baca:"der mor-gen",note:"Jamaknya tetap die Morgen (tanpa akhiran)."},
    {bab:2,de:"der Tag, -e",id:"siang / hari",baca:"der tak"},
    {bab:2,de:"der Abend, -e",id:"sore / malam",baca:"der a-bent"},
    {bab:1,de:"wie",id:"bagaimana / apa",baca:"vi"},
    {bab:1,de:"haben",id:"punya / memiliki",baca:"ha-ben",note:"ich habe · du hast · er/sie hat"},
    {bab:1,de:"gut",id:"baik / bagus",baca:"gut"},
    {bab:1,de:"danke",id:"terima kasih",baca:"dang-ke"},
    {bab:1,de:"bitte",id:"tolong / silakan",baca:"bi-te",note:"Bitte schön = sama-sama / silakan."},
    {bab:1,de:"ja / nein",id:"ya / tidak",baca:"ya / nain"},
    {bab:1,de:"sprechen",id:"berbicara",baca:"shpre-khen",note:"ich spreche, du sprichst, er spricht."},
    {bab:1,de:"die Sprache, -n",id:"bahasa",baca:"di shpra-khe"},
    /* Bab 2 */
    {bab:2,de:"null",id:"nol",baca:"nul"},
    {bab:2,de:"zwanzig",id:"dua puluh (20)",baca:"tsvan-tsikh"},
    {bab:2,de:"hundert",id:"seratus (100)",baca:"hun-dert"},
    {bab:2,de:"tausend",id:"seribu (1.000)",baca:"tau-zent"},
    {bab:2,de:"der Montag, -e",id:"Senin",baca:"der mon-tak"},
    {bab:2,de:"der Dienstag, -e",id:"Selasa",baca:"der dins-tak"},
    {bab:2,de:"der Mittwoch, -e",id:"Rabu",baca:"der mit-vokh"},
    {bab:2,de:"der Donnerstag, -e",id:"Kamis",baca:"der do-ners-tak"},
    {bab:2,de:"der Freitag, -e",id:"Jumat",baca:"der frai-tak"},
    {bab:2,de:"der Samstag, -e",id:"Sabtu",baca:"der zams-tak"},
    {bab:2,de:"der Sonntag, -e",id:"Minggu",baca:"der zon-tak"},
    {bab:2,de:"heute / morgen / gestern",id:"hari ini / besok / kemarin",baca:"hoi-te / mor-gen / ges-tern"},
    {bab:2,de:"die Woche, -n",id:"minggu (pekan)",baca:"di vo-khe"},
    {bab:2,de:"das Wochenende, -n",id:"akhir pekan",baca:"das vo-khen-en-de"},
    {bab:2,de:"der Monat, -e",id:"bulan",baca:"der mo-nat"},
    {bab:2,de:"der Geburtstag, -e",id:"ulang tahun",baca:"der ge-burts-tak"},
    {bab:2,de:"die Uhr, -en",id:"jam (alat / pukul)",baca:"di ur"},
    {bab:2,de:"halb",id:"setengah (menuju jam berikutnya)",baca:"halp",note:"halb neun = 08.30."},
    {bab:5,de:"das Geld",id:"uang",baca:"das gelt"},
    {bab:5,de:"kosten",id:"berharga / harganya",baca:"kos-ten"},
    /* Bab 3 */
    {bab:3,de:"die Familie, -n",id:"keluarga",baca:"di fa-mi-li-e"},
    {bab:3,de:"die Mutter, Mütter",id:"ibu",baca:"di mu-ter"},
    {bab:3,de:"der Vater, Väter",id:"ayah",baca:"der fa-ter"},
    {bab:3,de:"die Eltern",id:"orang tua",baca:"di el-tern",note:"Hanya bentuk jamak, tidak ada bentuk tunggalnya."},
    {bab:3,de:"die Schwester, -n",id:"saudara perempuan",baca:"di shves-ter"},
    {bab:3,de:"der Bruder, Brüder",id:"saudara laki-laki",baca:"der bru-der"},
    {bab:3,de:"das Kind, -er",id:"anak",baca:"das kint"},
    {bab:3,de:"der Freund, -e",id:"teman laki-laki / pacar",baca:"der froint"},
    {bab:3,de:"die Freundin, -nen",id:"teman perempuan / pacar",baca:"di froin-din"},
    {bab:3,de:"der Mann, Männer",id:"laki-laki / suami",baca:"der man"},
    {bab:3,de:"die Frau, -en",id:"perempuan / istri / Nyonya",baca:"di frau"},
    {bab:3,de:"nett",id:"baik / ramah",baca:"net"},
    {bab:3,de:"lustig",id:"lucu / menyenangkan",baca:"lus-tikh"},
    {bab:3,de:"groß / klein",id:"besar-tinggi / kecil-pendek",baca:"gros / klain"},
    {bab:3,de:"jung / alt",id:"muda / tua",baca:"yung / alt"},
    {bab:3,de:"verheiratet",id:"sudah menikah",baca:"fer-hai-ra-tet"},
    {bab:3,de:"ledig",id:"belum menikah / lajang",baca:"le-dikh"},
    /* Bab 4 */
    {bab:4,de:"aufstehen",id:"bangun (dari tidur)",baca:"auf-shte-en",note:"Kata kerja pisah: ich stehe … auf."},
    {bab:4,de:"frühstücken",id:"sarapan",baca:"fry-shty-ken"},
    {bab:4,de:"das Frühstück, -e",id:"sarapan (makanannya)",baca:"das fry-shtyk"},
    {bab:4,de:"fahren",id:"pergi naik kendaraan / mengemudi",baca:"fa-ren",note:"ich fahre, du fährst, er fährt."},
    {bab:4,de:"gehen",id:"pergi / berjalan kaki",baca:"ge-en"},
    {bab:4,de:"kochen",id:"memasak",baca:"ko-khen"},
    {bab:4,de:"fernsehen",id:"menonton TV",baca:"fern-ze-en",note:"ich sehe fern · du siehst fern · er sieht fern."},
    {bab:4,de:"schlafen",id:"tidur",baca:"shla-fen",note:"ich schlafe, du schläfst, er schläft."},
    {bab:7,de:"das Bett, -en",id:"tempat tidur",baca:"das bet"},
    {bab:6,de:"arbeiten",id:"bekerja",baca:"ar-bai-ten"},
    {bab:4,de:"lernen",id:"belajar",baca:"ler-nen"},
    {bab:4,de:"beginnen",id:"mulai",baca:"be-gi-nen"},
    {bab:4,de:"fertig",id:"selesai / siap",baca:"fer-tikh"},
    {bab:4,de:"immer / oft / manchmal / nie",id:"selalu / sering / kadang / tidak pernah",baca:"i-mer / oft / mankh-mal / ni"},
    {bab:4,de:"zuerst / dann / danach",id:"pertama / lalu / setelah itu",baca:"tsu-erst / dan / da-nakh"},
    {bab:4,de:"früh / spät",id:"awal (pagi-pagi) / larut (terlambat)",baca:"fry / shpet"},
    /* Bab 5 */
    {bab:5,de:"essen",id:"makan",baca:"e-sen",note:"ich esse, du isst, er isst."},
    {bab:5,de:"trinken",id:"minum",baca:"tring-ken"},
    {bab:5,de:"das Wasser",id:"air",baca:"das va-ser"},
    {bab:5,de:"der Tee",id:"teh",baca:"der te"},
    {bab:5,de:"das Brot, -e",id:"roti",baca:"das brot"},
    {bab:5,de:"der Käse",id:"keju",baca:"der ke-ze"},
    {bab:5,de:"das Ei, -er",id:"telur",baca:"das ai"},
    {bab:5,de:"der Apfel, Äpfel",id:"apel",baca:"der ap-fel"},
    {bab:5,de:"die Tomate, -n",id:"tomat",baca:"di to-ma-te"},
    {bab:5,de:"das Fleisch",id:"daging",baca:"das flaish"},
    {bab:5,de:"der Fisch, -e",id:"ikan",baca:"der fish"},
    {bab:5,de:"das Gemüse",id:"sayuran",baca:"das ge-my-ze"},
    {bab:5,de:"das Obst",id:"buah-buahan",baca:"das opst"},
    {bab:5,de:"kaufen",id:"membeli",baca:"kau-fen"},
    {bab:5,de:"der Supermarkt, Supermärkte",id:"supermarket",baca:"der zu-per-markt"},
    {bab:5,de:"teuer / billig",id:"mahal / murah",baca:"toi-er / bi-likh"},
    {bab:5,de:"die Rechnung, -en",id:"bon / tagihan",baca:"di rekh-nung"},
    {bab:5,de:"schmecken",id:"terasa enak",baca:"shme-ken",note:"Das schmeckt gut = ini enak."},
    {bab:5,de:"hungrig / durstig",id:"lapar / haus",baca:"hung-rikh / durs-tikh"},
    {bab:5,de:"das Restaurant, -s",id:"restoran",baca:"das res-to-rang"},
    /* Bab 6 */
    {bab:6,de:"die Arbeit, -en",id:"pekerjaan",baca:"di ar-bait"},
    {bab:6,de:"der Beruf, -e",id:"profesi",baca:"der be-ruf"},
    {bab:6,de:"das Büro, -s",id:"kantor",baca:"das by-ro"},
    {bab:6,de:"der Chef, -s",id:"atasan (laki-laki)",baca:"der shef"},
    {bab:6,de:"der Kollege, -n",id:"rekan kerja laki-laki",baca:"der ko-le-ge"},
    {bab:6,de:"die Kollegin, -nen",id:"rekan kerja perempuan",baca:"di ko-le-gin"},
    {bab:6,de:"der Kunde, -n",id:"pelanggan / klien",baca:"der kun-de"},
    {bab:6,de:"der Termin, -e",id:"janji temu / jadwal",baca:"der ter-min"},
    {bab:6,de:"die E-Mail, -s",id:"email",baca:"di i-meil"},
    {bab:6,de:"schreiben",id:"menulis",baca:"shrai-ben"},
    {bab:6,de:"lesen",id:"membaca",baca:"le-zen",note:"ich lese, du liest, er liest."},
    {bab:6,de:"können",id:"bisa / mampu",baca:"koe-nen",note:"ich kann, du kannst, er kann."},
    {bab:6,de:"müssen",id:"harus",baca:"my-sen",note:"ich muss, du musst, er muss."},
    {bab:6,de:"wollen",id:"ingin / mau",baca:"vo-len",note:"ich will, du willst, er will."},
    {bab:6,de:"dürfen",id:"boleh (izin)",baca:"dyr-fen",note:"ich darf, du darfst, er darf."},
    {bab:6,de:"suchen",id:"mencari",baca:"zu-khen"},
    {bab:6,de:"der Lehrer, - / die Lehrerin, -nen",id:"guru laki-laki / perempuan",baca:"der le-rer / di le-re-rin"},
    {bab:6,de:"der Student, -en / die Studentin, -nen",id:"mahasiswa / mahasiswi",baca:"der shtu-dent / di shtu-den-tin"},
    /* Bab 7 */
    {bab:7,de:"die Wohnung, -en",id:"apartemen / tempat tinggal",baca:"di vo-nung"},
    {bab:7,de:"das Haus, Häuser",id:"rumah",baca:"das haus"},
    {bab:7,de:"das Zimmer, -",id:"kamar / ruangan",baca:"das tsi-mer"},
    {bab:7,de:"die Küche, -n",id:"dapur",baca:"di ky-khe"},
    {bab:7,de:"das Bad, Bäder",id:"kamar mandi",baca:"das bat"},
    {bab:7,de:"der Tisch, -e",id:"meja",baca:"der tish"},
    {bab:7,de:"der Stuhl, Stühle",id:"kursi",baca:"der shtul"},
    {bab:7,de:"das Buch, Bücher",id:"buku",baca:"das bukh"},
    {bab:7,de:"die Tür, -en",id:"pintu",baca:"di tyr"},
    {bab:7,de:"das Fenster, -",id:"jendela",baca:"das fens-ter"},
    {bab:7,de:"die Stadt, Städte",id:"kota",baca:"di shtat"},
    {bab:7,de:"die Straße, -n",id:"jalan",baca:"di shtra-se"},
    {bab:7,de:"die Apotheke, -n",id:"apotek",baca:"di a-po-te-ke"},
    {bab:7,de:"das Geschäft, -e",id:"toko",baca:"das ge-sheft"},
    {bab:7,de:"in der Nähe",id:"di dekat sini",baca:"in der ne-e"},
    {bab:7,de:"gemütlich",id:"nyaman / hangat suasananya",baca:"ge-myt-likh"},
    /* Bab 8 */
    {bab:8,de:"die Freizeit",id:"waktu luang",baca:"di frai-tsait"},
    {bab:8,de:"die Musik",id:"musik",baca:"di mu-zik"},
    {bab:8,de:"hören",id:"mendengar",baca:"hoe-ren"},
    {bab:8,de:"spielen",id:"bermain",baca:"shpi-len"},
    {bab:8,de:"schwimmen",id:"berenang",baca:"shvi-men"},
    {bab:8,de:"reisen",id:"bepergian / traveling",baca:"rai-zen"},
    {bab:8,de:"das Kino, -s",id:"bioskop",baca:"das ki-no"},
    {bab:8,de:"der Film, -e",id:"film",baca:"der film"},
    {bab:8,de:"das Wetter",id:"cuaca",baca:"das ve-ter"},
    {bab:8,de:"sonnig / bewölkt",id:"cerah / berawan",baca:"zo-nikh / be-voelkt"},
    {bab:8,de:"regnen",id:"hujan (kata kerja)",baca:"reg-nen",note:"Es regnet = hujan turun."},
    {bab:8,de:"der Schnee",id:"salju",baca:"der shne"},
    {bab:8,de:"kalt / warm / heiß",id:"dingin / hangat / panas",baca:"kalt / varm / hais"},
    {bab:8,de:"der Sommer, -",id:"musim panas",baca:"der zo-mer"},
    {bab:8,de:"der Winter, -",id:"musim dingin",baca:"der vin-ter"},
    {bab:8,de:"gern / lieber / am liebsten",id:"suka / lebih suka / paling suka",baca:"gern / li-ber / am lip-sten"},
    /* Bab 9 */
    {bab:9,de:"der Arzt, Ärzte / die Ärztin, -nen",id:"dokter laki-laki / perempuan",baca:"der artst / di erts-tin"},
    {bab:9,de:"krank / gesund",id:"sakit / sehat",baca:"krank / ge-zunt"},
    {bab:9,de:"die Kopfschmerzen",id:"sakit kepala",baca:"di kopf-shmer-tsen",note:"Biasanya jamak: Ich habe Kopfschmerzen."},
    {bab:9,de:"das Fieber",id:"demam",baca:"das fi-ber"},
    {bab:9,de:"die Tablette, -n",id:"tablet / obat pil",baca:"di ta-ble-te"},
    {bab:9,de:"der Kopf, Köpfe",id:"kepala",baca:"der kopf"},
    {bab:9,de:"der Bauch, Bäuche",id:"perut",baca:"der baukh"},
    {bab:9,de:"die Hand, Hände",id:"tangan",baca:"di hant"},
    {bab:9,de:"das Bein, -e",id:"kaki (tungkai)",baca:"das bain"},
    {bab:9,de:"tragen",id:"memakai / membawa",baca:"tra-gen",note:"ich trage, du trägst, er trägt."},
    {bab:9,de:"das Kleid, -er",id:"gaun",baca:"das klait"},
    {bab:9,de:"die Hose, -n",id:"celana",baca:"di ho-ze"},
    {bab:9,de:"das Hemd, -en",id:"kemeja",baca:"das hemt"},
    {bab:9,de:"der Schuh, -e",id:"sepatu",baca:"der shu",note:"Biasanya jamak: die Schuhe = sepatu (sepasang)."},
    {bab:9,de:"rot / blau / grün / gelb",id:"merah / biru / hijau / kuning",baca:"rot / blau / gryn / gelp"},
    {bab:9,de:"schwarz / weiß",id:"hitam / putih",baca:"shvarts / vais"},
    {bab:9,de:"die Farbe, -n",id:"warna",baca:"di far-be"},
    /* Bab 10 */
    {bab:10,de:"der Bahnhof, Bahnhöfe",id:"stasiun kereta",baca:"der ban-hof"},
    {bab:10,de:"der Zug, Züge",id:"kereta api",baca:"der tsuk"},
    {bab:10,de:"der Bus, -se",id:"bus",baca:"der bus"},
    {bab:10,de:"das Auto, -s",id:"mobil",baca:"das au-to"},
    {bab:10,de:"das Fahrrad, Fahrräder",id:"sepeda",baca:"das far-rat"},
    {bab:10,de:"der Flughafen, Flughäfen",id:"bandara",baca:"der fluk-ha-fen"},
    {bab:10,de:"die Fahrkarte, -n",id:"tiket perjalanan",baca:"di far-kar-te"},
    {bab:10,de:"abfahren",id:"berangkat",baca:"ap-fa-ren",note:"Der Zug fährt … ab."},
    {bab:10,de:"ankommen",id:"tiba / sampai",baca:"an-ko-men",note:"Ich komme … an."},
    {bab:10,de:"links / rechts",id:"kiri / kanan",baca:"links / rekhts"},
    {bab:10,de:"geradeaus",id:"lurus terus",baca:"ge-ra-de-aus"},
    {bab:10,de:"wo / wohin / woher",id:"di mana / ke mana / dari mana",baca:"vo / vo-hin / vo-her"},
    {bab:6,de:"die Schule, -n",id:"sekolah",baca:"di shu-le"},
    {bab:10,de:"das Hotel, -s",id:"hotel",baca:"das ho-tel"},
    {bab:10,de:"der Platz, Plätze",id:"tempat (duduk) / alun-alun",baca:"der plats"},
    {bab:10,de:"frei",id:"bebas / kosong / libur",baca:"frai"}
  ];


  /* Gambar lucu tiap kartu Kosakata (180 kata), urutan sama dengan KOSAKATA. */
  var KOSAKATA_GAMBAR = ["🙋", "🪪", "🌍", "🏠", "✨", "📅", "👴", "🎓", "❤️", "☕", "🥛", "🍚", "➕", "🌅", "☀️", "🌇", "❓", "🤲", "👍", "🙏", "🌸", "👍👎", "💬", "🗣️", "0️⃣", "2️⃣0️⃣", "1️⃣0️⃣0️⃣", "1️⃣0️⃣0️⃣0️⃣", "📅Mo", "📅Di", "📅Mi", "📅Do", "📅Fr", "📅Sa", "📅So", "📅", "🗓️", "🏖️", "🌙", "🎂", "🕐", "🌓", "💶", "🏷️", "👨‍👩‍👧", "👩", "👨", "👫", "👧", "👦", "🧒", "👨‍🦱", "👩‍🦱", "👨", "👩", "😊", "🤣", "🐘🐭", "🌱👴", "💍", "🧍", "⏰", "🍳", "🥐", "🚗", "🚶‍♀️", "👩‍🍳", "📺", "😴", "🛏️", "💼", "📚", "▶️", "✅", "🔁", "1️⃣➡️", "🌅🌙", "🍽️", "🥤", "💧", "🍵", "🍞", "🧀", "🥚", "🍎", "🍅", "🥩", "🐟", "🥦", "🍇", "🛒", "🏪", "💸🪙", "🧾", "😋", "😋🥤", "🍴", "💼", "🧑‍💼", "🖥️", "👔", "👨‍💼", "👩‍💼", "🙋‍♀️", "🗓️", "📧", "✍️", "📖", "💪", "📋", "💭", "👍", "🔍", "🧑‍🏫", "🧑‍🎓", "🏢", "🏠", "🛋️", "🥘", "🛁", "__TISCH__", "🪑", "📕", "🚪", "🪟", "🌆", "🛣️", "⚕️", "🏬", "📍", "🧸", "🌴", "🎵", "👂", "⚽", "🏊‍♀️", "✈️", "🎬", "🎞️", "🌤️", "☀️☁️", "🌧️", "❄️", "❄️🔥", "☀️🍉", "⛄", "💖", "🧑‍⚕️", "🤒🌿", "🤕", "🌡️", "💊", "😀", "__BAUCH__", "✋", "🦵", "🧥", "👗", "👖", "👕", "👟", "🔴🔵🟢🟡", "⚫⚪", "🎨", "🚉", "🚆", "🚌", "🚗", "🚲", "🛫", "🎫", "🚆💨", "🏠📍", "⬅️➡️", "⬆️", "🗺️", "🏫", "🏨", "💺", "🕊️"];

  /* ================= GRAMMATIK ================= */
  var GRAMMATIK = [
    {bab:1,de:"ich bin · du bist · er/sie ist",id:"Kata kerja sein (adalah/berada)",baca:"ikh bin, du bist, er/zi ist",note:"wir sind · ihr seid · sie/Sie sind\nIch bin Sari. Du bist nett. Sie ist Lehrerin."},
    {bab:1,de:"ich habe · du hast · er/sie hat",id:"Kata kerja haben (punya)",baca:"ikh ha-be, du hast, er hat",note:"wir haben · ihr habt · sie/Sie haben\nIch habe Zeit. Hast du Kinder?"},
    {bab:1,de:"lernen: ich lerne, du lernst, er lernt",id:"Kata kerja biasa (Präsens)",baca:"ler-nen: ikh ler-ne, du lernst, er lernt",note:"Pola akhiran: ich -e, du -st, er/sie -t, wir -en, ihr -t, sie/Sie -en\nPenjelasan lengkap + pengecualiannya: ketuk tombol “Akhiran kata kerja: ich -e · du -st …” di atas kartu."},
    {bab:1,de:"du = kamu · Sie = Anda",id:"Sapaan akrab vs sopan",baca:"du, zi",note:"du untuk teman/keluarga. Sie (selalu huruf besar) untuk orang asing, atasan, penguji.\nWie heißt du? / Wie heißen Sie?"},
    {bab:1,de:"Wer? Was? Wo? Woher? Wie?",id:"Kata tanya W-Fragen",baca:"ver, vas, vo, vo-her, vi",note:"Wer = siapa · Was = apa · Wo = di mana\nWoher = dari mana · Wohin = ke mana\nWie = bagaimana · Wann = kapan · Warum = kenapa\nKata kerja selalu posisi ke-2: Wo wohnst du?"},
    {bab:1,de:"Wohnst du in Bandung? — Ja / Nein",id:"Pertanyaan ya/tidak",baca:"vonst du in Bandung",note:"Kata kerja pindah ke depan.\nHast du Zeit? Sprichst du Deutsch?"},
    {bab:2,de:"einundzwanzig = 21",id:"Angka 21–99 dibaca terbalik",baca:"ain-unt-tsvan-tsikh",note:"21 = ein-und-zwanzig (satu-dan-dua-puluh)\n35 = fünfunddreißig · 48 = achtundvierzig\nHati-hati dengar harga & nomor telepon!"},
    {bab:2,de:"am Montag · im Mai · um 9 Uhr",id:"am / im / um untuk waktu",baca:"am mon-tak, im mai, um noin ur",note:"am + hari/tanggal: am Freitag, am 3. Mai\nim + bulan/musim: im Dezember, im Winter\num + jam: um zehn Uhr"},
    {bab:2,de:"Es ist Viertel nach acht.",id:"Jam: nach / vor / Viertel / halb",baca:"es ist fir-tel nakh akht",note:"8.15 = Viertel nach acht\n8.45 = Viertel vor neun\n8.30 = halb neun (bukan halb acht!)\n8.10 = zehn nach acht · 8.50 = zehn vor neun"},
    {bab:3,de:"mein Vater · meine Mutter",id:"Kata milik mein (saya)",baca:"main fa-ter, mai-ne mu-ter",note:"mein + der/das · meine + die/jamak\ndein/deine = milikmu · sein = milik dia (lk)\nihr = milik dia (pr) · unser = milik kami/kita\nObjek laki-laki berubah: Ich sehe meinen Vater. (meine Mutter tetap)"},
    {bab:3,de:"kein Geld · keine Zeit",id:"Menolak benda: kein/keine",baca:"kain gelt, kai-ne tsait",note:"kein + der/das · keine + die/jamak\nIch habe kein Auto. Ich habe keine Geschwister.\nObjek laki-laki berubah: Ich habe keinen Bruder."},
    {bab:3,de:"nicht gut · nicht heute",id:"Menolak selain benda: nicht",baca:"nikht gut, nikht hoi-te",note:"Das ist nicht gut. Ich komme nicht.\nBenda dengan ein / tanpa artikel → kein.\nSelain itu → nicht: Ich sehe den Mann nicht."},
    {bab:4,de:"Ich stehe um 6 Uhr auf.",id:"Kata kerja pisah (trennbare Verben)",baca:"ikh shte-e um zeks ur auf",note:"aufstehen, einkaufen, fernsehen, ankommen, abfahren\nAwalan pindah ke akhir: Ich kaufe heute ein."},
    {bab:4,de:"Heute lerne ich Deutsch.",id:"Kata kerja selalu posisi ke-2",baca:"hoi-te ler-ne ikh doitsh",note:"Awali kalimat dengan apa pun, kata kerja tetap nomor 2.\nAm Abend koche ich. Dann trinke ich Kaffee."},
    {bab:4,de:"fahren: du fährst · schlafen: du schläfst",id:"Kata kerja berubah vokal",baca:"fa-ren, du ferst · shla-fen, du shlefst",note:"a → ä: fahren, schlafen, tragen\ne → i/ie: sprechen→sprichst, essen→isst, lesen→liest\nHanya untuk du dan er/sie/es. ihr tetap biasa: ihr fahrt, ihr sprecht."},
    {bab:5,de:"einen Kaffee · ein Wasser · eine Cola",id:"Akkusativ: objek kalimat",baca:"ai-nen ka-fe, ain va-ser, ai-ne ko-la",note:"Hanya der yang berubah: der→den, ein→einen\nIch möchte einen Kaffee. Ich kaufe den Apfel.\ndie/das/jamak tetap: eine Cola, ein Brot, die Äpfel."},
    {bab:5,de:"Ich möchte … / Ich hätte gern …",id:"Memesan dengan sopan",baca:"ikh moekh-te, ikh he-te gern",note:"möchte = mau (sopan). hätte gern = mau (lebih sopan lagi).\nIch möchte einen Tee, bitte."},
    {bab:5,de:"mit Milch · ohne Zucker",id:"mit / ohne",baca:"mit milkh, o-ne tsu-ker",note:"mit = dengan (+ Dativ: mit dem Bus)\nohne = tanpa (+ Akkusativ: ohne Zucker)"},
    {bab:6,de:"Ich kann Deutsch sprechen.",id:"Kata kerja modal: können/müssen/wollen",baca:"ikh kan doitsh shpre-khen",note:"Modal di posisi 2, kata kerja utama bentuk dasar di akhir.\nIch muss heute arbeiten. Ich will reisen."},
    {bab:6,de:"ich kann · ich muss · ich will · ich darf",id:"Konjugasi modal (ich = er)",baca:"ikh kan, ikh mus, ikh vil, ikh darf",note:"können: kann/kannst/kann\nmüssen: muss/musst/muss\nwollen: will/willst/will · dürfen: darf/darfst/darf\nmöchten: möchte/möchtest/möchte"},
    {bab:6,de:"Komm! · Kommt! · Kommen Sie!",id:"Perintah (Imperativ)",baca:"kom, komt, ko-men zi",note:"du: Komm! Geh! (tanpa -st)\nihr: Kommt! Geht!\nSie: Kommen Sie! Gehen Sie!\nKata yang e-nya berubah ikut berubah: Sprich! Lies! Iss!"},
    {bab:1,de:"der Tisch · die Tür · das Buch",id:"Artikel der/die/das — hafalkan bareng katanya",baca:"der tish, di tyr, das bukh",note:"der = maskulin (cream) · die = feminin (pink) · das = netral (biru muda).\nPanduan lengkap kapan pakainya: ketuk tombol “Bingung der · die · das?” di atas kartu.\nJamak selalu die: die Tische, die Bücher."},
    {bab:1,de:"ein Tisch · eine Tür · ein Buch",id:"Artikel tak tentu ein/eine",baca:"ain tish, ai-ne tyr, ain bukh",note:"ein + der/das · eine + die\nDas ist ein Tisch. Das ist eine Tür.\nObjek laki-laki berubah: Ich möchte einen Kaffee."},
    {bab:7,de:"auf dem Tisch · in der Küche",id:"Lokasi: in/an/auf + Dativ",baca:"auf dem tish, in der ky-khe",note:"der→dem · die→der · das→dem\nin dem = im · an dem = am · zu dem = zum · zu der = zur\nDas Buch liegt auf dem Tisch.\nKalau arah (ke mana?) pakai Akkusativ: in die Küche, auf den Tisch."},
    {bab:7,de:"neben, vor, hinter, zwischen, unter, über",id:"Preposisi tempat lain",baca:"ne-ben, for, hin-ter, tsvi-shen, un-ter, y-ber",note:"neben dem Bad = di samping kamar mandi\nvor dem Haus = di depan rumah\nhinter der Schule = di belakang sekolah\nContoh di atas lokasi (di mana?) → Dativ. Arah (ke mana?) → Akkusativ."},
    {bab:8,de:"gut → besser → am besten",id:"Perbandingan (Komparativ)",baca:"gut, be-ser, am bes-ten",note:"klein→kleiner · groß→größer · alt→älter\nviel→mehr→am meisten · gern→lieber→am liebsten\nBerlin ist größer als München."},
    {bab:8,de:"Ich finde die Musik wirklich interessant.",id:"Menyatakan pendapat",baca:"ikh fin-de di mu-zik virk-likh in-te-re-sant",note:"Ich finde … gut/langweilig/toll.\nIch mag Kaffee. Ich liebe Musik. (mögen: ich mag)"},
    {bab:9,de:"Mir ist kalt. Ich habe Hunger.",id:"Perasaan badan",baca:"mir ist kalt, ikh ha-be hung-er",note:"Mir ist kalt/warm = saya kedinginan/kepanasan\nIch habe Hunger/Durst = saya lapar/haus\nMir geht es gut/schlecht."},
    {bab:9,de:"ein rotes Kleid · eine rote Hose",id:"Akhiran kata sifat setelah ein",baca:"ain ro-tes klait, ai-ne ro-te ho-ze",note:"das: ein rotes Kleid (-es)\ndie: eine rote Hose (-e)\nder subjek: ein roter Mantel (-er)\nder objek: einen roten Mantel (-en)"},
    {bab:10,de:"mit dem Bus · zum Bahnhof · von Berlin",id:"Dativ setelah mit/zu/von/bei",baca:"mit dem bus, tsum ban-hof, fon ber-lin",note:"mit dem Zug, mit der Bahn\nzum Bahnhof (zu+dem), zur Schule (zu+der)\nbei meiner Freundin = di rumah temanku"},
    {bab:10,de:"Ich habe Deutsch gelernt.",id:"Masa lalu Perfekt (haben)",baca:"ikh ha-be doitsh ge-lernt",note:"haben + Partizip II di akhir.\ngelernt, gemacht, gekauft, gekocht, gehört, gearbeitet\nIch habe Kaffee getrunken. (trinken→getrunken)"},
    {bab:10,de:"Ich bin nach Berlin gefahren.",id:"Perfekt dengan sein (bergerak)",baca:"ikh bin nakh ber-lin ge-fa-ren",note:"Gerak/pindah tempat pakai sein:\ngefahren, gegangen, gekommen, geflogen\nIch bin um 8 Uhr aufgestanden."},
    {bab:10,de:"weil ich krank bin",id:"weil = karena (kata kerja ke akhir)",baca:"vail ikh krank bin",note:"Ich bleibe zu Hause, weil ich krank bin.\nDi anak kalimat weil, kata kerja pindah paling akhir."},
    {bab:10,de:"und · aber · oder · denn",id:"Kata sambung dasar",baca:"unt, a-ber, o-der, den",note:"und = dan · aber = tetapi · oder = atau · denn = karena\nUrutan kata tidak berubah: Ich lerne Deutsch, denn ich will reisen."},
    {bab:1,de:"Entschuldigung! · Tut mir leid.",id:"Frasa sopan wajib A1",baca:"ent-shul-di-gung, tut mir lait",note:"Entschuldigung = permisi/maaf\nTut mir leid = maaf ya\nKein Problem! = tidak masalah\nVielen Dank! = terima kasih banyak"},
    {bab:6,de:"Sehr geehrte Damen und Herren,",id:"Sapaan surat/email resmi",baca:"zer ge-er-te da-men unt he-ren",note:"Pembuka resmi: Sehr geehrte Frau … / Sehr geehrter Herr …\nPenutup: Mit freundlichen Grüßen\nUntuk teman: Liebe … / Lieber … + Viele Grüße"},
    /* 24 kartu tambahan (indeks 37–60): ditambah di akhir array supaya
       nomor audio & tanda hafal kartu lama tidak bergeser. Tampilan
       Grammatik diurutkan per bab lewat defaultOrder(). Tiap kartu
       punya latihan gaya Goethe A1 orisinal (bukan soal resmi). */
    {bab:1,de:"ich · du · er · sie · es · wir · ihr · sie · Sie",id:"Kata ganti orang (Personalpronomen)",baca:"ikh, du, er, zi, es, vir, ir, zi, zi",note:"ich = saya · du = kamu · er = dia (laki-laki)\nsie = dia (perempuan) · es = dia/itu (netral)\nwir = kami/kita · ihr = kalian · sie = mereka · Sie = Anda\nKata kerja ikut orangnya: ich lerne, du lernst, wir lernen.",latihan:{text:"— Hallo, ich bin Lena. Und wer bist du?\n— Ich bin Marco. Er ist mein Bruder, er heißt Tom.",q:"Siapa yang bernama Tom?",opts:["Lena","Marco","Saudara laki-laki Marco"],a:2,ex:"“Er ist mein Bruder, er heißt Tom” artinya “Dia saudara laki-lakiku, namanya Tom”. er = dia laki-laki, jadi yang bernama Tom itu saudaranya Marco."}},
    {bab:1,de:"die Bücher · die Kinder · die Frauen",id:"Bentuk jamak kata benda (Plural)",baca:"di by-kher, di kin-der, di frau-en",note:"Artikel jamak selalu die, apa pun artikel tunggalnya.\nAkhirannya macam-macam, hafalkan bareng katanya:\ndas Buch → die Bücher · das Kind → die Kinder\ndie Frau → die Frauen · der Tisch → die Tische\ndas Auto → die Autos · der Apfel → die Äpfel",latihan:{text:"ANGEBOT IM BUCHLADEN:\nZwei Bücher nur 10 Euro!\nKinder zahlen die Hälfte.",q:"Berapa harga dua buku?",opts:["5 Euro","10 Euro","20 Euro"],a:1,ex:"“Zwei Bücher nur 10 Euro” = dua buku hanya 10 Euro. Bücher adalah jamak dari das Buch, Kinder jamak dari das Kind."}},
    {bab:3,de:"mein · dein · sein · ihr · unser · euer · Ihr",id:"Kata milik lengkap (Possessiv)",baca:"main, dain, zain, ir, un-zer, oi-er, ir",note:"mein = milik saya · dein = milikmu · sein = milik dia (lk)\nihr = milik dia (pr) / milik mereka · unser = milik kami/kita\neuer = milik kalian · Ihr = milik Anda\nAkhirannya ikut kata bendanya: mein Vater, meine Mutter,\nmeinen Vater (objek). euer berubah jadi eure: eure Wohnung.",latihan:{text:"Hallo Mama und Papa,\nunser Zug kommt um 18 Uhr an. Ist euer Auto kaputt? Wir nehmen dann den Bus.\nLiebe Grüße, Anna",q:"Kereta siapa yang datang jam 18.00?",opts:["Anna dan rombongannya","Mama dan Papa","Sopir bus"],a:0,ex:"“unser Zug” = kereta kami/kita, jadi keretanya Anna dan rombongannya. euer Auto = mobil kalian (Mama dan Papa)."}},
    {bab:5,de:"mich · dich · ihn · sie · es · uns · euch",id:"Kata ganti objek (Pronomen Akkusativ)",baca:"mikh, dikh, in, zi, es, uns, oikh",note:"Dipakai kalau orangnya jadi objek kalimat:\nich → mich (saya) · du → dich (kamu) · er → ihn (dia lk)\nsie → sie (dia pr) · es → es · wir → uns · ihr → euch\nIch sehe dich. Kennst du ihn? Sie kauft es.",latihan:{text:"— Kennst du den Mann dort?\n— Ja, ich kenne ihn. Er arbeitet im Café.",q:"Kata “ihn” merujuk ke siapa?",opts:["Laki-laki itu","Kafe","Orang yang bertanya"],a:0,ex:"“den Mann” (laki-laki itu) jadi objek, jadi kata gantinya ihn. ich kenne ihn = saya kenal dia (laki-laki)."}},
    {bab:6,de:"mir · dir · ihm · ihr · uns · euch · Ihnen",id:"Kata ganti penerima (Pronomen Dativ)",baca:"mir, dir, im, ir, uns, oikh, i-nen",note:"Untuk “kepada/untuk siapa”:\nich → mir · du → dir · er/es → ihm · sie → ihr\nwir → uns · ihr → euch · Sie → Ihnen\nKannst du mir helfen? Ich gebe dir das Buch.\nWie geht es Ihnen? = Apa kabar Anda?",latihan:{text:"Hallo Herr Braun,\nich schicke Ihnen heute die Rechnung. Können Sie mir bitte antworten?\nViele Grüße, Frau Klein",q:"Siapa yang diminta membalas pesan itu?",opts:["Herr Braun","Frau Klein","Rekeningnya"],a:0,ex:"Ihnen = kepada Anda (Herr Braun), mir = kepada saya (Frau Klein). Jadi Frau Klein minta Herr Braun membalas."}},
    {bab:5,de:"Doch! = Iya, justru iya!",id:"Menjawab pertanyaan negatif dengan doch",baca:"dokh",note:"Kalau pertanyaannya negatif tapi jawabanmu iya, pakai doch, bukan ja.\n— Möchtest du keinen Kaffee? — Doch, gern!\n— Bist du nicht müde? — Doch, ich bin müde.\nKalau memang tidak: Nein, danke.",latihan:{text:"— Du trinkst keinen Tee, oder?\n— Doch, ich trinke gern Tee. Nur heute nicht.",q:"Apakah dia suka minum teh?",opts:["Ya, dia suka teh","Dia tidak pernah minum teh","Dia hanya minum teh hari ini"],a:0,ex:"Pertanyaannya negatif (“keinen Tee”), jawabannya doch = justru iya. Dia suka teh, hanya hari ini saja tidak."}},
    {bab:2,de:"der erste · der zweite · der dritte Mai",id:"Angka urutan & tanggal (Ordinalzahlen)",baca:"der er-ste, der tsvai-te, der dri-te mai",note:"1–19 akhirannya -te: der vierte, der fünfte …\n20 ke atas akhirannya -ste: der zwanzigste, der dreißigste.\nPengecualian: erste (1), dritte (3), siebte (7), achte (8).\nTanggal pakai am: Mein Geburtstag ist am dritten Mai.",latihan:{text:"INFORMATION:\nDer Deutschkurs beginnt am zweiten September.\nDer erste Termin ist um 9 Uhr im Raum 12.",q:"Kursus bahasa Jermannya mulai tanggal berapa?",opts:["1 September","2 September","9 September"],a:1,ex:"“am zweiten September” = tanggal 2 September. erste di kalimat berikutnya untuk pertemuan pertama, bukan tanggal mulai."}},
    {bab:2,de:"hundert · tausend · zweitausend",id:"Angka ratusan & ribuan",baca:"hun-dert, tau-zent, tsvai-tau-zent",note:"100 = (ein)hundert · 200 = zweihundert\n250 = zweihundertfünfzig · 1.000 = (ein)tausend\n5.000 = fünftausend · tahun 2026 = zweitausendsechsundzwanzig\nDas Auto kostet fünftausend Euro.",latihan:{text:"ZU VERKAUFEN:\nFahrrad, fast neu und sehr gut!\nNur dreihundert Euro. Telefon: 0171 555 203",q:"Berapa harga sepedanya?",opts:["30 Euro","300 Euro","3.000 Euro"],a:1,ex:"dreihundert = tiga ratus, jadi harganya 300 Euro. hundert = ratus, tausend = ribu."}},
    {bab:4,de:"immer · oft · manchmal · nie",id:"Seberapa sering (Häufigkeit)",baca:"i-mer, oft, mankh-mal, ni",note:"immer = selalu · oft = sering · manchmal = kadang-kadang\nselten = jarang · nie = tidak pernah\nPosisinya sesudah kata kerja:\nIch stehe immer um 6 Uhr auf. Er kommt nie zu spät.",latihan:{text:"Hallo Sara,\nich gehe oft ins Kino, aber meine Schwester geht nie ins Kino. Sie liest lieber zu Hause.\nBis bald, Mia",q:"Siapa yang tidak pernah pergi ke bioskop?",opts:["Mia","Saudara perempuan Mia","Sara"],a:1,ex:"“meine Schwester geht nie ins Kino” = saudara perempuanku tidak pernah ke bioskop. Mia sendiri oft = sering."}},
    {bab:5,de:"ein Kilo Äpfel · eine Flasche Wasser",id:"Satuan & jumlah (Mengen)",baca:"ain ki-lo ep-fel, ai-ne fla-she va-ser",note:"ein Kilo Äpfel = sekilo apel · ein Liter Milch = seliter susu\neine Flasche Wasser = sebotol air · ein Stück Kuchen = sepotong kue\neine Tasse Kaffee = secangkir kopi\nSesudah satuan, bendanya tanpa artikel. viel = banyak,\nwenig = sedikit, ein bisschen = sedikit saja.",latihan:{text:"— Guten Tag! Was möchten Sie?\n— Ein Kilo Tomaten und eine Flasche Milch, bitte.",q:"Berapa banyak tomat yang dibeli?",opts:["Sekilo","Sebotol","Seliter"],a:0,ex:"“ein Kilo Tomaten” = sekilo tomat. Yang sebotol itu susunya: eine Flasche Milch."}},
    {bab:7,de:"Es gibt einen Park in der Nähe.",id:"Ada … (es gibt + Akkusativ)",baca:"es gipt ai-nen park in der ne-e",note:"es gibt = ada. Sesudahnya Akkusativ:\nes gibt einen Park (der), eine Schule (die), ein Café (das),\nviele Geschäfte (jamak).\nBertanya: Gibt es hier eine Apotheke?",latihan:{text:"Unser Viertel:\nHier gibt es eine Bäckerei, einen Supermarkt und viele kleine Cafés. Ein Park ist auch in der Nähe.",q:"Apa saja yang ada di lingkungan itu?",opts:["Toko roti, supermarket, dan kafe-kafe kecil","Hanya taman","Apotek dan sekolah"],a:0,ex:"“es gibt eine Bäckerei, einen Supermarkt und viele kleine Cafés” = ada toko roti, supermarket, dan banyak kafe kecil."}},
    {bab:10,de:"für dich · ohne Zucker · durch die Stadt",id:"Preposisi Akkusativ: für, ohne, durch, gegen, um",baca:"fyr dikh, o-ne tsu-ker, durkh di shtat",note:"für, ohne, durch, gegen, um selalu diikuti Akkusativ.\nDas Geschenk ist für dich. Kaffee ohne Zucker, bitte.\nWir gehen durch den Park. Um 8 Uhr = jam 8,\num die Ecke = di tikungan sana.",latihan:{text:"Hallo Schatz,\ndas Buch ist für dich. Ich komme um sieben Uhr und bringe es mit.\nBis gleich!",q:"Buku itu untuk siapa?",opts:["Pengirim pesan","Penerima pesan","Teman pengirim"],a:1,ex:"“für dich” = untukmu, jadi bukunya untuk penerima pesan. um sieben Uhr = jam tujuh."}},
    {bab:10,de:"aus Berlin · seit einem Jahr · von meiner Mutter",id:"Preposisi Dativ: aus, bei, mit, nach, seit, von, zu",baca:"aus ber-lin, zait ai-nem yar, fon mai-ner mu-ter",note:"aus, bei, mit, nach, seit, von, zu selalu diikuti Dativ.\nIch komme aus Indonesien. Seit einem Jahr lerne ich Deutsch.\nDas Geschenk ist von meiner Mutter. Nach dem Essen schlafe ich.",latihan:{text:"— Woher kommen Sie?\n— Ich komme aus der Türkei, aber ich wohne seit zwei Jahren in Köln.",q:"Sudah berapa lama dia tinggal di Köln?",opts:["Dua tahun","Sejak lahir","Dua bulan"],a:0,ex:"“seit zwei Jahren” = sejak dua tahun lalu, jadi sudah dua tahun tinggal di Köln. aus der Türkei = berasal dari Turki."}},
    {bab:7,de:"Das Buch liegt auf dem Tisch.",id:"Terletak vs meletakkan: liegen / legen",baca:"das bukh likt auf dem tish",note:"liegen = terletak (di mana? → Dativ): Das Buch liegt auf dem Tisch.\nlegen = meletakkan (ke mana? → Akkusativ):\nIch lege das Buch auf den Tisch.\nPasangan lain: stehen/stellen (berdiri/menaruh tegak),\nsitzen/setzen (duduk/mendudukkan), hängen (menggantung).",latihan:{text:"Hallo Lena,\ndeine Schlüssel liegen auf dem Küchentisch. Ich lege sie morgen in deine Tasche.\nLiebe Grüße, Papa",q:"Sekarang kuncinya ada di mana?",opts:["Di meja dapur","Di dalam tas Lena","Di saku Papa"],a:0,ex:"“liegen auf dem Küchentisch” = terletak di meja dapur. Besok baru diletakkan ke tas: Ich lege sie in deine Tasche."}},
    {bab:3,de:"Ich weiß das. · Ich kenne ihn.",id:"wissen vs kennen",baca:"ikh vais das, ikh ke-ne in",note:"wissen = tahu fakta/info: Ich weiß nicht, wo er wohnt.\nkennen = kenal orang/tempat/benda: Kennst du Berlin?\nich weiß, du weißt, er weiß · ich kenne, du kennst, er kennt\nOrang selalu pakai kennen, bukan wissen.",latihan:{text:"— Kennst du Frau Sommer?\n— Ja, ich kenne sie gut. Aber ich weiß nicht, wo sie jetzt arbeitet.",q:"Apa yang tidak diketahui orang itu?",opts:["Di mana Frau Sommer bekerja sekarang","Siapa Frau Sommer","Nama Frau Sommer"],a:0,ex:"Dia kenal Frau Sommer (ich kenne sie), tapi tidak tahu fakta tempat kerjanya sekarang (ich weiß nicht, wo …)."}},
    {bab:6,de:"Hier darf man nicht rauchen.",id:"man = orang pada umumnya",baca:"hir darf man nikht rau-khen",note:"man dipakai untuk aturan/kebiasaan umum, seperti “orang/kita”\ntanpa menyebut siapa. Kata kerjanya bentuk er/sie:\nMan kann hier gut essen. In Deutschland sagt man “Guten Tag”.\nHier darf man nicht parken.",latihan:{text:"SCHILD IM PARK:\nHier darf man keine Hunde mitbringen.\nVielen Dank für Ihr Verständnis!",q:"Apa yang dilarang di taman itu?",opts:["Membawa anjing","Duduk di taman","Makan di taman"],a:0,ex:"“Hier darf man keine Hunde mitbringen” = di sini orang tidak boleh membawa anjing. man = orang pada umumnya."}},
    {bab:10,de:"gelernt · gemacht · getrunken · gefahren",id:"Pola Partizip II (kata kerja masa lalu)",baca:"ge-lernt, ge-makht, ge-trung-ken, ge-fa-ren",note:"Kata kerja biasa: ge- + batang + -t → gelernt, gemacht, gekauft.\nKata kerja kuat: ge- + batang berubah + -en →\ngetrunken, gefahren, gesehen, geschrieben.\nTanpa ge-: studiert (-ieren), verstanden, bekommen.\nKata kerja pisah: aufgestanden, eingekauft.",latihan:{text:"Hallo Ben,\ngestern habe ich lange gearbeitet und danach einen Film gesehen. Heute bin ich müde.\nBis morgen, Clara",q:"Apa yang dilakukan Clara sesudah bekerja kemarin?",opts:["Menonton film","Belajar bahasa Jerman","Tidur siang"],a:0,ex:"“danach einen Film gesehen” = setelah itu menonton film. gesehen adalah Partizip II dari sehen."}},
    {bab:10,de:"Ich war krank. · Ich hatte keine Zeit.",id:"Masa lalu sein & haben: war / hatte",baca:"ikh var krank, ikh ha-te kai-ne tsait",note:"war = masa lalu sein (adalah/berada), hatte = masa lalu haben (punya).\nich war, du warst, er war, wir waren\nich hatte, du hattest, er hatte, wir hatten\nGestern war ich zu Hause. Wir hatten viel Spaß.",latihan:{text:"Hallo Tim,\ngestern war ich krank und hatte Fieber. Heute geht es mir besser. Wir sehen uns morgen!\nLiebe Grüße, Nina",q:"Kemarin Nina kenapa?",opts:["Sakit dan demam","Bekerja sampai malam","Pergi liburan"],a:0,ex:"“gestern war ich krank und hatte Fieber” = kemarin saya sakit dan demam. war dari sein, hatte dari haben."}},
    {bab:6,de:"Darf ich hier sitzen? · Du sollst mehr schlafen.",id:"dürfen (boleh) & sollen (seharusnya)",baca:"darf ikh hir zi-tsen, du zolst mer shla-fen",note:"dürfen = boleh/izin: Darf ich hier sitzen? Hier darf man nicht parken.\nsollen = seharusnya (saran/perintah dari orang lain):\nDer Arzt sagt, ich soll viel Wasser trinken.\nich darf, du darfst · ich soll, du sollst",latihan:{text:"Liebe Schüler,\nihr sollt morgen eure Bücher mitbringen. Im Klassenzimmer dürft ihr nicht essen.\nEure Lehrerin",q:"Apa yang harus dibawa murid-murid besok?",opts:["Buku mereka","Makanan","Tas baru"],a:0,ex:"“ihr sollt morgen eure Bücher mitbringen” = kalian harus membawa buku kalian besok. dürft … nicht essen = tidak boleh makan di kelas."}},
    {bab:8,de:"Ich trinke gern Kaffee, lieber Tee.",id:"Suka, lebih suka, paling suka: gern / lieber / am liebsten",baca:"ikh tring-ke gern ka-fe, li-ber te",note:"gern = suka melakukan, lieber = lebih suka,\nam liebsten = paling suka.\nIch spiele gern Fußball. Ich trinke lieber Tee.\nAm liebsten höre ich Musik.",latihan:{text:"— Spielst du gern Tennis?\n— Ja, aber am liebsten schwimme ich. Und du?",q:"Olahraga apa yang paling dia sukai?",opts:["Tenis","Renang","Sepak bola"],a:1,ex:"“am liebsten schwimme ich” = yang paling saya sukai adalah berenang. Tenis dia suka, tapi renang nomor satu."}},
    {bab:5,de:"Möchtest du etwas trinken? — Nein, nichts.",id:"etwas (sesuatu) & nichts (tidak ada apa-apa)",baca:"moekh-test du et-vas tring-ken, nain, nikhts",note:"etwas = sesuatu: Ich brauche etwas Zeit. Möchtest du etwas essen?\nnichts = tidak ada apa-apa: Er sagt nichts. Ich habe nichts gekauft.\nHati-hati: nicht = tidak (menolak kalimat),\nnichts = tidak ada apa-apa (bendanya yang kosong).",latihan:{text:"— Guten Tag, kann ich Ihnen helfen?\n— Danke, ich suche nur etwas für meine Mutter.",q:"Pelanggan itu mencari apa?",opts:["Sesuatu untuk ibunya","Tidak mencari apa-apa","Sesuatu untuk dirinya sendiri"],a:0,ex:"“ich suche nur etwas für meine Mutter” = saya hanya mencari sesuatu untuk ibu saya. etwas = sesuatu."}},
    {bab:9,de:"der rote Mantel · die rote Hose · das rote Kleid",id:"Kata sifat sesudah der/die/das",baca:"der ro-te man-tel, di ro-te ho-ze, das ro-te klait",note:"Sesudah der/die/das, kata sifat subjek akhirannya -e:\nder rote Mantel, die rote Hose, das rote Kleid.\nJamak akhirannya -en: die roten Schuhe.\nObjek laki-laki juga -en: Ich kaufe den roten Mantel.\nBandingkan sesudah ein: ein roter Mantel, ein rotes Kleid.",latihan:{text:"ANGEBOT:\nDer blaue Mantel kostet nur 40 Euro.\nDie blaue Hose kostet 25 Euro.",q:"Berapa harga mantel birunya?",opts:["25 Euro","40 Euro","65 Euro"],a:1,ex:"“Der blaue Mantel kostet nur 40 Euro” = mantel biru harganya hanya 40 Euro. Yang 25 Euro itu celananya."}},
    {bab:5,de:"Dieser Apfel ist süß. · Diese Hose ist schön.",id:"Menunjuk yang ini: dieser / diese / dieses",baca:"di-zer ap-fel ist zys, di-ze ho-ze ist shoen",note:"dieser + der · diese + die/jamak · dieses + das = ini (yang ini).\nDieser Apfel ist süß. Diese Hose ist schön. Dieses Buch ist neu.\nObjek laki-laki berubah: Ich möchte diesen Apfel.\nDiese Schuhe sind neu.",latihan:{text:"— Diese Schuhe sind schön, aber sie sind zu klein. Haben Sie sie größer?\n— Ja, natürlich. Hier, bitte.",q:"Apa masalah sepatu itu?",opts:["Terlalu kecil","Terlalu besar","Terlalu mahal"],a:0,ex:"“sie sind zu klein” = sepatunya terlalu kecil, makanya dia minta yang lebih besar (größer). Diese Schuhe = sepatu ini."}},
    {bab:7,de:"Ich bin zu Hause. · Ich gehe nach Hause.",id:"Di rumah vs pulang: zu Hause / nach Hause",baca:"ikh bin tsu hau-ze, ikh ge-e nakh hau-ze",note:"zu Hause = di rumah (posisi): Ich bin zu Hause. Ich bleibe zu Hause.\nnach Hause = ke rumah/pulang (arah): Ich gehe nach Hause.\nVon zu Hause arbeite ich oft. Jangan tertukar ya, Schatz!",latihan:{text:"Hallo Liebling,\nich bin schon zu Hause. Kommst du auch bald nach Hause? Das Essen ist fertig.\nKuss!",q:"Di mana pengirim pesan sekarang?",opts:["Di rumah","Dalam perjalanan pulang","Di kantor"],a:0,ex:"“ich bin schon zu Hause” = saya sudah di rumah. nach Hause untuk yang masih mau pulang: Kommst du auch bald nach Hause?"}}
  ];

  /* ================= READING =================
     Satu teks per bab, 8–9 kalimat, makin ke belakang makin panjang.
     Kosakatanya diambil dari kartu bab itu, jadi yang dibaca keras-keras
     persis kata yang baru dipelajari. Urutan array = nomor file audio
     contoh bacanya (reading-01, -02, …), jangan diacak. */
  var READING = [
    {bab:1,title:"Hallo, ich bin Sari",titleId:"Halo, saya Sari",sentences:[
      {de:"Hallo! Ich heiße Sari.",id:"Halo! Nama saya Sari.",baca:"ha-lo! ikh hai-se Sari"},
      {de:"Ich komme aus Indonesien.",id:"Saya berasal dari Indonesia.",baca:"ikh ko-me aus in-do-ne-zi-en"},
      {de:"Ich wohne in Jakarta.",id:"Saya tinggal di Jakarta.",baca:"ikh vo-ne in Jakarta"},
      {de:"Ich bin sechsundzwanzig Jahre alt.",id:"Saya berumur 26 tahun.",baca:"ikh bin zeks-unt-tsvan-tsikh ya-re alt"},
      {de:"Ich spreche Indonesisch und ein bisschen Deutsch.",id:"Saya bicara bahasa Indonesia dan sedikit bahasa Jerman.",baca:"ikh shpre-khe in-do-ne-zish unt ain bis-khen doitsh"},
      {de:"Ich lerne jeden Tag ein bisschen Deutsch.",id:"Saya belajar sedikit bahasa Jerman setiap hari.",baca:"ikh ler-ne ye-den tak ain bis-khen doitsh"},
      {de:"Heute geht es mir gut.",id:"Hari ini kabarku baik.",baca:"hoi-te get es mir gut"},
      {de:"Ich liebe Kaffee mit Milch und Zucker.",id:"Saya suka sekali kopi dengan susu dan gula.",baca:"ikh li-be ka-fe mit milkh unt tsu-ker"},
      {de:"Freut mich! Bis bald!",id:"Senang bertemu! Sampai jumpa lagi!",baca:"froit mikh! bis balt"}
    ]},
    {bab:2,title:"Meine Woche",titleId:"Semingguku",sentences:[
      {de:"Heute ist Montag.",id:"Hari ini Senin.",baca:"hoi-te ist mon-tak"},
      {de:"Am Montag lerne ich Deutsch.",id:"Hari Senin saya belajar bahasa Jerman.",baca:"am mon-tak ler-ne ikh doitsh"},
      {de:"Der Kurs beginnt um neun Uhr.",id:"Kursusnya mulai jam sembilan.",baca:"der kurs be-gint um noin ur"},
      {de:"Am Dienstag habe ich einen Termin um zehn Uhr.",id:"Hari Selasa saya ada janji temu jam sepuluh.",baca:"am dins-tak ha-be ikh ai-nen ter-min um tsen ur"},
      {de:"Mein Geburtstag ist im Juni.",id:"Ulang tahun saya di bulan Juni.",baca:"main ge-burts-tak ist im yu-ni"},
      {de:"Am Wochenende habe ich frei.",id:"Di akhir pekan saya libur.",baca:"am vo-khen-en-de ha-be ikh frai"},
      {de:"Am Samstag schlafe ich lange.",id:"Hari Sabtu saya tidur lama.",baca:"am zams-tak shla-fe ikh lang-e"},
      {de:"Am Sonntag treffe ich meine Freundin.",id:"Hari Minggu saya bertemu teman perempuanku.",baca:"am zon-tak tre-fe ikh mai-ne froin-din"},
      {de:"Wir trinken Kaffee und sprechen Deutsch.",id:"Kami minum kopi dan bicara bahasa Jerman.",baca:"vir tring-ken ka-fe unt shpre-khen doitsh"}
    ]},
    {bab:3,title:"Meine kleine Familie",titleId:"Keluarga kecilku",sentences:[
      {de:"Das ist meine Familie.",id:"Ini keluarga saya.",baca:"das ist mai-ne fa-mi-li-e"},
      {de:"Meine Mutter heißt Sinta und mein Vater heißt Budi.",id:"Ibu saya bernama Sinta dan ayah saya bernama Budi.",baca:"mai-ne mu-ter haist Sinta unt main fa-ter haist Budi"},
      {de:"Meine Mutter ist nett und lustig.",id:"Ibu saya baik dan lucu.",baca:"mai-ne mu-ter ist net unt lus-tikh"},
      {de:"Mein Vater arbeitet in einem Büro.",id:"Ayah saya bekerja di kantor.",baca:"main fa-ter ar-bai-tet in ai-nem by-ro"},
      {de:"Ich habe eine Schwester.",id:"Saya punya satu saudara perempuan.",baca:"ikh ha-be ai-ne shves-ter"},
      {de:"Sie ist jünger als ich.",id:"Dia lebih muda dari saya.",baca:"zi ist yung-er als ikh"},
      {de:"Wir wohnen zusammen in einem kleinen Haus.",id:"Kami tinggal bersama di rumah kecil.",baca:"vir vo-nen tsu-za-men in ai-nem klai-nen haus"},
      {de:"Am Wochenende essen wir zusammen und sprechen viel.",id:"Di akhir pekan kami makan bersama dan banyak mengobrol.",baca:"am vo-khen-en-de e-sen vir tsu-za-men unt shpre-khen fil"},
      {de:"Ich liebe meine Familie.",id:"Saya sayang keluarga saya.",baca:"ikh li-be mai-ne fa-mi-li-e"}
    ]},
    {bab:4,title:"Mein Tag",titleId:"Hariku",sentences:[
      {de:"Ich stehe um sechs Uhr auf.",id:"Saya bangun jam enam.",baca:"ikh shte-e um zeks ur auf"},
      {de:"Dann frühstücke ich und trinke Kaffee mit Milch.",id:"Lalu saya sarapan dan minum kopi susu.",baca:"dan fry-shty-ke ikh unt tring-ke ka-fe mit milkh"},
      {de:"Um acht Uhr fahre ich mit dem Bus zur Arbeit.",id:"Jam delapan saya naik bus ke tempat kerja.",baca:"um akht ur fa-re ikh mit dem bus tsur ar-bait"},
      {de:"Ich arbeite bis siebzehn Uhr.",id:"Saya bekerja sampai jam 17.00.",baca:"ikh ar-bai-te bis zip-tsen ur"},
      {de:"Am Abend koche ich Reis mit Gemüse.",id:"Malam hari saya masak nasi dengan sayuran.",baca:"am a-bent ko-khe ikh rais mit ge-my-ze"},
      {de:"Danach lerne ich Deutsch und höre Musik.",id:"Setelah itu saya belajar bahasa Jerman dan dengar musik.",baca:"da-nakh ler-ne ikh doitsh unt hoe-re mu-zik"},
      {de:"Um elf Uhr gehe ich ins Bett.",id:"Jam sebelas malam saya pergi tidur.",baca:"um elf ur ge-e ikh ins bet"},
      {de:"Am Sonntag schlafe ich lange und frühstücke langsam.",id:"Hari Minggu saya tidur lama dan sarapan pelan-pelan.",baca:"am zon-tak shla-fe ikh lang-e unt fry-shty-ke lang-zam"}
    ]},
    {bab:5,title:"Einkaufen am Samstag",titleId:"Belanja di hari Sabtu",sentences:[
      {de:"Am Samstag gehe ich in den Supermarkt.",id:"Hari Sabtu saya pergi ke supermarket.",baca:"am zams-tak ge-e ikh in den zu-per-markt"},
      {de:"Ich kaufe Brot, Käse, Äpfel und Tomaten.",id:"Saya beli roti, keju, apel, dan tomat.",baca:"ikh kau-fe brot, ke-ze, ep-fel unt to-ma-ten"},
      {de:"Ich brauche auch Milch, Zucker und Kaffee.",id:"Saya juga butuh susu, gula, dan kopi.",baca:"ikh brau-khe aukh milkh, tsu-ker unt ka-fe"},
      {de:"Die Tomaten kosten drei Euro.",id:"Tomatnya harganya tiga euro.",baca:"di to-ma-ten kos-ten drai oi-ro"},
      {de:"Der Käse ist teuer, aber sehr gut.",id:"Kejunya mahal, tapi enak sekali.",baca:"der ke-ze ist toi-er, a-ber zer gut"},
      {de:"An der Kasse sage ich: Guten Tag!",id:"Di kasir saya bilang: Selamat siang!",baca:"an der ka-se za-ge ikh: gu-ten tak"},
      {de:"Ich bezahle und sage: Vielen Dank!",id:"Saya membayar dan bilang: Terima kasih banyak!",baca:"ikh be-tsa-le unt za-ge: fi-len dangk"},
      {de:"Zu Hause koche ich und esse mit meiner Familie.",id:"Di rumah saya masak dan makan bersama keluarga.",baca:"tsu hau-ze ko-khe ikh unt e-se mit mai-ner fa-mi-li-e"}
    ]},
    {bab:6,title:"Im Büro",titleId:"Di kantor",sentences:[
      {de:"Ich arbeite in einem Büro.",id:"Saya bekerja di kantor.",baca:"ikh ar-bai-te in ai-nem by-ro"},
      {de:"Ich kann gut mit dem Computer arbeiten.",id:"Saya bisa bekerja dengan komputer dengan baik.",baca:"ikh kan gut mit dem kom-pyu-ter ar-bai-ten"},
      {de:"Jeden Tag schreibe ich E-Mails und spreche mit Kunden.",id:"Setiap hari saya menulis email dan bicara dengan klien.",baca:"ye-den tak shrai-be ikh i-meils unt shpre-khe mit kun-den"},
      {de:"Mein Chef ist freundlich und meine Kollegen sind nett.",id:"Atasan saya ramah dan rekan-rekan kerja saya baik.",baca:"main shef ist froint-likh unt mai-ne ko-le-gen zint net"},
      {de:"Um zwölf Uhr mache ich eine Pause.",id:"Jam dua belas saya istirahat.",baca:"um tsvoelf ur ma-khe ikh ai-ne pau-ze"},
      {de:"Ich esse Reis und trinke Wasser.",id:"Saya makan nasi dan minum air putih.",baca:"ikh e-se rais unt tring-ke va-ser"},
      {de:"Der Termin mit dem Kunden ist um vierzehn Uhr.",id:"Pertemuan dengan klien jam 14.00.",baca:"der ter-min mit dem kun-den ist um fir-tsen ur"},
      {de:"Ich lerne Deutsch für meine Zukunft.",id:"Saya belajar bahasa Jerman untuk masa depan saya.",baca:"ikh ler-ne doitsh fyr mai-ne tsu-kunft"}
    ]},
    {bab:7,title:"Meine Wohnung",titleId:"Tempat tinggalku",sentences:[
      {de:"Meine Wohnung ist klein, aber gemütlich.",id:"Tempat tinggal saya kecil, tapi nyaman.",baca:"mai-ne vo-nung ist klain, a-ber ge-myt-likh"},
      {de:"Sie hat ein Zimmer, eine Küche und ein Bad.",id:"Ada satu kamar, dapur, dan kamar mandi.",baca:"zi hat ain tsi-mer, ai-ne ky-khe unt ain bat"},
      {de:"In meinem Zimmer stehen ein Tisch, ein Stuhl und ein Bett.",id:"Di kamar saya ada meja, kursi, dan tempat tidur.",baca:"in mai-nem tsi-mer shte-en ain tish, ain shtul unt ain bet"},
      {de:"Auf dem Tisch liegt ein Buch.",id:"Di atas meja ada sebuah buku.",baca:"auf dem tish likt ain bukh"},
      {de:"Die Küche ist neben dem Bad.",id:"Dapurnya di samping kamar mandi.",baca:"di ky-khe ist ne-ben dem bat"},
      {de:"Der Supermarkt ist in der Nähe.",id:"Supermarketnya dekat sini.",baca:"der zu-per-markt ist in der ne-e"},
      {de:"Die Stadt ist groß und laut, aber ich wohne gern hier.",id:"Kotanya besar dan ramai, tapi saya senang tinggal di sini.",baca:"di shtat ist gros unt laut, a-ber ikh vo-ne gern hir"},
      {de:"Am Abend ist es in meiner Wohnung ruhig.",id:"Malam hari tempat tinggal saya tenang.",baca:"am a-bent ist es in mai-ner vo-nung ru-ikh"}
    ]},
    {bab:8,title:"Freizeit und Wetter",titleId:"Waktu luang dan cuaca",sentences:[
      {de:"In meiner Freizeit höre ich gern Musik.",id:"Di waktu luang saya suka dengar musik.",baca:"in mai-ner frai-tsait hoe-re ikh gern mu-zik"},
      {de:"Ich schwimme gern und fahre gern Fahrrad.",id:"Saya suka berenang dan suka naik sepeda.",baca:"ikh shvi-me gern unt fa-re gern far-rat"},
      {de:"Am liebsten reise ich mit Freunden.",id:"Paling suka saya bepergian dengan teman.",baca:"am lip-sten rai-ze ikh mit froin-den"},
      {de:"Heute ist das Wetter schön und sonnig.",id:"Hari ini cuacanya bagus dan cerah.",baca:"hoi-te ist das ve-ter shoen unt zo-nikh"},
      {de:"Wir gehen in den Park und essen ein Eis.",id:"Kami pergi ke taman dan makan es krim.",baca:"vir ge-en in den park unt e-sen ain ais"},
      {de:"Morgen regnet es vielleicht.",id:"Besok mungkin hujan.",baca:"mor-gen reg-net es fi-laikht"},
      {de:"Dann bleibe ich zu Hause und sehe einen Film.",id:"Kalau begitu saya di rumah saja dan nonton film.",baca:"dan blai-be ikh tsu hau-ze unt ze-e ai-nen film"},
      {de:"Im Winter ist es kalt, aber im Sommer ist es warm.",id:"Di musim dingin dingin, tapi di musim panas hangat.",baca:"im vin-ter ist es kalt, a-ber im zo-mer ist es varm"}
    ]},
    {bab:9,title:"Mir geht es nicht gut",titleId:"Badanku tidak enak",sentences:[
      {de:"Heute geht es mir nicht gut.",id:"Hari ini badan saya tidak enak.",baca:"hoi-te get es mir nikht gut"},
      {de:"Ich habe Kopfschmerzen und ein bisschen Fieber.",id:"Kepala saya sakit dan sedikit demam.",baca:"ikh ha-be kopf-shmer-tsen unt ain bis-khen fi-ber"},
      {de:"Ich muss zum Arzt gehen.",id:"Saya harus pergi ke dokter.",baca:"ikh mus tsum artst ge-en"},
      {de:"Der Arzt sagt: Nehmen Sie diese Tabletten und schlafen Sie viel.",id:"Dokternya bilang: Minum tablet ini dan tidur yang banyak.",baca:"der artst zakt: ne-men zi di-ze ta-ble-ten unt shla-fen zi fil"},
      {de:"Zu Hause trinke ich Tee mit Honig.",id:"Di rumah saya minum teh dengan madu.",baca:"tsu hau-ze tring-ke ikh te mit ho-nikh"},
      {de:"Ich trage eine warme Jacke und bleibe im Bett.",id:"Saya pakai jaket hangat dan tetap di tempat tidur.",baca:"ikh tra-ge ai-ne var-me ya-ke unt blai-be im bet"},
      {de:"Ich möchte bald wieder gesund sein.",id:"Saya ingin segera sehat lagi.",baca:"ikh moekh-te balt vi-der ge-zunt zain"},
      {de:"Gesundheit ist sehr wichtig.",id:"Kesehatan itu sangat penting.",baca:"ge-zunt-hait ist zer vikh-tikh"}
    ]},
    {bab:10,title:"Eine Reise nach Berlin",titleId:"Perjalanan ke Berlin",sentences:[
      {de:"Morgen fahre ich mit dem Zug nach Berlin.",id:"Besok saya naik kereta ke Berlin.",baca:"mor-gen fa-re ikh mit dem tsuk nakh ber-lin"},
      {de:"Der Zug fährt um acht Uhr vom Bahnhof ab.",id:"Keretanya berangkat jam delapan dari stasiun.",baca:"der tsuk fert um akht ur fom ban-hof ap"},
      {de:"Ich habe eine Fahrkarte und einen kleinen Koffer.",id:"Saya punya tiket dan koper kecil.",baca:"ikh ha-be ai-ne far-kar-te unt ai-nen klai-nen ko-fer"},
      {de:"Am Bahnhof frage ich: Entschuldigung, wo ist Gleis fünf?",id:"Di stasiun saya bertanya: Permisi, peron lima di mana?",baca:"am ban-hof fra-ge ikh: ent-shul-di-gung, vo ist glais fynf"},
      {de:"Ein Mann sagt: Gehen Sie geradeaus und dann links.",id:"Seorang laki-laki bilang: Jalan lurus lalu belok kiri.",baca:"ain man zakt: ge-en zi ge-ra-de-aus unt dan links"},
      {de:"Im Zug sitze ich am Fenster und sehe die Stadt.",id:"Di kereta saya duduk di dekat jendela dan melihat kota.",baca:"im tsuk zi-tse ikh am fens-ter unt ze-e di shtat"},
      {de:"In Berlin besuche ich meine Freundin.",id:"Di Berlin saya mengunjungi teman perempuanku.",baca:"in ber-lin be-zu-khe ikh mai-ne froin-din"},
      {de:"Wir gehen ins Kino und essen zusammen.",id:"Kami pergi ke bioskop dan makan bersama.",baca:"vir ge-en ins ki-no unt e-sen tsu-za-men"},
      {de:"Berlin ist groß und interessant.",id:"Berlin besar dan menarik.",baca:"ber-lin ist gros unt in-te-re-sant"}
    ]}
  ];

  /* ================= SIMULASI: DATA ================= */
  /* Struktur gaya Modellsatz Start Deutsch 1: Teil 1 = 6 dialog
     pendek a/b/c (audio 2 kali), Teil 2 = 4 pengumuman
     Richtig/Falsch (audio cuma 1 kali), Teil 3 = 5 pesan telepon
     a/b/c (audio 2 kali). Semua soal dibuat sendiri, bukan salinan
     soal resmi — yang ditiru cuma formatnya. */
  var SIM_HOEREN = [
    {teil:"Teil 1 · Dialog pendek",plays:2,audio:"Guten Tag, ich möchte einen Termin beim Arzt. Geht es am Donnerstag um zehn Uhr? Ja, Donnerstag um zehn ist gut. Bringen Sie bitte Ihre Versicherungskarte mit.",q:"Wann ist der Termin beim Arzt?",opts:["Am Mittwoch um zehn Uhr","Am Donnerstag um zehn Uhr","Am Donnerstag um zwölf Uhr"],a:1,ex:"Janji dokternya Kamis jam 10, Schatz. Jangan lupa bawa kartu asuransi."},
    {teil:"Teil 1 · Dialog pendek",plays:2,audio:"Entschuldigung, wie komme ich zum Bahnhof? Gehen Sie geradeaus und dann links. Der Bahnhof ist neben dem Hotel.",q:"Wo ist der Bahnhof?",opts:["Neben dem Hotel","Neben der Schule","Im Hotel"],a:0,ex:"Stasiunnya di samping hotel, jalan lurus lalu belok kiri."},
    {teil:"Teil 1 · Dialog pendek",plays:2,audio:"Was möchten Sie trinken? Einen Kaffee mit Milch, bitte. Und ein Wasser. Gern. Möchten Sie auch etwas essen? Nein, danke.",q:"Was möchte die Person trinken?",opts:["Nur einen Kaffee","Einen Tee und ein Wasser","Einen Kaffee mit Milch und ein Wasser"],a:2,ex:"Dia pesan kopi susu dan air putih, tidak makan."},
    {teil:"Teil 1 · Dialog pendek",plays:2,audio:"Hallo Anna, hast du am Samstag Zeit? Wir gehen ins Kino. Am Samstag arbeite ich. Aber am Sonntag habe ich frei. Gut, dann gehen wir am Sonntag.",q:"Wann gehen sie ins Kino?",opts:["Am Samstag","Am Sonntag","Am Freitag"],a:1,ex:"Sabtu Anna kerja, jadi bioskopnya Minggu."},
    {teil:"Teil 1 · Dialog pendek",plays:2,audio:"Wie viel kostet die Hose? Sie kostet neunundvierzig Euro. Das ist teuer. Haben Sie eine billigere? Ja, diese hier kostet fünfunddreißig Euro.",q:"Wie viel kostet die billigere Hose?",opts:["49 Euro","45 Euro","35 Euro"],a:2,ex:"Celana yang lebih murah 35 euro. Ingat angka dibaca terbalik: fünfunddreißig."},
    {teil:"Teil 1 · Dialog pendek",plays:2,audio:"Entschuldigung, fährt der Bus zum Flughafen hier ab? Nein, der Bus fährt am Hauptbahnhof ab. Hier hält nur die Straßenbahn. Vielen Dank!",q:"Wo fährt der Bus zum Flughafen ab?",opts:["Hier","Am Hauptbahnhof","Am Flughafen"],a:1,ex:"Bus ke bandara berangkat dari Hauptbahnhof (stasiun utama). Di sini cuma trem yang berhenti, Schatz."},
    {teil:"Teil 2 · Pengumuman",plays:1,audio:"Achtung, eine Durchsage. Der Zug nach München fährt heute nicht um acht Uhr, sondern um acht Uhr zwanzig von Gleis fünf ab.",q:"Der Zug nach München fährt um 8.20 Uhr ab.",opts:["Richtig","Falsch"],a:0,ex:"Betul, keretanya mundur ke 08.20 dari peron 5, bukan jam 8."},
    {teil:"Teil 2 · Pengumuman",plays:1,audio:"Liebe Kunden, unser Supermarkt ist heute bis zweiundzwanzig Uhr geöffnet. Morgen, am Sonntag, ist der Supermarkt geschlossen.",q:"Der Supermarkt ist am Sonntag geöffnet.",opts:["Richtig","Falsch"],a:1,ex:"Salah, Schatz: hari ini buka sampai 22.00, tapi Minggu tutup."},
    {teil:"Teil 2 · Pengumuman",plays:1,audio:"Der Deutschkurs beginnt am Montag um neun Uhr in Raum zwölf. Bitte bringen Sie ein Buch und einen Stift mit.",q:"Die Schüler müssen ein Buch und einen Stift mitbringen.",opts:["Richtig","Falsch"],a:0,ex:"Betul. Kursus Senin jam 9 di ruang 12, bawa buku dan pulpen ya."},
    {teil:"Teil 2 · Pengumuman",plays:1,audio:"Achtung im Kaufhaus: Die Kinderkleidung finden Sie im zweiten Stock. Die Schuhe sind im ersten Stock.",q:"Die Schuhe sind im zweiten Stock.",opts:["Richtig","Falsch"],a:1,ex:"Salah: sepatu di ersten Stock (lantai 2), pakaian anak yang di zweiten Stock (lantai 3)."},
    {teil:"Teil 3 · Pesan telepon",plays:2,audio:"Hallo, hier ist Frau Weber von der Sprachschule. Ihr Kurs am Dienstag fällt aus. Der nächste Kurs ist am Donnerstag um achtzehn Uhr. Auf Wiederhören.",q:"Wann ist der nächste Kurs?",opts:["Am Dienstag","Am Donnerstag um 18 Uhr","Am Donnerstag um 8 Uhr"],a:1,ex:"Kursus Selasa batal, berikutnya Kamis jam 18.00."},
    {teil:"Teil 3 · Pesan telepon",plays:2,audio:"Guten Tag, hier ist die Praxis Doktor Klein. Ihr Termin am Freitag ist leider nicht möglich. Bitte rufen Sie uns an. Unsere Nummer ist null drei null, vier fünf sechs sieben acht.",q:"Was soll der Patient machen?",opts:["Am Freitag kommen","Die Praxis anrufen","Eine E-Mail schreiben"],a:1,ex:"Janji Jumat tidak bisa, pasien diminta menelepon."},
    {teil:"Teil 3 · Pesan telepon",plays:2,audio:"Hi Sari, hier ist Sarah. Ich bin krank und kann heute nicht zur Arbeit kommen. Kannst du bitte meinen Termin um elf Uhr übernehmen? Danke dir!",q:"Warum ruft Sarah an?",opts:["Sie ist krank","Sie hat Urlaub","Sie ist im Kino"],a:0,ex:"Sarah sakit, minta Sari menggantikan janji jam 11."},
    {teil:"Teil 3 · Pesan telepon",plays:2,audio:"Hallo Mama, hier ist Tom. Der Zug hat Verspätung. Ich komme erst um neunzehn Uhr an, nicht um achtzehn Uhr. Bis später!",q:"Wann kommt Tom an?",opts:["Um 18 Uhr","Um 19 Uhr","Um 9 Uhr"],a:1,ex:"Kereta terlambat, Tom tiba jam 19.00."},
    {teil:"Teil 3 · Pesan telepon",plays:2,audio:"Guten Tag, hier ist das Hotel Sonne. Ihr Zimmer ist ab vierzehn Uhr frei. Das Frühstück gibt es von sieben bis zehn Uhr. Wir freuen uns auf Sie.",q:"Ab wann ist das Zimmer frei?",opts:["Ab 7 Uhr","Ab 10 Uhr","Ab 14 Uhr"],a:2,ex:"Kamar siap mulai jam 14.00, sarapan 07.00–10.00."}
  ];

  /* Struktur gaya Modellsatz Start Deutsch 1: Teil 1 = 5
     Richtig/Falsch dari 2 teks pendek, Teil 2 = 5 soal a/b
     mencari informasi di dua situs/iklan, Teil 3 = 5
     Richtig/Falsch dari papan tanda, pengumuman, dan jam buka. */
  var SIM_LESEN = [
    {teil:"Teil 1 · Teks 1 dari 2",text:"Liebe Sari,\nam Freitag habe ich Geburtstag. Ich mache eine kleine Party bei mir zu Hause. Die Party beginnt um 18 Uhr. Kannst du einen Salat mitbringen? Getränke habe ich schon.\nViele Grüße\nLena",q:"Lena feiert ihren Geburtstag am Samstag.",opts:["Richtig","Falsch"],a:1,ex:"Salah, Schatz: ulang tahun Lena hari Jumat (am Freitag), bukan Sabtu."},
    {teil:"Teil 1 · Teks 1 dari 2",text:"Liebe Sari,\nam Freitag habe ich Geburtstag. Ich mache eine kleine Party bei mir zu Hause. Die Party beginnt um 18 Uhr. Kannst du einen Salat mitbringen? Getränke habe ich schon.\nViele Grüße\nLena",q:"Die Party beginnt um 18 Uhr.",opts:["Richtig","Falsch"],a:0,ex:"Betul, pestanya mulai jam 18.00 di rumah Lena."},
    {teil:"Teil 1 · Teks 1 dari 2",text:"Liebe Sari,\nam Freitag habe ich Geburtstag. Ich mache eine kleine Party bei mir zu Hause. Die Party beginnt um 18 Uhr. Kannst du einen Salat mitbringen? Getränke habe ich schon.\nViele Grüße\nLena",q:"Sari soll Getränke mitbringen.",opts:["Richtig","Falsch"],a:1,ex:"Salah: Sari diminta bawa salad. Minumannya Lena sudah punya."},
    {teil:"Teil 1 · Teks 2 dari 2",text:"Hallo Herr Braun,\nich kann morgen leider nicht zum Deutschkurs kommen. Ich bin krank. Die Hausaufgaben schicke ich Ihnen per E-Mail.\nMit freundlichen Grüßen\nSari Wulandari",q:"Sari kommt morgen zum Deutschkurs.",opts:["Richtig","Falsch"],a:1,ex:"Salah, Sari sakit jadi besok tidak bisa datang ke kursus."},
    {teil:"Teil 1 · Teks 2 dari 2",text:"Hallo Herr Braun,\nich kann morgen leider nicht zum Deutschkurs kommen. Ich bin krank. Die Hausaufgaben schicke ich Ihnen per E-Mail.\nMit freundlichen Grüßen\nSari Wulandari",q:"Sari schickt die Hausaufgaben per E-Mail.",opts:["Richtig","Falsch"],a:0,ex:"Betul, PR-nya tetap dikirim lewat email. Rajin ya, Schatz."},
    {teil:"Teil 2 · Cari informasi a/b",text:"a) Sprachschule Sonne\nDeutsch A1 am Abend\nMontag und Mittwoch, 18–20 Uhr\n\nb) Sprachschule Mond\nDeutsch A1 am Vormittag\nDienstag und Donnerstag, 9–11 Uhr",q:"Du suchst einen Deutschkurs am Abend. Wo ist der Kurs am Abend?",opts:["Sprachschule Sonne","Sprachschule Mond"],a:0,ex:"Yang malam Sprachschule Sonne, Senin & Rabu 18.00–20.00. Mond itu pagi."},
    {teil:"Teil 2 · Cari informasi a/b",text:"a) Wohnung in der Parkstraße\n2 Zimmer, Küche und Bad\n480 Euro im Monat\n\nb) Wohnung am See\n3 Zimmer, Küche, Bad und Balkon\n620 Euro im Monat",q:"Du suchst eine Wohnung mit Balkon. Welche Wohnung hat einen Balkon?",opts:["Wohnung in der Parkstraße","Wohnung am See"],a:1,ex:"Yang ada balkonnya Wohnung am See, 620 euro. Yang di Parkstraße tidak disebut balkon."},
    {teil:"Teil 2 · Cari informasi a/b",text:"a) Bäckerei Klein\nMontag bis Samstag 7–18 Uhr\nSonntag geschlossen\n\nb) Markt am Bahnhof\njeden Tag 6–22 Uhr\nauch am Sonntag geöffnet",q:"Du möchtest am Sonntag Brot kaufen. Welches Geschäft ist am Sonntag geöffnet?",opts:["Bäckerei Klein","Markt am Bahnhof"],a:1,ex:"Hari Minggu cuma Markt am Bahnhof yang buka, sampai 22.00."},
    {teil:"Teil 2 · Cari informasi a/b",text:"a) Café Blume sucht Hilfe\nfür Samstag und Sonntag\nBitte im Café fragen\n\nb) Büro Schmidt sucht eine Sekretärin\nMontag bis Freitag\nE-Mail an: buero@schmidt.de",q:"Du suchst eine Arbeit am Wochenende. Wo kannst du am Wochenende arbeiten?",opts:["Café Blume","Büro Schmidt"],a:0,ex:"Café Blume cari bantuan Sabtu-Minggu. Büro Schmidt Senin-Jumat, Schatz."},
    {teil:"Teil 2 · Cari informasi a/b",text:"a) Sportstudio Fit\nYoga am Dienstag um 19 Uhr\n\nb) Yogahaus Luna\nYoga am Montag und Freitag um 8 Uhr",q:"Du möchtest Yoga am Morgen machen. Wo ist Yoga am Morgen?",opts:["Sportstudio Fit","Yogahaus Luna"],a:1,ex:"Yoga pagi di Yogahaus Luna jam 8. Di Sportstudio Fit malam jam 19.00."},
    {teil:"Teil 3 · Papan tanda & jam buka",text:"BIBLIOTHEK\nÖffnungszeiten:\nMontag bis Freitag 9–18 Uhr\nSamstag 10–14 Uhr",q:"Die Bibliothek ist am Samstag geöffnet.",opts:["Richtig","Falsch"],a:0,ex:"Betul, Sabtu buka 10.00–14.00. Minggu yang tidak disebut."},
    {teil:"Teil 3 · Papan tanda & jam buka",text:"RAUCHEN VERBOTEN\nBitte vor dem Haus rauchen",q:"Man darf im Haus rauchen.",opts:["Richtig","Falsch"],a:1,ex:"Salah: rauchen verboten = dilarang merokok di dalam, silakan di depan rumah."},
    {teil:"Teil 3 · Papan tanda & jam buka",text:"ARZTPRAXIS DR. SOMMER\nSprechzeiten: Mo, Di, Do 8–12 Uhr\nMittwoch und Freitag geschlossen",q:"Am Mittwoch kann man zu Dr. Sommer gehen.",opts:["Richtig","Falsch"],a:1,ex:"Salah, Schatz: Rabu dan Jumat praktiknya tutup. Datang Senin, Selasa, atau Kamis pagi."},
    {teil:"Teil 3 · Papan tanda & jam buka",text:"PARKEN NUR FÜR KUNDEN\nMaximal 2 Stunden",q:"Kunden dürfen hier zwei Stunden parken.",opts:["Richtig","Falsch"],a:0,ex:"Betul, pelanggan boleh parkir maksimal 2 jam."},
    {teil:"Teil 3 · Papan tanda & jam buka",text:"AUSGANG →\nBitte die Tür schließen",q:"Hier kommt man herein.",opts:["Richtig","Falsch"],a:1,ex:"Salah: Ausgang itu pintu keluar, bukan masuk. Jangan lupa tutup pintunya ya."}
  ];

  var SIM_SCHREIBEN = {
    formTitle:"Teil 1 · Formulir: 5 informasi yang hilang",
    formIntro:"Skenarionya begini, Schatz: Sari mau mendaftar kartu perpustakaan. Nama lengkapnya Sari Wulandari — Sari itu nama depannya. Dia berulang tahun ke-26 pada 18 Juni 2026, dan dia lahir di Bandung. Sejak 2024 dia tinggal di ibu kota Jerman. Emailnya memakai nama sari.wulandari di domain beispiel.de. Dari cerita itu, isi 5 kolom yang hilang di formulir ini ya.",
    fields:[
      {label:"Familienname",hint:"nama keluarga",answer:"Wulandari",exact:["wulandari"]},
      {label:"Geburtsdatum",hint:"tanggal lahir",answer:"18. Juni 2000 (18.06.2000) — ulang tahun ke-26 di 2026, jadi lahir 2026 − 26 = 2000",stripDots:true,exact:["18juni2000","18062000","1862000","20000618","2000618"]},
      {label:"Geburtsort",hint:"tempat lahir",answer:"Bandung",exact:["bandung"]},
      {label:"Wohnort",hint:"kota tempat tinggal sekarang",answer:"Berlin — ibu kota Jerman",exact:["berlin"]},
      {label:"E-Mail",hint:"email",answer:"sari.wulandari@beispiel.de",exact:["sari.wulandari@beispiel.de"]}
    ],
    msgTitle:"Teil 2 · Tulis pesan singkat (±30 kata)",
    msgIntro:"Temanmu, Sarah, mengundangmu makan malam Sabtu ini. Tulis pesan untuk Sarah. Isi wajibnya tiga poin ini:",
    points:["Ucapkan terima kasih atas undangannya","Bilang kamu bisa datang jam 19.00","Tanya: kamu perlu bawa apa? (misalnya kue atau minuman)"],
    model:"Liebe Sarah,\nvielen Dank für deine Einladung! Ich komme gern am Samstag um 19 Uhr zu dir. Soll ich etwas mitbringen? Vielleicht einen Kuchen oder Getränke? Schreib mir bitte kurz.\nBis Samstag!\nViele Grüße\nSari",
    checks:[
      "Ada sapaan pembuka (Liebe Sarah,)",
      "Tiga poin wajib semua tertulis (terima kasih, bisa jam 19.00, tanya bawa apa)",
      "Ada penutup + nama (Viele Grüße, Sari)",
      "Panjangnya sekitar 30 kata (25–40 masih aman)",
      "Kalimatnya bisa dipahami walau ada salah kecil"
    ]
  };

  var SIM_SPRECHEN = {
    teil1:[
      {prompt:"Stellen Sie sich vor: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.",id:"Perkenalkan dirimu: nama, umur, negara, tempat tinggal, bahasa, pekerjaan, hobi.",model:"Hallo, ich heiße Sari Wulandari. Ich bin sechsundzwanzig Jahre alt. Ich komme aus Indonesien und wohne in Bandung. Ich spreche Indonesisch und ein bisschen Deutsch. Ich habe Wirtschaft studiert. In meiner Freizeit höre ich gern Musik und trinke Kaffee."},
      {prompt:"Buchstabieren Sie Ihren Familiennamen.",id:"Eja nama keluargamu huruf per huruf.",model:"W-U-L-A-N-D-A-R-I. (nama hurufnya dibaca: ve-u-el-a-en-de-a-er-i)"},
      {prompt:"Sagen Sie Ihre Telefonnummer.",id:"Sebutkan nomor teleponmu angka per angka.",model:"Null eins sieben zwei, drei vier fünf sechs sieben acht neun. (0172 3456789 — pakai nomor contoh ini, atau nomor aslimu sendiri)"}
    ],
    /* Desain baru Teil 2: tepat 2 tema per run, tiap tema kamu
       bertanya lalu menjawab. Temanya diambil acak dari kartu
       variasi ini (Essen und Trinken, Einkaufen, Wohnen,
       Familie, Ferien) biar nggak bosan. */
    teil2:[
      {thema:"Essen und Trinken",word:"Frühstück",wordId:"sarapan",ask:"Was frühstücken Sie gern?",answer:"Ich frühstücke gern Brot mit Käse und trinke Kaffee mit Milch.",id:"Tanya soal sarapan, lalu jawab pertanyaan contohnya."},
      {thema:"Einkaufen",word:"Supermarkt",wordId:"supermarket",ask:"Was kaufen Sie im Supermarkt?",answer:"Ich kaufe im Supermarkt Brot, Milch und Obst. Am Samstag gehe ich auf den Markt.",id:"Tanya belanjaan di supermarket, lalu jawab."},
      {thema:"Wohnen",word:"Wohnung",wordId:"apartemen / tempat tinggal",ask:"Wo wohnen Sie? Wie ist Ihre Wohnung?",answer:"Ich wohne in Berlin. Meine Wohnung ist klein, aber gemütlich. Sie hat ein Zimmer, eine Küche und ein Bad.",id:"Tanya soal tempat tinggal, lalu jawab."},
      {thema:"Familie",word:"Geschwister",wordId:"saudara kandung",ask:"Haben Sie Geschwister?",answer:"Nein, ich habe keine Geschwister. Ich bin ein Einzelkind. Meine Eltern wohnen in Bandung.",id:"Tanya soal saudara kandung, lalu jawab."},
      {thema:"Ferien",word:"Meer",wordId:"laut",ask:"Was machen Sie in den Ferien?",answer:"In den Ferien fahre ich ans Meer und besuche meine Freunde. Ich schwimme gern.",id:"Tanya kegiatan liburan, lalu jawab."}
    ],
    /* Teil 3 desain baru: merumuskan permintaan lalu bereaksi.
       Tanda ! = buat permintaan/perintah sopan, ? = buat
       pertanyaan — pasanganmu yang bereaksi/menjawab. */
    teil3:[
      {mark:"!",situation:"Kamu di kelas, tidak bawa pulpen. Minta tolong ke temanmu.",model:"Entschuldigung, hast du einen Stift für mich? Ich habe meinen Stift vergessen.",react:"Ja, gern. Hier, bitte. — Vielen Dank!"},
      {mark:"!",situation:"Kamu di restoran, mau minta bon ke pelayan.",model:"Entschuldigung, die Rechnung, bitte. Wir möchten zahlen.",react:"Zusammen oder getrennt? — Zusammen, bitte."},
      {mark:"!",situation:"Kamu tidak paham kata guru. Minta diulang pelan-pelan.",model:"Entschuldigung, ich verstehe das nicht. Können Sie das bitte langsam wiederholen?",react:"Natürlich, gern. — Vielen Dank!"},
      {mark:"!",situation:"Kamu mau pinjam buku temanmu untuk akhir pekan.",model:"Kannst du mir bitte dein Buch leihen? Ich brauche es am Wochenende.",react:"Ja, klar. Hier ist es. — Danke schön!"},
      {mark:"?",situation:"Kamu di stasiun, tanya jam berangkat kereta ke Berlin.",model:"Entschuldigung, wann fährt der Zug nach Berlin ab?",react:"Um acht Uhr zwanzig, Gleis fünf. — Vielen Dank!"},
      {mark:"!",situation:"Jendelanya terbuka dan kamu kedinginan. Minta tolong ditutup.",model:"Mir ist kalt. Kannst du bitte das Fenster schließen?",react:"Ja, natürlich. — Danke dir!"}
    ],
    checks:[
      "Teil 1: perkenalan, ejaan nama, dan nomor telepon tertangkap dari transkrip VN",
      "Teil 2: dua tema, masing-masing ada pertanyaan dan jawaban yang nyambung dengan kartu kata",
      "Teil 3: permintaan/pertanyaan sopan (bitte/Entschuldigung) dan kata kuncinya tertangkap, lalu ada reaksi",
      "Semua dinilai otomatis dari transkrip VN yang dibuat di HP kamu"
    ]
  };

  /* ================= STATE ================= */
  var DECKS = { kalimat:KALIMAT, kosakata:KOSAKATA, grammatik:GRAMMATIK };
  var TOTAL = KALIMAT.length + KOSAKATA.length + GRAMMATIK.length;
  var mode = "kalimat";
  var filter = "semua";
  var babFilter = 0;
  var order = {}, pos = {}, hafal = {};
  /* Urutan awal tampilan: Grammatik urut per bab (bab 1 dulu, dst),
     deck lain urut seperti datanya. Ini cuma urutan tampil — indeks
     data tidak berubah, jadi nomor audio & tanda hafal kartu lama
     tetap menunjuk kartu yang sama. */
  function defaultOrder(k){
    var idx = DECKS[k].map(function(_,i){return i;});
    if(k === "grammatik"){
      idx.sort(function(a,b){ return (DECKS[k][a].bab - DECKS[k][b].bab) || (a - b); });
    }
    return idx;
  }
  Object.keys(DECKS).forEach(function(k){
    order[k] = defaultOrder(k);
    pos[k] = 0; hafal[k] = {};
  });

  /* ===== Progres tersimpan permanen di HP/browser ini (localStorage) =====
     Tanda hafal, posisi kartu, saringan, skor terbaik, dan nilai simulasi
     tetap ada walau tab ditutup dan dibuka lagi berhari-hari kemudian.
     Datanya hanya di perangkat masing-masing, tidak terkirim ke mana pun. */
  var STORE_KEY = "flashcard-bahasa-jerman-progress-v1";
  var bestScores = { kuis:null, tulis:null, artikel:null };
  var lastDeckMode = "kalimat";
  function saveProgress(){
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify({
        hafal: hafal, pos: pos, order: order,
        mode: lastDeckMode, filter: filter, babFilter: babFilter,
        bestScores: bestScores,
        reading: (typeof reading !== "undefined" && reading) ? { i: reading.i, showBaca: !!reading.showBaca, showArti: !!reading.showArti } : null,
        simScores: (typeof simScores !== "undefined" && simScores) ? simScores : null
      }));
    } catch(e){}
  }
  function recordBest(key, score){
    if(bestScores[key] === null || score > bestScores[key]) bestScores[key] = score;
    saveProgress();
    return bestScores[key];
  }
  (function restoreProgress(){
    var saved = null;
    try { saved = JSON.parse(window.localStorage.getItem(STORE_KEY) || "null"); } catch(e){}
    if(!saved || typeof saved !== "object") return;
    Object.keys(DECKS).forEach(function(k){
      if(saved.hafal && saved.hafal[k]){
        Object.keys(saved.hafal[k]).forEach(function(idx){
          var i = parseInt(idx, 10);
          if(i >= 0 && i < DECKS[k].length) hafal[k][i] = true;
        });
      }
      if(saved.order && Array.isArray(saved.order[k]) && saved.order[k].length === DECKS[k].length){
        var seen = {}, ok = true;
        saved.order[k].forEach(function(i){
          if(typeof i !== "number" || i < 0 || i >= DECKS[k].length || seen[i]) ok = false;
          seen[i] = true;
        });
        if(ok) order[k] = saved.order[k].slice();
      }
      if(saved.pos && typeof saved.pos[k] === "number" && saved.pos[k] >= 0) pos[k] = Math.floor(saved.pos[k]);
    });
    if(saved.mode && DECKS[saved.mode]){ mode = saved.mode; lastDeckMode = saved.mode; }
    if(["semua","belum","hafal"].indexOf(saved.filter) >= 0) filter = saved.filter;
    if(typeof saved.babFilter === "number" && saved.babFilter >= 0 && saved.babFilter <= 10) babFilter = Math.floor(saved.babFilter);
    if(saved.bestScores){
      ["kuis","tulis","artikel"].forEach(function(k){
        if(typeof saved.bestScores[k] === "number") bestScores[k] = saved.bestScores[k];
      });
    }
    window.__savedSimScores = saved.simScores || null;
    window.__savedReading = saved.reading || null;
  })();

  function $(id){ return document.getElementById(id); }
  function shuffleArr(a){
    var b = a.slice();
    for(var i=b.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=b[i]; b[i]=b[j]; b[j]=t; }
    return b;
  }
  /* ===== Suara contoh (Dengarkan) =====
     Setiap kartu & audio simulasi punya file rekaman suara Jerman asli
     di assets/audio/, diputar lewat elemen <audio>. Cara lama memakai
     speechSynthesis bawaan HP, yang sering diam saja di browser dalam
     WhatsApp dan di HP yang tidak punya suara bahasa Jerman — itu sebabnya
     tombol Dengarkan dulu tidak bunyi. Rekaman ini bunyi di mana saja. */
  var voicePlayer = $("voicePlayer");
  var speakingBtn = null;
  var playingSrc = null;

  function cardAudioSrc(deckMode, idx){
    var n = String(idx + 1);
    while(n.length < 3) n = "0" + n;
    return "assets/audio/" + deckMode + "-" + n + ".mp3";
  }
  function showAudioStatus(msg, kind){
    var ids = ["audioStatus","readingAudioStatus","simAudioStatus"];
    for(var i=0;i<ids.length;i++){
      var el = $(ids[i]);
      if(!el) continue;
      if(msg){ el.textContent = msg; el.className = "audio-status show " + (kind || "warn"); }
      else { el.textContent = ""; el.className = "audio-status"; }
    }
  }
  function restoreSpeakBtn(){
    if(speakingBtn){
      if(speakingBtn._origHTML !== undefined) speakingBtn.innerHTML = speakingBtn._origHTML;
      var pill0 = speakingBtn.querySelector(".dengar-pill");
      if(pill0) pill0.textContent = "\u25b6 Dengar";
      speakingBtn.classList.remove("playing");
    }
    speakingBtn = null;
  }
  function stopSpeaking(){
    if(voicePlayer) voicePlayer.pause();
    playingSrc = null;
    restoreSpeakBtn();
  }
  function playVoice(src, btn, onFail){
    /* Ketuk lagi tombol yang sama selagi bunyi = berhenti. */
    if(btn && speakingBtn === btn && playingSrc === src && voicePlayer && !voicePlayer.paused){
      stopSpeaking(); return true;
    }
    showAudioStatus("");
    restoreSpeakBtn();
    var failed = false;
    function fail(){
      if(failed) return;
      failed = true;
      if(playingSrc === src){ playingSrc = null; restoreSpeakBtn(); }
      showAudioStatus("Audionya gagal dimuat. Cek koneksi internetmu, lalu ketuk Dengar sekali lagi ya. Sementara itu panduan \u201cCara baca\u201d di balik kartu tetap bisa dipakai.", "err");
      if(onFail) onFail();
    }
    voicePlayer.onerror = fail;
    voicePlayer.onended = function(){
      if(playingSrc === src){ playingSrc = null; restoreSpeakBtn(); }
    };
    if(btn){
      speakingBtn = btn;
      /* Kotak huruf abjad labelnya jangan diganti, cukup ditandai lagi bunyi. */
      if(btn.getAttribute("data-keep-label")){
        btn.classList.add("playing");
        var pill = btn.querySelector(".dengar-pill");
        if(pill) pill.textContent = "\u266a Bunyi\u2026";
      }
      else {
        if(btn._origHTML === undefined) btn._origHTML = btn.innerHTML;
        btn.textContent = "\u25a0 Berhenti";
      }
    }
    playingSrc = src;
    if(voicePlayer.getAttribute("src") !== src) voicePlayer.src = src;
    else { try { voicePlayer.currentTime = 0; } catch(e){} }
    var p;
    try { p = voicePlayer.play(); } catch(e){ fail(); return false; }
    if(p && p.catch) p.catch(function(err){
      if(err && err.name === "AbortError") return;
      fail();
    });
    return true;
  }

  /* ===== Perekam VN (latihan bicara) ===== */
  function cleanSpeakText(text){
    var t = String(text || "");
    t = t.replace(/\([^)]*\)/g, " ");
    t = t.replace(/,\s*-[a-z\u00e4\u00f6\u00fc\u00df]*(?=[\s\u00b7\/]|$)/gi, " ");
    t = t.replace(/\u2026/g, ", ");
    t = t.replace(/[\u00b7\/\u2192]/g, ", ");
    t = t.replace(/\s*=\s*/g, ", ");
    t = t.replace(/\s+/g, " ").replace(/\s+([,.!?])/g, "$1").trim();
    return t;
  }
  var liveRecorders = [];
  function slugify(t){
    return cleanSpeakText(t).toLowerCase()
      .replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss")
      .replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48) || "latihan";
  }
  /* ===== Koreksi pengucapan langsung =====
     Memakai pengenal suara bawaan browser (Web Speech API) bahasa
     Jerman (de-DE): yang kamu ucapkan ditulis jadi teks, lalu
     dibandingkan kata per kata dengan kalimat kartunya. Nggak ada
     server dan nggak ada API key — di Chrome pengenalan suaranya
     diproses layanan suara browser itu sendiri. Browser yang belum
     mendukung (Firefox, sebagian browser dalam aplikasi) tetap bisa
     merekam VN seperti biasa, cuma tanpa koreksi otomatis. */
  var SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  /* Transkrip on-device: pengenal suara browser (Web Speech API) di
     Android sering kosong sama sekali — suaranya masuk ke VN tapi
     transkripnya nggak ada, apalagi buat penutur Indonesia yang baru
     belajar bahasa Jerman. Jadi VN yang sudah terekam ditranskrip
     ulang DI HP INI pakai Whisper tiny (Transformers.js): modelnya
     diunduh sekali (~40 MB) lalu tersimpan di cache browser, sesudah
     itu transkrip jalan tanpa server dan tanpa kirim suara ke mana
     pun. Hasilnya digabung sebagai kandidat transkrip tambahan,
     jadi yang dipakai buat koreksi/nilai adalah yang paling cocok. */
  var whisperPromise = null, whisperProgressCb = null;
  function loadWhisper(onProgress){
    if(onProgress) whisperProgressCb = onProgress;
    if(whisperPromise) return whisperPromise;
    whisperPromise = import("https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2").then(function(mod){
      mod.env.allowLocalModels = false;
      mod.env.useBrowserCache = true;
      return mod.pipeline("automatic-speech-recognition", "Xenova/whisper-tiny", {
        quantized: true,
        progress_callback: function(pr){ if(whisperProgressCb) whisperProgressCb(pr); }
      });
    }).catch(function(e){ whisperPromise = null; throw e; });
    return whisperPromise;
  }

  function germanNumber(n){
    var ones = ["null","eins","zwei","drei","vier","fuenf","sechs","sieben","acht","neun","zehn",
      "elf","zwoelf","dreizehn","vierzehn","fuenfzehn","sechzehn","siebzehn","achtzehn","neunzehn"];
    var tens = ["","","zwanzig","dreissig","vierzig","fuenfzig","sechzig","siebzig","achtzig","neunzig"];
    if(n < 20) return ones[n];
    if(n < 100){
      var t = Math.floor(n/10), o = n % 10;
      if(o === 0) return tens[t];
      return (o === 1 ? "ein" : ones[o]) + "und" + tens[t];
    }
    if(n < 1000){
      var h = Math.floor(n/100), r = n % 100;
      return (h === 1 ? "ein" : ones[h]) + "hundert" + (r ? germanNumber(r) : "");
    }
    if(n < 10000){
      var th = Math.floor(n/1000), rest = n % 1000;
      return (th === 1 ? "ein" : ones[th]) + "tausend" + (rest ? germanNumber(rest) : "");
    }
    return String(n);
  }
  /* Samakan ejaan sebelum dibandingkan: umlaut jadi ae/oe/ue,
     ß jadi ss, angka jadi kata (pengenal suara sering menulis
     "26" padahal kartunya "sechsundzwanzig"). */
  function normWords(text){
    var t = String(text || "").toLowerCase()
      .replace(/ß/g,"ss").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue")
      .replace(/(\d+)[.,](\d+)/g, "$1 $2")
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/-/g, " ");
    var out = [];
    t.split(/\s+/).forEach(function(w){
      if(!w) return;
      if(/^\d+$/.test(w)) out.push(germanNumber(parseInt(w, 10)));
      else out.push(w);
    });
    return out;
  }
  function displayWords(text){
    return String(text || "").replace(/[.,!?;:„"“”()]/g, " ").split(/\s+/).filter(Boolean);
  }
  function editDistance(a, b){
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    for(j = 0; j <= n; j++) prev[j] = j;
    for(i = 1; i <= m; i++){
      cur[0] = i;
      for(j = 1; j <= n; j++){
        cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      }
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }
  function wordSimilarity(a, b){
    if(a === b) return 1;
    var maxLen = Math.max(a.length, b.length);
    if(!maxLen) return 0;
    return 1 - editDistance(a, b) / maxLen;
  }
  /* Sejajarkan kata target dengan kata yang terdengar (LCS), supaya
     kata yang kelewat / kelebihan nggak menggeser penilaian kata
     sesudahnya. Hasilnya: status tiap kata target (ok/close/miss)
     + kata ekstra yang terdengar tapi nggak ada di kartu. */
  function gradePronunciation(targetText, heardText){
    var targetDisp = displayWords(targetText);
    var target = normWords(targetText);
    var heardDisp = displayWords(heardText);
    var heard = normWords(heardText);
    /* Tampilan dan normalisasi bisa beda jumlah kalau ada angka
       desimal; pakai kata normalisasi sebagai tampilan cadangan. */
    if(targetDisp.length !== target.length) targetDisp = target.slice();
    if(heardDisp.length !== heard.length) heardDisp = heard.slice();
    var T = target.length, H = heard.length, i, j;
    var dp = [];
    for(i = 0; i <= T; i++){ dp[i] = []; for(j = 0; j <= H; j++) dp[i][j] = 0; }
    for(i = T - 1; i >= 0; i--){
      for(j = H - 1; j >= 0; j--){
        dp[i][j] = target[i] === heard[j] ? dp[i+1][j+1] + 1 : Math.max(dp[i+1][j], dp[i][j+1]);
      }
    }
    var status = [], extra = [], heardUsed = [];
    for(i = 0; i < T; i++) status[i] = "miss";
    i = 0; j = 0;
    while(i < T && j < H){
      if(target[i] === heard[j]){ status[i] = "ok"; heardUsed[j] = true; i++; j++; }
      else if(dp[i+1][j] >= dp[i][j+1]){ i++; }
      else { j++; }
    }
    /* Kata target yang belum pas dicocokkan dengan sisa kata yang
       terdengar: kalau mirip, statusnya "close" (hampir, bunyinya
       kurang pas), bukan langsung salah total. */
    var heardLeft = [];
    for(j = 0; j < H; j++) if(!heardUsed[j]) heardLeft.push(j);
    for(i = 0; i < T; i++){
      if(status[i] === "ok") continue;
      var bestIdx = -1, bestSim = 0;
      heardLeft.forEach(function(hj, k){
        var sim = wordSimilarity(target[i], heard[hj]);
        if(sim > bestSim){ bestSim = sim; bestIdx = k; }
      });
      if(bestIdx > -1 && bestSim >= 0.55){
        status[i] = "close";
        heardUsed[heardLeft[bestIdx]] = true;
        heardLeft.splice(bestIdx, 1);
      }
    }
    for(j = 0; j < H; j++) if(!heardUsed[j]) extra.push(heardDisp[j]);
    var points = 0;
    status.forEach(function(s){ points += s === "ok" ? 1 : s === "close" ? 0.5 : 0; });
    var denom = Math.max(T, 1) + extra.length * 0.5;
    var score = T ? Math.round(points / denom * 100) : 0;
    return {
      score: Math.max(0, Math.min(100, score)),
      targetDisp: targetDisp, status: status,
      heardDisp: heardDisp, heardUsed: heardUsed, extra: extra,
      okCount: status.filter(function(s){ return s === "ok"; }).length,
      total: T
    };
  }
  /* Petunjuk bunyi buat kata yang belum pas — cuma yang relevan
     dengan kata itu, maksimal tiga. */
  function pronunciationTips(grade){
    var tips = [], seen = {}, tippedWords = {};
    function add(key, text, word){
      if(seen[key] || tippedWords[word] || tips.length >= 3) return;
      seen[key] = true; tippedWords[word] = true; tips.push(text);
    }
    grade.targetDisp.forEach(function(w, i){
      if(grade.status[i] === "ok") return;
      var low = w.toLowerCase();
      if(/ü/.test(low)) add("ue", "“" + w + "” — bunyi ü: bibir maju membulat seperti mau bilang “u”, tapi lidahnya posisi “i”.", low);
      else if(/ö/.test(low)) add("oe", "“" + w + "” — bunyi ö: bibir membulat seperti “o”, tapi lidahnya posisi “e”.", low);
      else if(/ä/.test(low)) add("ae", "“" + w + "” — ä dibaca seperti “e” yang terbuka lebar.", low);
      if(/sch/.test(low)) add("sch", "“" + w + "” — sch dibaca “sy”, seperti awal kata “syarat”.", low);
      else if(/ch/.test(low)) add("ch", "“" + w + "” — ch sesudah a/o/u dibaca dari tenggorokan (seperti “kh” kasar); sesudah e/i lebih lembut, mirip “sy” tipis.", low);
      if(/ei/.test(low)) add("ei", "“" + w + "” — ei dibaca “ai”, seperti kata “pandai”.", low);
      else if(/ie/.test(low)) add("ie", "“" + w + "” — ie dibaca “i” panjang, e-nya nggak dibaca.", low);
      if(/eu|äu/.test(low)) add("eu", "“" + w + "” — eu/äu dibaca “oi”.", low);
      if(/^sp/.test(low) || /^st/.test(low)) add("spst", "“" + w + "” — sp/st di awal kata dibaca “syp/syt”.", low);
      if(/^w/.test(low)) add("w", "“" + w + "” — w dalam bahasa Jerman dibaca “v”.", low);
      else if(/^v/.test(low)) add("v", "“" + w + "” — v dalam bahasa Jerman biasanya dibaca “f”.", low);
      if(/^z/.test(low)) add("z", "“" + w + "” — z dibaca “ts”, seperti akhir kata “katts” yang tegas.", low);
      if(/ig$/.test(low)) add("ig", "“" + w + "” — akhiran -ig dibaca “ikh” lembut, bukan “ig”.", low);
      if(/r$/.test(low) && low.length > 3) add("r", "“" + w + "” — r di akhir kata hampir hilang, bunyinya mirip “a” pendek.", low);
    });
    return tips;
  }
  function createRecorder(opts){
    opts = opts || {};
    var targetText = opts.targetText ? cleanSpeakText(opts.targetText) : "";
    var root = document.createElement("div");
    root.className = "vn-recorder";
    var row = document.createElement("div"); row.className = "vn-row";
    var recBtn = document.createElement("button");
    recBtn.type = "button"; recBtn.className = "rec-btn";
    var dot = document.createElement("span"); dot.className = "rec-dot";
    var recLabel = document.createElement("span"); recLabel.textContent = "Rekam VN";
    recBtn.appendChild(dot); recBtn.appendChild(recLabel);
    var timerEl = document.createElement("span"); timerEl.className = "vn-timer"; timerEl.hidden = true;
    var level = document.createElement("div"); level.className = "vn-level"; level.hidden = true;
    var levelBar = document.createElement("i"); level.appendChild(levelBar);
    row.appendChild(recBtn); row.appendChild(timerEl); row.appendChild(level);
    var msg = document.createElement("p"); msg.className = "vn-msg"; msg.setAttribute("aria-live","polite");
    var live = document.createElement("div"); live.className = "vn-live"; live.hidden = true;
    var liveLabel = document.createElement("span"); liveLabel.className = "vn-live-label";
    liveLabel.textContent = "Yang terdengar";
    var liveText = document.createElement("span"); liveText.className = "vn-live-text";
    live.appendChild(liveLabel); live.appendChild(liveText);
    var result = document.createElement("div"); result.className = "vn-result"; result.hidden = true;
    var player = document.createElement("audio"); player.controls = true; player.preload = "metadata";
    player.setAttribute("controlsList","nodownload");
    player.setAttribute("aria-label","Putar ulang VN kamu");
    var correction = document.createElement("div");
    correction.setAttribute("aria-live","polite");
    var actions = document.createElement("div"); actions.className = "vn-actions";
    result.appendChild(player); result.appendChild(correction); result.appendChild(actions);
    root.appendChild(row); root.appendChild(msg); root.appendChild(live); root.appendChild(result);

    var canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    var canRecognize = !!SpeechRec;
    var stream = null, recorder = null, chunks = [], blob = null, url = null, starting = false, cancelled = false;
    var startedAt = 0, tickId = null, rafId = null, audioCtx = null, destroyed = false;
    var pcmChunks = [], pcmRate = 0, pcmNode = null, pcmSource = null;
    /* Pengenal suara jalan barengan dengan perekam VN. */
    var recog = null, recogWanted = false, recogError = "", recogNetErrors = 0, finalSegments = [], interimText = "";
    var recordingDone = false, recogDone = true, finishShown = false;
    /* Fase tombol eksplisit (idle/starting/recording/stopping):
       ketukan Selesai tidak lagi bergantung pada class CSS, dan
       setiap fase punya jalan keluar kalau ada yang macet. */
    var phase = "idle", finishCalled = false, stopWatchdog = null, recogRestarts = 0;
    var whisperText = "", whisperState = "", whisperRun = 0, whisperStatusText = "";

    function setMsg(text, isErr){
      msg.textContent = text || "";
      msg.className = "vn-msg" + (isErr ? " err" : "");
    }
    var targetName = opts.targetName || "kalimat kartunya";
    var targetThis = opts.targetThis || "kalimat kartu ini";
    function idleMsg(){
      if(!canRecord && !canRecognize){
        setMsg("Perekam VN tidak tersedia di browser ini. Buka flashcard ini di Chrome untuk merekam dan dikoreksi langsung, atau kirim VN lewat chat seperti biasa.", true);
      } else if(targetText){
        setMsg("Ketuk Rekam VN, ucapkan " + targetThis + " keras-keras, lalu ketuk Selesai. Pengucapanmu langsung dikoreksi di sini — transkripnya dibuat di HP kamu sendiri.");
      } else if(canRecord || canRecognize){
        setMsg("Ketuk Rekam VN, ucapkan jawabanmu keras-keras, lalu ketuk Selesai. Yang terdengar ditulis di sini, transkripnya dibuat di HP kamu sendiri.");
      } else {
        setMsg("Ketuk Rekam VN, ucapkan bahasa Jermannya keras-keras, lalu ketuk Selesai. Maksimal 2 menit.");
      }
    }
    if(!canRecord && !canRecognize) recBtn.disabled = true;
    idleMsg();
    function fmt(s){ var m = Math.floor(s/60), r = s%60; return m + ":" + (r<10?"0":"") + r; }
    function stopTracks(){
      if(pcmNode){ try { pcmNode.disconnect(); } catch(e){} pcmNode.onaudioprocess = null; pcmNode = null; }
      if(pcmSource){ try { pcmSource.disconnect(); } catch(e){} pcmSource = null; }
      if(stream){ stream.getTracks().forEach(function(t){ t.stop(); }); stream = null; }
      if(tickId){ clearInterval(tickId); tickId = null; }
      if(rafId){ cancelAnimationFrame(rafId); rafId = null; }
      if(audioCtx){ try { audioCtx.close(); } catch(e){} audioCtx = null; }
      level.hidden = true; levelBar.style.width = "0";
    }
    function pickMime(){
      var types = ["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg;codecs=opus","audio/ogg"];
      for(var i=0;i<types.length;i++){
        if(window.MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(types[i])) return types[i];
      }
      return "";
    }
    function extFor(mime){
      if(mime.indexOf("mpeg") > -1 || mime.indexOf("mp3") > -1) return ".mp3";
      if(mime.indexOf("wav") > -1) return ".wav";
      if(mime.indexOf("mp4") > -1) return ".m4a";
      if(mime.indexOf("ogg") > -1) return ".ogg";
      return ".webm";
    }
    /* VN direkam sebagai PCM lalu dijadikan MP3 16 kHz mono 64 kbps
       (encoder LAME lewat js/lame.min.js, dimuat sebelum script ini).
       Alasannya: (1) di Chrome Android MediaRecorder yang jalan
       barengan bikin pengenal suara nggak dapat mikrofon sama sekali
       (transkrip kosong), sedangkan tangkapan PCM lewat WebAudio
       berbagi stream yang sama; (2) MP3 bisa diunduh, dibagikan, dan
       langsung dikirim ke WhatsApp — WAV ditolak WhatsApp ("Couldn't
       process audio"), dan .m4a/.webm hasil MediaRecorder di sebagian
       browser Android gagal diunduh dan ditolak share. WAV hanya
       cadangan kalau encoder MP3 gagal dimuat. */
    function pcmInt16(){
      if(!pcmChunks.length || !pcmRate) return null;
      var total = 0;
      pcmChunks.forEach(function(c){ total += c.length; });
      var pcm = new Float32Array(total), off = 0;
      pcmChunks.forEach(function(c){ pcm.set(c, off); off += c.length; });
      var targetRate = 16000;
      var ratio = pcmRate / targetRate;
      var outLen = Math.max(1, Math.floor(total / ratio));
      var samples = new Int16Array(outLen);
      for(var i=0;i<outLen;i++){
        var start = Math.floor(i*ratio), end = Math.min(total, Math.floor((i+1)*ratio));
        var sum = 0, n = 0;
        for(var j=start;j<end;j++){ sum += pcm[j]; n++; }
        var v = n ? sum/n : 0;
        v = Math.max(-1, Math.min(1, v));
        samples[i] = v < 0 ? v*0x8000 : v*0x7FFF;
      }
      return {samples:samples, rate:targetRate};
    }
    function encodeMp3(){
      var pcm = pcmInt16();
      if(!pcm || typeof lamejs === "undefined" || !lamejs.Mp3Encoder) return null;
      try {
        var encoder = new lamejs.Mp3Encoder(1, pcm.rate, 64);
        var parts = [];
        for(var i=0;i<pcm.samples.length;i+=1152){
          var data = encoder.encodeBuffer(pcm.samples.subarray(i, i+1152));
          if(data.length) parts.push(new Uint8Array(data));
        }
        var tail = encoder.flush();
        if(tail.length) parts.push(new Uint8Array(tail));
        if(!parts.length) return null;
        return new Blob(parts, {type:"audio/mpeg"});
      } catch(e){ return null; }
    }
    function encodeWav(){
      var pcm = pcmInt16();
      if(!pcm) return null;
      var outLen = pcm.samples.length, targetRate = pcm.rate;
      var buffer = new ArrayBuffer(44 + outLen * 2);
      var view = new DataView(buffer);
      function wstr(o, t){ for(var k=0;k<t.length;k++) view.setUint8(o+k, t.charCodeAt(k)); }
      wstr(0,"RIFF"); view.setUint32(4, 36 + outLen*2, true); wstr(8,"WAVE");
      wstr(12,"fmt "); view.setUint32(16,16,true); view.setUint16(20,1,true);
      view.setUint16(22,1,true); view.setUint32(24,targetRate,true);
      view.setUint32(28,targetRate*2,true); view.setUint16(32,2,true); view.setUint16(34,16,true);
      wstr(36,"data"); view.setUint32(40,outLen*2,true);
      for(var i=0;i<outLen;i++) view.setInt16(44 + i*2, pcm.samples[i], true);
      return new Blob([buffer], {type:"audio/wav"});
    }
    /* PCM yang sama, versi float 16 kHz buat Whisper: hening di
       awal/akhir dipotong dan volume dinormalkan, karena VN pendek
       yang pelan gampang dianggap hening oleh modelnya. */
    function pcmFloat16k(){
      if(!pcmChunks.length || !pcmRate) return null;
      var total = 0;
      pcmChunks.forEach(function(c){ total += c.length; });
      var pcm = new Float32Array(total), off = 0;
      pcmChunks.forEach(function(c){ pcm.set(c, off); off += c.length; });
      var ratio = pcmRate / 16000;
      var outLen = Math.max(1, Math.floor(total / ratio));
      var out = new Float32Array(outLen);
      for(var i=0;i<outLen;i++){
        var start = Math.floor(i*ratio), end = Math.min(total, Math.floor((i+1)*ratio));
        var sum = 0, n = 0;
        for(var j=start;j<end;j++){ sum += pcm[j]; n++; }
        out[i] = n ? sum/n : 0;
      }
      var peak = 0;
      for(var k=0;k<outLen;k++){ var a = Math.abs(out[k]); if(a > peak) peak = a; }
      if(peak < 0.008) return null;
      var thr = Math.max(0.01, peak * 0.08), first = 0, last = outLen - 1;
      while(first < outLen && Math.abs(out[first]) < thr) first++;
      while(last > first && Math.abs(out[last]) < thr) last--;
      first = Math.max(0, first - 2400);
      last = Math.min(outLen - 1, last + 2400);
      var sliced = out.slice(first, last + 1);
      var gain = Math.min(20, 0.9 / peak);
      if(gain > 1) for(var m=0;m<sliced.length;m++) sliced[m] *= gain;
      return sliced;
    }
    function setWhisperStatus(text){
      whisperStatusText = text;
      var el = correction.querySelector(".vn-whisper-status");
      if(el) el.textContent = text;
    }
    function startWhisper(){
      var audio = pcmFloat16k();
      if(!audio || audio.length < 6400) return;
      whisperState = "loading";
      var run = ++whisperRun;
      setWhisperStatus("Mentranskrip suaramu di HP ini…");
      loadWhisper(function(pr){
        if(pr && pr.status === "progress" && pr.progress != null && pr.file && /\.onnx$/.test(pr.file)){
          setWhisperStatus("Mengunduh model transkrip sekali saja (" + Math.round(pr.progress) + "%)… sesudah ini tersimpan di HP kamu dan transkripnya jalan di HP, tanpa server.");
        }
      }).then(function(transcriber){
        setWhisperStatus("Mentranskrip suaramu di HP ini…");
        return transcriber(audio, {language:"german", task:"transcribe", chunk_length_s:30, stride_length_s:5});
      }).then(function(out){
        if(destroyed || run !== whisperRun) return;
        whisperText = ((out && out.text) || "").trim();
        whisperState = "done";
        if(finishShown){
          showCorrection();
          if(opts.onTranscript){
            try { opts.onTranscript(heardCandidates(), startedAt ? (Date.now()-startedAt)/1000 : 0); } catch(e){}
          }
          if(bestHeard()){
            setMsg(targetText
              ? "Selesai — koreksinya di bawah ini. Putar VN-mu buat dengar sendiri, atau rekam ulang kalau mau skor lebih bagus."
              : "Selesai. Jawabanmu sudah dinilai otomatis dari yang terdengar di bawah.");
          }
        }
      }).catch(function(e){
        if(destroyed || run !== whisperRun) return;
        whisperState = "error";
        if(finishShown) showCorrection();
      });
    }
    function vnFilename(){
      return (opts.filename || "vn-latihan") + extFor(blob ? (blob.type || "") : "");
    }
    function downloadVn(prefix){
      if(!blob) return false;
      try {
        var a = document.createElement("a");
        var dlUrl = URL.createObjectURL(blob);
        a.href = dlUrl; a.download = vnFilename();
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(function(){ a.remove(); URL.revokeObjectURL(dlUrl); }, 4000);
        setMsg((prefix ? prefix + " " : "") + "VN diunduh sebagai " + vnFilename() + " (MP3, bisa langsung dikirim ke WhatsApp). Cek folder Download di HP kamu ya, lalu kirim file itu dari sana.");
        return true;
      } catch(e){
        setMsg("Unduh VN gagal di browser ini. Coba tombol Bagikan VN, atau buka halaman ini di Chrome.", true);
        return false;
      }
    }
    function heardCandidates(){
      /* Tiap potongan ucapan bisa punya beberapa tebakan dari
         pengenal suara; pilih gabungan yang paling cocok dengan
         target, biar tebakan pertama yang meleset nggak langsung
         menghukum pengucapan yang sebenarnya sudah benar. */
      if(!finalSegments.length){
        var base = interimText ? [interimText] : [];
        if(whisperText && base.indexOf(whisperText) < 0) base.push(whisperText);
        return base;
      }
      var combos = [""];
      finalSegments.forEach(function(alts){
        var next = [];
        combos.forEach(function(prefix){
          alts.forEach(function(alt){
            if(next.length < 81) next.push((prefix + " " + alt).trim());
          });
        });
        combos = next;
      });
      if(whisperText && combos.indexOf(whisperText) < 0) combos.push(whisperText);
      return combos;
    }
    function bestHeard(){
      var cands = heardCandidates();
      if(!cands.length) return "";
      if(!targetText) return cands[0];
      var best = cands[0], bestScore = -1;
      cands.forEach(function(c){
        var s = gradePronunciation(targetText, c).score;
        if(s > bestScore){ bestScore = s; best = c; }
      });
      return best;
    }
    function updateLive(){
      var text = (finalSegments.map(function(a){ return a[0]; }).join(" ") + " " + interimText).trim();
      liveText.textContent = text;
    }
    function showCorrection(){
      correction.innerHTML = "";
      var heard = bestHeard();
      if(!heard && whisperState === "loading"){
        var pend = document.createElement("div");
        pend.className = "vn-correction mid";
        var pb = document.createElement("b");
        pb.textContent = "Sebentar ya, Schatz ♥";
        var pp = document.createElement("p");
        pp.className = "vn-whisper-status";
        pp.style.margin = "4px 0 0";
        pp.textContent = whisperStatusText || "Mentranskrip suaramu di HP ini…";
        pend.appendChild(pb); pend.appendChild(pp);
        correction.appendChild(pend);
        return;
      }
      if(!canRecognize && whisperState !== "done" && whisperState !== "error") return;
      if(!heard){
        var none = document.createElement("div");
        none.className = "vn-correction low";
        var nb = document.createElement("b");
        nb.textContent = "Suaramu belum tertangkap jelas";
        var np = document.createElement("p");
        np.style.margin = "4px 0 0";
        np.textContent = recogError === "not-allowed" || recogError === "service-not-allowed"
          ? "Izin pengenal suaranya ditolak browser, jadi koreksi otomatisnya belum jalan. VN-mu tetap jadi — putar ulang dan bandingkan dengan contohnya, atau izinkan mikrofon lalu coba lagi di Chrome."
          : whisperState === "error"
          ? "Transkrip di HP-nya belum bisa jalan — modelnya perlu diunduh sekali dan tadi gagal (cek koneksi internetmu). VN-mu tetap jadi — putar ulang dan bandingkan dengan contohnya, lalu rekam ulang."
          : "Transkripnya nggak menangkap kata apa pun. Coba lagi ya: dekatkan HP, ucapkan lebih keras dan pelan, di tempat yang lebih sepi. VN-mu tetap bisa diputar ulang buat dibandingkan dengan contohnya.";
        none.appendChild(nb); none.appendChild(np);
        correction.appendChild(none);
        return;
      }
      if(!targetText){
        /* Sprechen bebas: nggak ada kalimat target, jadi yang
           ditampilkan transkripnya buat dicek sendiri. */
        var box = document.createElement("div");
        box.className = "vn-correction mid";
        var lab = document.createElement("p"); lab.className = "vn-corr-label"; lab.style.marginTop = "0";
        lab.textContent = "Yang terdengar dari suaramu";
        var hp = document.createElement("p"); hp.className = "vn-heard"; hp.textContent = "“" + heard + "”";
        var note = document.createElement("p"); note.className = "vn-corr-note";
        note.textContent = "Kalau kata-katanya tertangkap seperti yang kamu maksud, pengucapanmu sudah cukup jelas. Kata yang berubah jadi kata lain biasanya bunyinya yang perlu diulang.";
        box.appendChild(lab); box.appendChild(hp); box.appendChild(note);
        correction.appendChild(box);
        return;
      }
      var grade = gradePronunciation(targetText, heard);
      var panel = document.createElement("div");
      panel.className = "vn-correction " + (grade.score >= 85 ? "good" : grade.score >= 55 ? "mid" : "low");
      var head = document.createElement("div"); head.className = "vn-corr-head";
      var scoreEl = document.createElement("div"); scoreEl.className = "vn-score";
      var scoreNum = document.createElement("b"); scoreNum.textContent = grade.score + "%";
      var scoreLab = document.createElement("small"); scoreLab.textContent = "tepat";
      scoreEl.appendChild(scoreNum); scoreEl.appendChild(scoreLab);
      var verdict = document.createElement("div"); verdict.className = "vn-verdict";
      var vb = document.createElement("b");
      var vs = document.createElement("span");
      if(grade.score >= 95){
        vb.textContent = "Sempurna, Schatz ♥";
        vs.textContent = "Semua kata tertangkap persis seperti " + targetName + ". Pengucapanmu sudah benar.";
      } else if(grade.score >= 85){
        vb.textContent = "Sudah benar, sayang ♥";
        vs.textContent = grade.okCount + " dari " + grade.total + " kata tertangkap persis. Tinggal poles sedikit lagi di kata yang ditandai.";
      } else if(grade.score >= 55){
        vb.textContent = "Sudah dekat, Schatz";
        vs.textContent = grade.okCount + " dari " + grade.total + " kata sudah tepat. Ulangi kata yang kuning dan merah di bawah, pelan-pelan saja.";
      } else {
        vb.textContent = "Belum pas, nggak apa-apa ♥";
        vs.textContent = "Baru " + grade.okCount + " dari " + grade.total + " kata yang tertangkap tepat. Dengarkan contohnya sekali lagi, tirukan per kata, lalu rekam ulang.";
      }
      verdict.appendChild(vb); verdict.appendChild(vs);
      head.appendChild(scoreEl); head.appendChild(verdict);
      panel.appendChild(head);

      var lab1 = document.createElement("p"); lab1.className = "vn-corr-label";
      lab1.textContent = opts.targetLabel || "Kalimat kartunya";
      var words = document.createElement("div"); words.className = "vn-words";
      grade.targetDisp.forEach(function(w, i){
        var chip = document.createElement("span");
        chip.className = "vn-word " + grade.status[i];
        chip.textContent = w;
        words.appendChild(chip);
      });
      var legend = document.createElement("div"); legend.className = "vn-legend";
      [["lg-ok","sudah tepat"],["lg-close","hampir, bunyinya kurang pas"],["lg-miss","belum tertangkap"]].forEach(function(pair){
        var item = document.createElement("span");
        var dotEl = document.createElement("i"); dotEl.className = pair[0];
        item.appendChild(dotEl); item.appendChild(document.createTextNode(pair[1]));
        legend.appendChild(item);
      });
      panel.appendChild(lab1); panel.appendChild(words); panel.appendChild(legend);

      var lab2 = document.createElement("p"); lab2.className = "vn-corr-label";
      lab2.textContent = "Yang terdengar";
      var heardP = document.createElement("p"); heardP.className = "vn-heard";
      grade.heardDisp.forEach(function(w, i){
        if(i) heardP.appendChild(document.createTextNode(" "));
        if(grade.heardUsed[i]) heardP.appendChild(document.createTextNode(w));
        else {
          var extraEl = document.createElement("span");
          extraEl.className = "vn-extra"; extraEl.textContent = w;
          heardP.appendChild(extraEl);
        }
      });
      panel.appendChild(lab2); panel.appendChild(heardP);
      if(grade.extra.length){
        var extraNote = document.createElement("p"); extraNote.className = "vn-corr-note";
        extraNote.textContent = "Kata merah di atas terdengar, tapi nggak ada di " + targetName + ".";
        panel.appendChild(extraNote);
      }

      var tips = pronunciationTips(grade);
      if(tips.length){
        var lab3 = document.createElement("p"); lab3.className = "vn-corr-label";
        lab3.textContent = "Yang perlu diulang";
        var ul = document.createElement("ul"); ul.className = "vn-tips";
        tips.forEach(function(t){
          var li = document.createElement("li"); li.textContent = t; ul.appendChild(li);
        });
        panel.appendChild(lab3); panel.appendChild(ul);
      }
      if(opts.baca && grade.score < 95){
        var bacaP = document.createElement("p"); bacaP.className = "vn-baca-line";
        bacaP.appendChild(document.createTextNode("Cara bacanya: "));
        var bacaB = document.createElement("b"); bacaB.textContent = opts.baca;
        bacaP.appendChild(bacaB);
        panel.appendChild(bacaP);
      }
      var note2 = document.createElement("p"); note2.className = "vn-corr-note";
      note2.textContent = "Dinilai dari transkrip suaramu yang dibuat di HP ini, jadi kadang mesinnya yang meleset dengar — apalagi aksen kita orang Indonesia. Kalau ragu, putar VN-mu dan contohnya bergantian.";
      panel.appendChild(note2);
      correction.appendChild(panel);
    }
    function buildActions(){
      actions.innerHTML = "";
      if(opts.exampleSrc){
        var ex = document.createElement("button");
        ex.type = "button"; ex.className = "chip-btn"; ex.textContent = opts.exampleLabel || "▶ Dengarkan contohnya";
        ex.addEventListener("click", function(){ player.pause(); playVoice(opts.exampleSrc, ex); });
        actions.appendChild(ex);
      }
      var again = document.createElement("button");
      again.type = "button"; again.className = "chip-btn"; again.textContent = "Rekam ulang";
      again.addEventListener("click", function(){
        player.pause(); result.hidden = true; live.hidden = true;
        setMsg("Siap. Ketuk Rekam VN untuk coba lagi.");
        recBtn.focus();
      });
      actions.appendChild(again);
      if(blob && url){
        var dl = document.createElement("button");
        dl.type = "button"; dl.className = "chip-btn"; dl.textContent = "Unduh VN";
        dl.addEventListener("click", downloadVn);
        actions.appendChild(dl);
        /* Tombol Bagikan selalu tampil dan selalu memberi kabar:
           berhasil, dibatalkan, atau gagal lalu diunduh sebagai
           cadangan. Payload-nya files saja (tanpa title/text) —
           campuran title+files ditolak sebagian browser Android.
           File MP3 dibuat sekali di sini, bukan pas klik, supaya
           ketukan pengguna langsung membuka menu bagikan. */
        var shareFile = null;
        try {
          var cleanType = (blob.type || "audio/mpeg").split(";")[0].trim().toLowerCase();
          if(cleanType === "audio/mp3") cleanType = "audio/mpeg";
          if(cleanType === "audio/x-wav" || cleanType === "audio/wave") cleanType = "audio/wav";
          shareFile = new File([blob], vnFilename(), {type: cleanType, lastModified: Date.now()});
        } catch(e){ shareFile = null; }
        var sh = document.createElement("button");
        sh.type = "button"; sh.className = "chip-btn"; sh.textContent = "Bagikan VN";
        sh.addEventListener("click", function(){
          function fallback(reason){
            downloadVn("Bagikan langsung belum bisa di browser ini" + (reason ? " (" + reason + ")" : "") + ", jadi VN-nya kuunduh saja.");
          }
          if(!shareFile){ fallback("file VN belum siap"); return; }
          if(!navigator.share){ fallback("menu bagikan tidak tersedia"); return; }
          var payload = {files:[shareFile]};
          var can = true;
          try { can = !navigator.canShare || navigator.canShare(payload); } catch(e){ can = false; }
          if(!can){ fallback("browser menolak file " + shareFile.name); return; }
          setMsg("Membuka menu bagikan… pilih WhatsApp atau aplikasi tujuanmu ya.");
          var promise;
          try { promise = navigator.share(payload); }
          catch(err){ fallback(err && err.name ? err.name : "ditolak browser"); return; }
          if(promise && promise.then){
            promise.then(function(){
              setMsg("VN sudah dibagikan. Kalau aplikasinya belum terkirim, cek draf di aplikasi tujuanmu ya.");
            }).catch(function(err){
              if(err && err.name === "AbortError"){
                setMsg("Bagikan dibatalkan, VN-nya tetap aman di sini. Ketuk Bagikan VN lagi kalau mau coba, atau Unduh VN.");
                return;
              }
              fallback(err && err.name ? err.name : "ditolak browser");
            });
          }
        });
        actions.appendChild(sh);
      }
    }
    function maybeFinish(){
      if(finishShown || destroyed) return;
      if(!recordingDone || !recogDone) return;
      finishShown = true;
      live.hidden = true;
      if(blob && url){
        player.src = url;
        player.hidden = false;
      } else {
        player.hidden = true;
      }
      result.hidden = false;
      showCorrection();
      if(opts.onTranscript){
        try { opts.onTranscript(heardCandidates(), startedAt ? (Date.now()-startedAt)/1000 : 0); } catch(e){}
      }
      buildActions();
      if(bestHeard()){
        setMsg(targetText
          ? "Selesai — koreksinya di bawah ini. Putar VN-mu buat dengar sendiri, atau rekam ulang kalau mau skor lebih bagus."
          : "Selesai. Jawabanmu sudah dinilai otomatis dari yang terdengar di bawah.");
      } else if(blob){
        setMsg("VN kamu jadi. Putar ulang dan bandingkan dengan contohnya.");
      } else {
        idleMsg();
      }
    }
    function finishRecording(){
      if(finishCalled) return;
      finishCalled = true;
      if(stopWatchdog){ clearTimeout(stopWatchdog); stopWatchdog = null; }
      /* UI dibalikin DULU sebelum encode/transkrip apa pun, supaya
         tombol nggak pernah kelihatan macet di "Selesai". */
      phase = "idle";
      recBtn.classList.remove("recording");
      recBtn.disabled = false;
      recLabel.textContent = "Rekam VN";
      timerEl.hidden = true;
      try { stopTracks(); } catch(e){}
      recorder = null;
      recordingDone = true;
      if(destroyed) return;
      var encoded = null;
      try { encoded = encodeMp3() || encodeWav(); } catch(e){ encoded = null; }
      if(encoded){
        blob = encoded;
        if(url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(blob);
      } else if(chunks.length){
        blob = new Blob(chunks, {type: (chunks[0].type || "audio/webm").split(";")[0]});
        if(url) URL.revokeObjectURL(url);
        url = URL.createObjectURL(blob);
      } else if(canRecord && !canRecognize){
        setMsg("Rekamannya kosong. Coba lagi ya.", true);
        finishShown = true;
        return;
      }
      try { startWhisper(); } catch(e){}
      maybeFinish();
    }
    function startRecognition(){
      recogDone = true;
      if(!canRecognize) return;
      try {
        recog = new SpeechRec();
      } catch(e){ recog = null; return; }
      recog.lang = "de-DE";
      /* Chrome Android: mode continuous nggak andal (sesi mati tanpa
         hasil). Pakai sesi pendek yang dinyalakan lagi tiap selesai. */
      recog.continuous = !/Android/i.test(navigator.userAgent || "");
      recog.interimResults = true;
      recog.maxAlternatives = 3;
      recogWanted = true;
      recogDone = false;
      recog.onresult = function(ev){
        interimText = "";
        for(var i = ev.resultIndex; i < ev.results.length; i++){
          var res = ev.results[i];
          if(res.isFinal){
            var alts = [];
            for(var k = 0; k < res.length; k++) alts.push(res[k].transcript.trim());
            if(alts.length && alts[0]) finalSegments.push(alts);
          } else {
            interimText += res[0].transcript;
          }
        }
        updateLive();
      };
      recog.onerror = function(ev){
        recogError = (ev && ev.error) || "error";
        /* "no-speech" / "aborted" bukan akhir dunia: VN tetap jalan,
           koreksinya yang dilaporkan belum tertangkap. */
        if(recogError === "not-allowed" || recogError === "service-not-allowed" || recogError === "audio-capture"){
          recogWanted = false;
        }
        if(recogError === "network"){
          recogNetErrors++;
          if(recogNetErrors >= 3) recogWanted = false;
        }
      };
      recog.onend = function(){
        /* Kata interim yang belum sempat final jangan dibuang:
           di Android hasil sering cuma interim lalu sesi berakhir. */
        if(interimText.trim()){
          finalSegments.push([interimText.trim()]);
          interimText = "";
          updateLive();
        }
        if(recogWanted && !destroyed && recogRestarts < 60){
          recogRestarts++;
          setTimeout(function(){
            if(!recogWanted || destroyed){ recogDone = true; maybeFinish(); return; }
            try { startRecogSession(); }
            catch(e){ recogDone = true; maybeFinish(); }
          }, 250);
          return;
        }
        recogDone = true;
        maybeFinish();
      };
      function startRecogSession(){
        /* Beri track mikrofon yang sama dengan perekam VN supaya
           pengenal suara nggak berebut mikrofon (penyebab transkrip
           kosong di Android). Browser yang nggak mendukung argumen
           ini mengabaikannya dan memakai mikrofon bawaan. */
        var track = stream && stream.getAudioTracks ? stream.getAudioTracks()[0] : null;
        if(track){
          try { recog.start(track); return; } catch(e){}
        }
        recog.start();
      }
      recog._startSession = startRecogSession;
      try { startRecogSession(); }
      catch(e){ recogDone = true; recog = null; }
    }
    function stopRecognition(){
      recogWanted = false;
      if(!recog){ recogDone = true; maybeFinish(); return; }
      try { recog.stop(); }
      catch(e){ recogDone = true; maybeFinish(); return; }
      /* Kalau onend nggak datang-datang, jangan gantung koreksinya. */
      setTimeout(function(){
        if(interimText.trim()){ finalSegments.push([interimText.trim()]); interimText = ""; }
        if(!recogDone){ recogDone = true; maybeFinish(); }
      }, 2500);
    }
    function startLevelMeter(){
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if(!AC) return;
        audioCtx = new AC();
        if(audioCtx.resume) audioCtx.resume();
        var src = audioCtx.createMediaStreamSource(stream);
        pcmSource = src; pcmRate = audioCtx.sampleRate;
        try {
          pcmNode = audioCtx.createScriptProcessor(4096, 1, 1);
          pcmNode.onaudioprocess = function(ev){
            pcmChunks.push(new Float32Array(ev.inputBuffer.getChannelData(0)));
          };
          var mute = audioCtx.createGain(); mute.gain.value = 0;
          src.connect(pcmNode); pcmNode.connect(mute); mute.connect(audioCtx.destination);
        } catch(e){ pcmNode = null; }
        var analyser = audioCtx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        var data = new Uint8Array(analyser.frequencyBinCount);
        level.hidden = false;
        (function draw(){
          if(!stream) return;
          analyser.getByteTimeDomainData(data);
          var peak = 0;
          for(var i=0;i<data.length;i++){ var v = Math.abs(data[i]-128)/128; if(v>peak) peak = v; }
          levelBar.style.width = Math.min(100, Math.round(peak*160)) + "%";
          rafId = requestAnimationFrame(draw);
        })();
      } catch(e){ level.hidden = true; }
    }
    function beginUi(){
      phase = "recording";
      result.hidden = true;
      correction.innerHTML = "";
      recBtn.classList.add("recording");
      recLabel.textContent = "Selesai";
      timerEl.hidden = false; timerEl.textContent = "0:00";
      startedAt = Date.now();
      if(canRecognize){
        live.hidden = false;
        liveText.textContent = "";
      }
      setMsg(targetText
        ? "Merekam… ucapkan " + targetThis + " sekarang. Ketuk Selesai kalau sudah, nanti langsung dikoreksi."
        : "Merekam… ucapkan sekarang. Ketuk Selesai kalau sudah.");
      tickId = setInterval(function(){
        var sec = Math.floor((Date.now()-startedAt)/1000);
        timerEl.textContent = fmt(sec);
        if(sec >= (opts.maxSeconds || 120)) stop();
      }, 250);
    }
    function start(){
      if(phase === "starting"){
        /* Ketukan kedua selagi nunggu izin mikrofon = batalkan,
           jangan sampai tombolnya terasa mati. */
        cancelled = true; starting = false; phase = "idle";
        recLabel.textContent = "Rekam VN";
        idleMsg();
        return;
      }
      if(phase !== "idle") return;
      phase = "starting";
      starting = true;
      cancelled = false;
      finishCalled = false;
      recogRestarts = 0;
      stopSpeaking();
      player.pause();
      finalSegments = []; interimText = ""; recogError = ""; recogNetErrors = 0;
      whisperText = ""; whisperState = ""; whisperRun++; whisperStatusText = "";
      /* Model transkrip SENGAJA tidak dimuat selagi merekam:
         compile WASM-nya di HP bisa membekukan halaman sesaat dan
         ketukan Selesai jadi nggak terasa. Model dimuat sesudah
         Selesai ditekan (startWhisper), progresnya ditampilkan. */
      recordingDone = false; finishShown = false; blob = null; pcmChunks = []; pcmRate = 0;
      if(url){ URL.revokeObjectURL(url); url = null; }
      if(!canRecord){
        /* Browser tanpa perekam tapi punya pengenal suara: tetap
           bisa dikoreksi, cuma VN-nya nggak bisa diputar ulang. */
        starting = false;
        recordingDone = true;
        finishCalled = false;
        beginUi();
        startRecognition();
        return;
      }
      recLabel.textContent = "Minta izin… (ketuk lagi buat batal)";
      setMsg("Minta izin mikrofon…");
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){
        starting = false;
        if(destroyed || cancelled){ s.getTracks().forEach(function(t){ t.stop(); }); if(!destroyed){ phase = "idle"; recLabel.textContent = "Rekam VN"; } return; }
        stream = s; chunks = [];
        beginUi();
        startLevelMeter();
        if(!pcmNode && window.MediaRecorder){
          /* Cadangan kalau WebAudio nggak jalan: MediaRecorder lama.
             Di Android ini bisa bikin transkrip kosong, jadi hanya
             dipakai bila tangkapan PCM gagal total. */
          var mime = pickMime();
          try { recorder = mime ? new MediaRecorder(s, {mimeType:mime}) : new MediaRecorder(s); }
          catch(e){ recorder = new MediaRecorder(s); }
          recorder.ondataavailable = function(ev){ if(ev.data && ev.data.size) chunks.push(ev.data); };
          recorder.onstop = finishRecording;
          recorder.onerror = function(){
            setMsg("Rekaman berhenti karena error. Coba lagi ya.", true);
            stopRecognition();
            finishRecording();
          };
          recorder.start(250);
        }
        startRecognition();
      }).catch(function(err){
        starting = false;
        phase = "idle";
        recLabel.textContent = "Rekam VN";
        var name = err && err.name;
        if(name === "NotAllowedError" || name === "SecurityError"){
          setMsg("Izin mikrofon ditolak, jadi VN belum bisa direkam dan pengucapan belum bisa dikoreksi. Izinkan mikrofon untuk halaman ini di pengaturan browser, lalu coba lagi. Kalau dibuka di dalam WhatsApp dan tetap ditolak, buka flashcard ini di Chrome.", true);
        } else if(name === "NotFoundError"){
          setMsg("Mikrofon tidak ditemukan di perangkat ini.", true);
        } else {
          setMsg("Mikrofon tidak bisa dibuka (" + (name || "error") + "). Coba lagi, atau buka flashcard ini di Chrome.", true);
        }
      });
    }
    function stop(){
      if(phase === "stopping"){
        /* Ketukan Selesai kedua = paksa selesai sekarang juga. */
        finishRecording();
        return;
      }
      if(phase !== "recording") return;
      phase = "stopping";
      /* Umpan balik seketika: ketukanmu terdaftar. */
      recLabel.textContent = "Sebentar…";
      try { stopRecognition(); } catch(e){ recogDone = true; }
      if(recorder && recorder.state !== "inactive"){
        try { recorder.stop(); } catch(e){ finishRecording(); return; }
        /* Kalau onstop nggak datang-datang (bug MediaRecorder di
           sebagian Android), paksa selesai — tombol Selesai nggak
           boleh macet. */
        stopWatchdog = setTimeout(finishRecording, 800);
      } else {
        /* Jalur PCM maupun keadaan aneh apa pun: selalu selesai,
           tidak ada cabang yang diam saja. */
        finishRecording();
      }
    }
    recBtn.addEventListener("click", function(){
      if(phase === "recording" || phase === "stopping") stop();
      else start();
    });
    root._stopRecording = function(){
      cancelled = true;
      recogWanted = false;
      if(recog){ try { recog.abort(); } catch(e){} }
      stop();
    };
    root._destroy = function(){
      destroyed = true;
      if(stopWatchdog){ clearTimeout(stopWatchdog); stopWatchdog = null; }
      recogWanted = false;
      if(recog){ try { recog.abort(); } catch(e){} recog = null; }
      if(recorder && recorder.state !== "inactive"){ try { recorder.stop(); } catch(e){} }
      stopTracks();
      player.pause();
      if(url){ URL.revokeObjectURL(url); url = null; }
      var i = liveRecorders.indexOf(root);
      if(i > -1) liveRecorders.splice(i,1);
    };
    liveRecorders.push(root);
    return root;
  }
  function stopAllRecordings(){
    liveRecorders.slice().forEach(function(r){ if(r._stopRecording) r._stopRecording(); });
  }
  function destroyRecordersIn(el){
    if(!el) return;
    Array.prototype.forEach.call(el.querySelectorAll(".vn-recorder"), function(r){
      if(r._destroy) r._destroy();
    });
  }
  function visibleIndices(){
    return order[mode].filter(function(idx){
      var c = DECKS[mode][idx];
      if(babFilter && c.bab !== babFilter) return false;
      if(filter==="hafal") return !!hafal[mode][idx];
      if(filter==="belum") return !hafal[mode][idx];
      return true;
    });
  }
  function hafalCount(){
    var n = 0;
    Object.keys(hafal).forEach(function(k){ n += Object.keys(hafal[k]).length; });
    return n;
  }

  /* bab select */
  (function buildBab(){
    var sel = $("babSelect");
    var all = document.createElement("option");
    all.value = "0"; all.textContent = "Semua bab (A1 lengkap)";
    sel.appendChild(all);
    Object.keys(BAB).forEach(function(k){
      var o = document.createElement("option");
      o.value = k; o.textContent = BAB[k];
      sel.appendChild(o);
    });
    sel.addEventListener("change", function(){
      babFilter = parseInt(sel.value, 10) || 0;
      pos[mode] = 0; renderDeck();
    });
  })();

  /* ================= DECK ================= */
  var cardEl = $("card"), flipped = false;
  var deckRecKey = null;
  function clearDeckRecorder(){
    destroyRecordersIn($("deckRecorder"));
    $("deckRecorder").innerHTML = "";
    deckRecKey = null;
  }
  function ensureDeckRecorder(c, idx){
    var key = mode + ":" + idx;
    if(deckRecKey === key) return; /* kartu sama: jangan buang VN yang sudah direkam */
    stopSpeaking();
    clearDeckRecorder();
    deckRecKey = key;
    $("deckRecorder").appendChild(createRecorder({
      exampleSrc: cardAudioSrc(mode, idx),
      filename: "vn-" + slugify(c.de),
      targetText: c.de,
      baca: c.baca
    }));
  }
  /* Artikel diwarnai biar nempel: der cream, die pink, das biru muda.
     Hanya artikel di posisi kamus (awal kartu/kalimat, sesudah "/" atau "·")
     yang diwarnai. Bentuk Dativ seperti "an der Universität" dan
     "in der Nähe" TIDAK diwarnai biru, karena kata bendanya die —
     mewarnainya der bikin hafalan artikelnya salah. */
  function highlightArticles(el, text){
    el.innerHTML = "";
    var parts = String(text).split(/\b(der|die|das|Der|Die|Das)\b/);
    var before = "";
    parts.forEach(function(part){
      var low = part.toLowerCase();
      var isArtikel = (low === "der" || low === "die" || low === "das");
      var dictPos = before === "" || /(^|[.!?]\s|\/\s|·\s)$/.test(before);
      if(isArtikel && dictPos){
        var s = document.createElement("span");
        s.className = "art-" + low;
        s.textContent = part;
        el.appendChild(s);
      }else if(part){
        el.appendChild(document.createTextNode(part));
      }
      before += part;
    });
  }
  /* Panduan dibuka per tab: Kalimat, Kosakata, dan Grammatik berbagi satu
     panel kartu, tapi status terbukanya masing-masing sendiri. Membuka
     panduan di Kosakata tidak membuatnya ikut terbuka di Grammatik (dan
     sebaliknya); balik ke tab semula, panduan di tab itu tetap seperti
     terakhir ditinggalkan. */
  function closedGuides(){ return { abjad:false, baca:false, verb:false, artikel:false }; }
  var guideOpenByMode = { kalimat:closedGuides(), kosakata:closedGuides(), grammatik:closedGuides() };
  function guidesFor(m){
    if(!guideOpenByMode[m]) guideOpenByMode[m] = closedGuides();
    return guideOpenByMode[m];
  }
  function syncGuides(){
    var guideOpen = guidesFor(mode);
    $("abjadGuide").hidden = !guideOpen.abjad;
    $("bacaGuide").hidden = !guideOpen.baca;
    $("verbGuide").hidden = !guideOpen.verb;
    $("artikelGuide").hidden = !guideOpen.artikel;
    $("btnAbjadGuide").setAttribute("aria-expanded", guideOpen.abjad ? "true" : "false");
    $("btnBacaGuide").setAttribute("aria-expanded", guideOpen.baca ? "true" : "false");
    $("btnVerbGuide").setAttribute("aria-expanded", guideOpen.verb ? "true" : "false");
    $("btnArtikelGuide").setAttribute("aria-expanded", guideOpen.artikel ? "true" : "false");
  }

  /* ===== Latihan gaya Goethe A1 di bawah kartu Grammatik baru =====
     Teks pendek orisinal (dialog/pesan/formulir/pengumuman/iklan/
     papan tanda) + satu isian 3 pilihan, dinilai langsung pas
     diklik. Benar = pink tulisan navy label ✓ Benar + pujian
     romantis; salah = navy tulisan cream label ✕ Salah +
     penjelasan. Tombol pilihannya diam total (lihat CSS
     .latihan-opt). Kotaknya dibangun ulang tiap renderDeck, jadi
     jawaban otomatis ke-reset pas ganti kartu/mode/bab/saringan. */
  var LATIHAN_PRAISE = [
    "Richtig, mein Schatz! ♥",
    "Betul, Liebling! 💙",
    "Ja, genau, sweetheart! ♥",
    "Wunderbar, Schatz! 💙",
    "Sehr gut, mein Herz! ♥"
  ];
  function renderLatihan(c){
    var box = $("latihanBox");
    if(!box) return;
    box.innerHTML = "";
    if(!c || !c.latihan){ box.hidden = true; return; }
    var L = c.latihan;
    box.hidden = false;
    var h = document.createElement("h2");
    h.textContent = "Latihan gaya Goethe A1 ♥";
    box.appendChild(h);
    var sub = document.createElement("p");
    sub.className = "sub";
    sub.textContent = "Baca teks pendeknya pelan-pelan, lalu jawab satu pertanyaannya, Schatz. Langsung dinilai di sini.";
    box.appendChild(sub);
    var text = document.createElement("div");
    text.className = "latihan-text";
    text.textContent = L.text;
    box.appendChild(text);
    var q = document.createElement("p");
    q.className = "latihan-q";
    q.textContent = L.q;
    box.appendChild(q);
    var opts = document.createElement("div");
    opts.className = "options latihan-options";
    box.appendChild(opts);
    var fb = document.createElement("div");
    fb.className = "feedback romantic latihan-feedback";
    fb.setAttribute("role", "status");
    fb.setAttribute("aria-live", "polite");
    box.appendChild(fb);
    var btns = [];
    L.opts.forEach(function(opt, i){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option latihan-opt";
      var letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = "ABC".charAt(i);
      b.appendChild(letter);
      var label = document.createElement("span");
      label.textContent = opt;
      b.appendChild(label);
      b.addEventListener("click", function(){
        var correct = (i === L.a);
        btns.forEach(function(x, j){
          x.disabled = true;
          if(j === L.a) x.classList.add("correct", "romantic");
          else if(j === i) x.classList.add("wrong", "romantic-wrong");
          else x.classList.add("dim");
        });
        fb.className = "feedback show romantic latihan-feedback " + (correct ? "ok" : "romantic-no");
        fb.innerHTML = "";
        var head = document.createElement("b");
        head.textContent = correct
          ? LATIHAN_PRAISE[Math.floor(Math.random() * LATIHAN_PRAISE.length)]
          : "Belum benar, Schatz ♥";
        fb.appendChild(head);
        var body = document.createElement("span");
        body.className = "love-body";
        body.textContent = L.ex;
        fb.appendChild(body);
        if(!correct){
          var sol = document.createElement("span");
          sol.className = "love-solution";
          var solLabel = document.createElement("span");
          solLabel.className = "solution-label";
          solLabel.textContent = "Jawaban benar: ";
          sol.appendChild(solLabel);
          sol.appendChild(document.createTextNode(L.opts[L.a]));
          fb.appendChild(sol);
        }
      });
      btns.push(b);
      opts.appendChild(b);
    });
  }
  function renderDeck(){
    lastDeckMode = mode;
    syncGuides();
    $("statKalimat").textContent = KALIMAT.length;
    $("statKosakata").textContent = KOSAKATA.length;
    $("statGrammatik").textContent = GRAMMATIK.length;
    $("statReading").textContent = READING.length;
    $("statHafal").textContent = hafalCount() + " dari " + TOTAL;
    var vis = visibleIndices();
    var deck = DECKS[mode];
    if(pos[mode] >= vis.length) pos[mode] = Math.max(0, vis.length-1);
    if(pos[mode] < 0) pos[mode] = 0;
    var has = vis.length > 0;
    $("scene").hidden = !has;
    $("deckControls").hidden = !has;
    $("deckEmpty").hidden = has;
    $("dots").hidden = !has;
    $("vnBox").hidden = !has;
    if(!has){
      renderLatihan(null);
      clearDeckRecorder();
      $("counter").innerHTML = "Kartu 0 <span>dari 0</span>";
      $("progressBar").style.width = "0%";
      if(filter==="hafal"){
        $("emptyTitle").textContent = "Belum ada yang ditandai hafal di sini";
        $("emptyText").textContent = "Balik ke saringan “Semua”, lalu tandai kartu yang sudah kamu kuasai pakai tombol ☆ Tandai hafal.";
      }else{
        $("emptyTitle").textContent = "Semua sudah hafal. Keren!";
        $("emptyText").textContent = "Nggak ada kartu tersisa di saringan ini. Coba bab lain, atau uji ingatanmu di Kuis, Tulis, Artikel, dan Simulasi.";
      }
      saveProgress();
      return;
    }
    var idx = vis[pos[mode]], c = deck[idx], isHafal = !!hafal[mode][idx];
    $("counter").innerHTML = "Kartu " + (pos[mode]+1) + " <span>dari " + vis.length + "</span>";
    $("progressBar").style.width = ((pos[mode]+1)/vis.length*100) + "%";
    $("frontTag").textContent = BAB[c.bab] || "";
    var ft = $("frontText");
    var gambar = $("frontGambar");
    if(mode==="kosakata" && KOSAKATA_GAMBAR[idx]){
      var ge = gambar.querySelector(".gambar-emoji");
      var gv = KOSAKATA_GAMBAR[idx];
      if(gv==="__TISCH__"){
        ge.innerHTML = '<svg viewBox="0 0 120 90" width="104" height="78" role="img" aria-label="meja"><ellipse cx="60" cy="26" rx="52" ry="16" fill="#ffb3c6" stroke="#16264d" stroke-width="4"/><path d="M14 30v10c0 8 20 14 46 14s46-6 46-14V30" fill="#ff8fab" stroke="#16264d" stroke-width="4"/><path d="M28 52l-6 30M92 52l6 30M38 54l-2 24M82 54l2 24" stroke="#16264d" stroke-width="6" stroke-linecap="round"/><circle cx="48" cy="24" r="3" fill="#16264d"/><circle cx="72" cy="24" r="3" fill="#16264d"/><path d="M52 32q8 6 16 0" fill="none" stroke="#16264d" stroke-width="3" stroke-linecap="round"/></svg>';
        ge.style.fontSize = "";
      } else if(gv==="__BAUCH__"){
        ge.innerHTML = '<svg viewBox="0 0 100 100" width="82" height="82" role="img" aria-label="perut"><path d="M28 8h44l6 34c3 22-8 42-28 42S25 64 22 42z" fill="#ffd9a0" stroke="#16264d" stroke-width="4"/><ellipse cx="50" cy="58" rx="24" ry="20" fill="#ffb3c6" stroke="#16264d" stroke-width="3"/><circle cx="50" cy="58" r="3" fill="#16264d"/></svg>';
        ge.style.fontSize = "";
      } else {
        ge.textContent = gv;
        var n = (window.Intl&&Intl.Segmenter)?Array.from(new Intl.Segmenter("id",{granularity:"grapheme"}).segment(gv)).length:Array.from(gv).length;
        ge.style.fontSize = n>4 ? "30px" : n>2 ? "44px" : n>1 ? "58px" : "";
      }
      gambar.hidden = false;
    } else { gambar.hidden = true; }
    highlightArticles(ft, c.de);
    ft.className = "de" + (mode==="kosakata" ? " word" : "");
    var isGrammatik = mode === "grammatik";
    $("backTag").textContent = isGrammatik ? "Penjelasan" : "Artinya";
    $("frontHint").textContent = isGrammatik
      ? "Ketuk kartu untuk lihat penjelasan + cara bacanya"
      : "Ketuk kartu untuk lihat arti + cara bacanya";
    var backArti = $("backArti");
    backArti.textContent = c.id;
    backArti.className = "id-arti" + (isGrammatik ? " grammatik-topic" : "");
    $("backBaca").textContent = c.baca;
    var note = $("backNote");
    if(c.note){ note.textContent = c.note; note.hidden = false; } else { note.hidden = true; }
    note.className = "note" + (isGrammatik ? " grammatik-note" : "");
    /* Grammatik: penjelasan (note) langsung di bawah judul topik,
       sebelum Cara baca. Mode lain: catatan tetap di bawah. */
    var backMid = backArti.parentNode;
    if(isGrammatik){ backMid.insertBefore(note, $("backBacaLabel")); }
    else { backMid.appendChild(note); }
    $("frontBadge").className = "hafal-badge" + (isHafal ? " on" : "");
    $("backBadge").className = "hafal-badge" + (isHafal ? " on" : "");
    flipped = false;
    cardEl.classList.remove("flipped");
    cardEl.setAttribute("aria-label", "Kartu: " + c.de + ". Ketuk untuk melihat arti dan cara bacanya.");
    $("btnCardListenFront").setAttribute("aria-label", "Dengar bunyi: " + c.de);
    $("btnCardListenBack").setAttribute("aria-label", "Dengar bunyi: " + c.de);
    var mark = $("btnMark");
    mark.setAttribute("aria-pressed", isHafal ? "true" : "false");
    mark.textContent = isHafal ? "★ Sudah hafal" : "☆ Tandai hafal";
    $("btnPrev").disabled = pos[mode] === 0;
    $("btnNext").disabled = pos[mode] === vis.length-1;
    var dots = $("dots");
    dots.innerHTML = "";
    if(vis.length <= 60){
      vis.forEach(function(vIdx, i){
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dot-btn" + (i===pos[mode] ? " current" : "") + (hafal[mode][vIdx] ? " done" : "");
        b.textContent = hafal[mode][vIdx] ? "✓" : String(i+1);
        b.setAttribute("aria-label", "Ke kartu " + (i+1) + ": " + deck[vIdx].de);
        b.addEventListener("click", function(){ pos[mode] = i; renderDeck(); });
        dots.appendChild(b);
      });
    }
    ensureDeckRecorder(c, idx);
    renderLatihan(c);
    saveProgress();
  }
  function flip(){ flipped = !flipped; cardEl.classList.toggle("flipped", flipped); }
  cardEl.addEventListener("click", flip);
  cardEl.addEventListener("keydown", function(e){
    if(e.key===" " || e.key==="Enter"){ e.preventDefault(); flip(); }
  });
  $("btnPrev").addEventListener("click", function(){ if(pos[mode]>0){ pos[mode]--; renderDeck(); } });
  $("btnNext").addEventListener("click", function(){
    if(pos[mode] < visibleIndices().length-1){ pos[mode]++; renderDeck(); }
  });
  $("btnMark").addEventListener("click", function(){
    var vis = visibleIndices(); if(!vis.length) return;
    var idx = vis[pos[mode]];
    if(hafal[mode][idx]) delete hafal[mode][idx];
    else { hafal[mode][idx] = true; catCheer("Miau! Gut gemacht!"); }
    renderDeck();
  });
  /* Umpan balik Acak/Urutkan lagi: tombolnya diam (nggak bergerak/
     membesar), jadi tanda kepencetnya warna pink + tulisan status.
     Tanpa ini tombol terasa mati, apalagi kartunya ada di bawah
     saringan jadi perubahannya nggak kelihatan dari posisi tombol. */
  var deckStatusTimer = null;
  function deckFeedback(btn, msg){
    btn.classList.add("just-pressed");
    var st = $("deckStatus");
    if(st) st.textContent = msg;
    if(deckStatusTimer) clearTimeout(deckStatusTimer);
    deckStatusTimer = setTimeout(function(){
      btn.classList.remove("just-pressed");
      if(st) st.textContent = "";
    }, 1800);
  }
  $("btnShuffle").addEventListener("click", function(){
    var visBefore = visibleIndices();
    var firstBefore = visBefore.length ? visBefore[0] : null;
    order[mode] = shuffleArr(order[mode]);
    /* Pastikan kartu pertama yang kelihatan benar-benar ganti,
       biar ketahuan acaknya jalan. */
    var visAfter = visibleIndices();
    if(visAfter.length > 1 && visAfter[0] === firstBefore){
      var a = order[mode].indexOf(visAfter[0]);
      var b = order[mode].indexOf(visAfter[1]);
      var t = order[mode][a]; order[mode][a] = order[mode][b]; order[mode][b] = t;
    }
    pos[mode] = 0; renderDeck();
    deckFeedback(this, "Sudah diacak \u2665 urutan kartunya baru.");
  });
  $("btnOrder").addEventListener("click", function(){
    order[mode] = defaultOrder(mode);
    pos[mode] = 0; renderDeck();
    deckFeedback(this, "Urutan dikembalikan seperti semula \u2665");
  });
  document.querySelectorAll(".filter button").forEach(function(b){
    b.addEventListener("click", function(){
      filter = b.getAttribute("data-filter");
      document.querySelectorAll(".filter button").forEach(function(x){
        x.setAttribute("aria-pressed", x===b ? "true" : "false");
      });
      pos[mode] = 0; renderDeck();
    });
  });
  /* Pil "Dengar" nempel di dalam kartu (muka + balik), kayak pil di
     kotak abjad — nggak perlu naik ke toolbar lagi buat dengar bunyi.
     Ketukannya jangan ikut membalik kartu. */
  ["btnCardListenFront","btnCardListenBack"].forEach(function(id){
    var b = $(id); if(!b) return;
    b.addEventListener("click", function(e){
      e.stopPropagation();
      var vis = visibleIndices(); if(!vis.length) return;
      playVoice(cardAudioSrc(mode, vis[pos[mode]]), this);
    });
    b.addEventListener("keydown", function(e){ e.stopPropagation(); });
  });
  function scrollToGuide(id){
    var guide = $(id);
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    guide.scrollIntoView({behavior: reduced ? "auto" : "smooth", block: "start"});
  }
  function toggleGuide(key, id){
    var guideOpen = guidesFor(mode);
    guideOpen[key] = !guideOpen[key];
    syncGuides();
    if(guideOpen[key]) scrollToGuide(id);
  }
  function openArtikelGuide(){
    if(mode!=="kalimat" && mode!=="kosakata" && mode!=="grammatik"){
      /* Dari kuis Artikel: panduannya dibuka di tab Grammatik saja,
         status panduan tab lain tidak ikut berubah. */
      guidesFor("grammatik").artikel = true;
      document.querySelector('.tab[data-mode="grammatik"]').click();
    } else {
      guidesFor(mode).artikel = true;
      syncGuides();
    }
    scrollToGuide("artikelGuide");
  }
  $("btnAbjadGuide").addEventListener("click", function(){ toggleGuide("abjad", "abjadGuide"); });
  $("btnBacaGuide").addEventListener("click", function(){ toggleGuide("baca", "bacaGuide"); });
  document.querySelectorAll(".abjad-tile").forEach(function(tile){
    /* Pil "Dengar" di tiap kotak huruf, biar kelihatan bisa diklik. */
    if(!tile.querySelector(".abjad-sound")){
      var pill = document.createElement("span");
      pill.className = "abjad-sound";
      pill.setAttribute("aria-hidden", "true");
      pill.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/></svg>'
        + '<span class="sound-idle">Dengar</span><span class="sound-playing">Bunyi\u2026</span>';
      tile.appendChild(pill);
    }
    tile.addEventListener("click", function(){
      playVoice("assets/audio/abjad-" + tile.getAttribute("data-abjad") + ".mp3", tile);
    });
  });
  $("btnAbjadAll").addEventListener("click", function(){
    playVoice("assets/audio/abjad-semua.mp3", this);
  });
  $("btnArtikelGuide").addEventListener("click", function(){ toggleGuide("artikel", "artikelGuide"); });
  $("btnVerbGuide").addEventListener("click", function(){ toggleGuide("verb", "verbGuide"); });
  /* Tombol "Tutup ✕" di pojok tiap panel panduan. Handlernya delegasi
     di document dan tanpa syarat: ketukan selalu menutup panel itu di
     semua tab, panel disembunyikan langsung, suara ikut berhenti.
     (Versi per-tombol sebelumnya tidak sampai ke HP karena script.js
     lama masih tersimpan di cache browser — makanya URL asset di
     index.html sekarang memakai penanda versi ?v=...) */
  var guideToggleBtn = { abjad:"btnAbjadGuide", baca:"btnBacaGuide", verb:"btnVerbGuide", artikel:"btnArtikelGuide" };
  var guidePanelId = { abjad:"abjadGuide", baca:"bacaGuide", verb:"verbGuide", artikel:"artikelGuide" };
  document.addEventListener("click", function(e){
    var btn = e.target && e.target.closest ? e.target.closest("[data-close-guide]") : null;
    if(!btn) return;
    var key = btn.getAttribute("data-close-guide");
    Object.keys(guideOpenByMode).forEach(function(m){ guideOpenByMode[m][key] = false; });
    var panel = guidePanelId[key] && $(guidePanelId[key]);
    if(panel) panel.hidden = true;
    stopSpeaking();
    syncGuides();
    var toggle = guideToggleBtn[key] && $(guideToggleBtn[key]);
    if(toggle){ try { toggle.focus({ preventScroll:true }); } catch(err){ toggle.focus(); } }
  });

  /* ================= READING: LOGIKA ================= */
  var reading = { i:0, showBaca:false, showArti:false, recKey:null };
  if(window.__savedReading){
    if(typeof window.__savedReading.i === "number") reading.i = Math.min(READING.length-1, Math.max(0, Math.floor(window.__savedReading.i)));
    reading.showBaca = !!window.__savedReading.showBaca;
    reading.showArti = !!window.__savedReading.showArti;
  }
  function readingAudioSrc(idx){
    var n = String(idx + 1);
    if(n.length < 2) n = "0" + n;
    return "assets/audio/reading-" + n + ".mp3";
  }
  function readingTextOf(p){
    return p.sentences.map(function(s){ return s.de; }).join(" ");
  }
  function ensureReadingRecorder(p){
    if(reading.recKey === reading.i) return; /* bacaan sama: VN yang sudah direkam jangan dibuang */
    destroyRecordersIn($("readingRecorder"));
    $("readingRecorder").innerHTML = "";
    reading.recKey = reading.i;
    $("readingRecorder").appendChild(createRecorder({
      exampleSrc: readingAudioSrc(reading.i),
      exampleLabel: "▶ Dengarkan contoh bacanya",
      filename: "vn-reading-" + slugify(p.title),
      targetText: readingTextOf(p),
      targetLabel: "Teks bacaannya",
      targetName: "teks bacaannya",
      targetThis: "seluruh teks bacaan ini",
      maxSeconds: 180
    }));
  }
  function renderReading(){
    var p = READING[reading.i];
    var words = readingTextOf(p).split(/\s+/).filter(Boolean).length;
    $("readingCounter").innerHTML = "Bacaan " + (reading.i+1) + " <span>dari " + READING.length + "</span>";
    $("readingBab").textContent = BAB[p.bab] || "";
    $("readingBar").style.width = ((reading.i+1)/READING.length*100) + "%";
    $("readingTitle").textContent = p.title;
    $("readingTitleId").textContent = p.titleId + " — teks bab ini, dibaca dari awal sampai akhir.";
    var meta = $("readingMeta");
    meta.innerHTML = "";
    [p.sentences.length + " kalimat", "±" + words + " kata", "target VN ±1 menit"].forEach(function(t){
      var pill = document.createElement("span");
      pill.className = "pill accent"; pill.textContent = t;
      meta.appendChild(pill);
    });
    var bacaBtn = $("btnReadingBaca"), artiBtn = $("btnReadingArti");
    bacaBtn.setAttribute("aria-pressed", reading.showBaca ? "true" : "false");
    bacaBtn.textContent = reading.showBaca ? "Sembunyikan cara baca" : "Lihat cara baca";
    artiBtn.setAttribute("aria-pressed", reading.showArti ? "true" : "false");
    artiBtn.textContent = reading.showArti ? "Sembunyikan artinya" : "Lihat artinya";
    var box = $("readingText");
    box.innerHTML = "";
    p.sentences.forEach(function(s, i){
      var row = document.createElement("div");
      row.className = "reading-sentence";
      var num = document.createElement("span");
      num.className = "reading-num"; num.textContent = String(i+1);
      num.setAttribute("aria-hidden", "true");
      var body = document.createElement("div");
      var de = document.createElement("p");
      de.className = "reading-de"; de.textContent = s.de;
      body.appendChild(de);
      if(reading.showBaca){
        var baca = document.createElement("span");
        baca.className = "reading-baca"; baca.textContent = s.baca;
        body.appendChild(baca);
      }
      if(reading.showArti){
        var arti = document.createElement("span");
        arti.className = "reading-arti"; arti.textContent = s.id;
        body.appendChild(arti);
      }
      row.appendChild(num); row.appendChild(body);
      box.appendChild(row);
    });
    $("btnReadingPrev").disabled = reading.i === 0;
    $("btnReadingNext").disabled = reading.i === READING.length-1;
    var dots = $("readingDots");
    dots.innerHTML = "";
    READING.forEach(function(rp, i){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "dot-btn" + (i===reading.i ? " current" : "");
      b.textContent = String(i+1);
      b.setAttribute("aria-label", "Ke bacaan " + (i+1) + ": " + rp.title);
      b.addEventListener("click", function(){ goReading(i); });
      dots.appendChild(b);
    });
    ensureReadingRecorder(p);
  }
  function goReading(i){
    if(i < 0 || i >= READING.length || i === reading.i) return;
    stopSpeaking();
    stopAllRecordings();
    reading.i = i;
    renderReading();
    saveProgress();
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("panel-reading").scrollIntoView({behavior: reduced ? "auto" : "smooth", block: "start"});
  }
  $("btnReadingPrev").addEventListener("click", function(){ goReading(reading.i - 1); });
  $("btnReadingNext").addEventListener("click", function(){ goReading(reading.i + 1); });
  $("btnReadingListen").addEventListener("click", function(){
    playVoice(readingAudioSrc(reading.i), this);
  });
  $("btnReadingBaca").addEventListener("click", function(){
    reading.showBaca = !reading.showBaca; renderReading(); saveProgress();
  });
  $("btnReadingArti").addEventListener("click", function(){
    reading.showArti = !reading.showArti; renderReading(); saveProgress();
  });

  /* ================= TABS ================= */
  document.querySelectorAll(".tab").forEach(function(tab){
    tab.addEventListener("click", function(){
      mode = tab.getAttribute("data-mode");
      document.querySelectorAll(".tab").forEach(function(t){
        t.setAttribute("aria-selected", t===tab ? "true" : "false");
      });
      var isDeck = (mode==="kalimat" || mode==="kosakata" || mode==="grammatik");
      $("panel-deck").hidden = !isDeck;
      $("panel-reading").hidden = mode!=="reading";
      $("panel-kuis").hidden = mode!=="kuis";
      $("panel-tulis").hidden = mode!=="tulis";
      $("panel-artikel").hidden = mode!=="artikel";
      $("panel-simulasi").hidden = mode!=="simulasi";
      stopSpeaking();
      stopAllRecordings();
      showAudioStatus("");
      if(isDeck) renderDeck();
      if(mode==="reading") renderReading();
      if(mode==="kuis" && !quiz.started) startQuiz();
      if(mode==="tulis" && !write.started) startWrite();
      if(mode==="artikel" && !artikelQuiz.started) startArtikelQuiz();
      if(mode!=="simulasi") stopTimer();
      if(mode==="simulasi"){ if(!sim.key) renderSimHome(); else resumeTimer(); }
    });
  });
  document.addEventListener("keydown", function(e){
    if(document.getElementById("welcome")) return;
    if(mode!=="kalimat" && mode!=="kosakata" && mode!=="grammatik") return;
    if(e.target && (e.target.tagName==="INPUT" || e.target.tagName==="TEXTAREA" || e.target.tagName==="SELECT")) return;
    if(e.key==="ArrowRight") $("btnNext").click();
    if(e.key==="ArrowLeft") $("btnPrev").click();
  });

  /* ================= KUIS ================= */
  var ROUND = 10;
  var quiz = { started:false, queue:[], i:0, score:0, answered:false, streak:0, praiseIdx:0, comfortIdx:0 };
  /* Pujian romantis berganti-ganti tiap jawaban benar, biar nggak kaku */
  var ROMANTIC_PRAISE = [
    {head:"Richtig, mein Schatz! ♥", note:"Pinter banget sih, sweetheart — satu kata lagi nempel di hati."},
    {head:"Betul, Liebling! 💙", note:"Nah kan, kamu bisa. Pelan-pelan aja, aku temenin sampai tuntas."},
    {head:"Ja, genau, sweetheart! ♥", note:"Jawabanmu manis banget, berasa lagi dibisikin pelan-pelan."},
    {head:"Wunderbar, Schatz! 💙", note:"Bangga deh sama kamu — Deutsch-nya makin nempel, makin sayang."},
    {head:"Betul lagi, mein Herz! ♥", note:"Duh, makin pinter aja. Terus ya, sayang, jangan berhenti di sini."},
    {head:"Sehr gut, Liebling! 💙", note:"Satu langkah kecil lagi menuju A1, kita jalan bareng-bareng."},
    {head:"Genau richtig, sweetheart! ♥", note:"Hatiku ikut senyum lihat kamu jawab secepat itu."},
    {head:"Toll gemacht, Schatz! 💙", note:"Kamu dan bahasa Jerman makin cocok aja, kayak memang jodoh."}
  ];
  /* Penghibur romantis saat jawaban salah, berganti-ganti juga */
  var ROMANTIC_COMFORT = [
    {head:"Belum tepat, Schatz ♥", note:"Nggak apa-apa, sayang. Salah sekali bukan berarti berhenti — aku temenin sampai nempel."},
    {head:"Hampir, Liebling 💙", note:"Pelan-pelan aja, sweetheart. Yang ini kita simpan di hati, nanti pasti ingat."},
    {head:"Nggak apa-apa, mein Herz ♥", note:"Kamu tetap pinter kok. Kata yang ini aja lagi manja, minta diulang sekali lagi."},
    {head:"Tenang, sweetheart 💙", note:"Aku nggak ke mana-mana. Kita ulang bareng-bareng sampai bisa, ya."},
    {head:"Belum benar, Schatz ♥", note:"Senyum dulu, sayang. Jawaban benarnya sudah di depan mata, tinggal nempel aja."},
    {head:"Hampir banget, Liebling 💙", note:"Dikit lagi, sweetheart. Hatiku tetap bangga kamu berani jawab."},
    {head:"Nggak apa-apa, sayang ♥", note:"Belajar memang begitu, ada yang nyangkut ada yang lewat. Yang ini kita tangkap bareng."},
    {head:"Sabar ya, mein Schatz 💙", note:"Satu kata ini belum mau nempel, tapi kamu sudah jauh lebih bisa dari kemarin."}
  ];
  var STREAK_NOTES = [
    "Beruntun begini… kamu lagi bersinar banget hari ini, sweetheart.",
    "Hatiku deg-degan — ini sih bukan kebetulan, kamu memang bisa, sayang.",
    "Terus begini ya, Schatz. Aku di sini, nemenin tiap katanya."
  ];
  /* Dipakai bersama Kuis & Tulis supaya jawaban benar gayanya sama persis */
  function romanticPraiseFor(streak, state){
    if(streak >= 3){
      return {head:"Beruntun " + streak + " kali, Schatz! ♥♥♥",
              note:STREAK_NOTES[(streak - 3) % STREAK_NOTES.length]};
    }
    return ROMANTIC_PRAISE[state.praiseIdx++ % ROMANTIC_PRAISE.length];
  }
  function romanticComfortFor(state){
    return ROMANTIC_COMFORT[state.comfortIdx++ % ROMANTIC_COMFORT.length];
  }
  function fillRomanticFeedback(fb, praise, q, correct, solution){
    fb.className = "feedback show romantic" + (correct === false ? " romantic-no" : correct === true ? " ok" : " romantic-peek");
    fb.innerHTML = "";
    var hearts = document.createElement("span");
    hearts.className = "love-hearts";
    hearts.setAttribute("aria-hidden", "true");
    for(var h = 0; h < 6; h++){
      var heart = document.createElement("span");
      heart.textContent = "♥";
      hearts.appendChild(heart);
    }
    fb.appendChild(hearts);
    var head = document.createElement("b");
    head.textContent = praise.head;
    fb.appendChild(head);
    var body = document.createElement("span");
    body.className = "love-body";
    body.appendChild(document.createTextNode("“" + q.de + "” artinya “" + q.id + "”, dibaca: "));
    var sp = document.createElement("span");
    sp.className = "baca-inline"; sp.textContent = q.baca;
    body.appendChild(sp);
    body.appendChild(document.createTextNode("."));
    fb.appendChild(body);
    var note = document.createElement("span");
    note.className = "love-note";
    note.textContent = praise.note;
    fb.appendChild(note);
    if(solution){
      /* Salah bukan buat merasa bersalah: dikasih langkah kecil yang jelas */
      var sol = document.createElement("span");
      sol.className = "love-solution";
      var label = document.createElement("span");
      label.className = "solution-label";
      label.textContent = "Solusinya, Schatz: ";
      sol.appendChild(label);
      sol.appendChild(document.createTextNode(solution));
      fb.appendChild(sol);
    }
  }
  function quizPool(){
    var pool = [];
    KALIMAT.forEach(function(c){ pool.push({de:c.de,id:c.id,baca:c.baca,kind:"kalimat"}); });
    KOSAKATA.forEach(function(c){ pool.push({de:c.de,id:c.id,baca:c.baca,kind:"kosakata"}); });
    return pool;
  }
  function startQuiz(){
    quiz.started = true;
    quiz.queue = shuffleArr(quizPool()).slice(0, ROUND);
    quiz.i = 0; quiz.score = 0; quiz.streak = 0;
    quiz.praiseIdx = Math.floor(Math.random() * ROMANTIC_PRAISE.length);
    quiz.comfortIdx = Math.floor(Math.random() * ROMANTIC_COMFORT.length);
    $("quizBody").hidden = false; $("quizDone").hidden = true;
    renderQuiz();
  }
  function renderQuiz(){
    var q = quiz.queue[quiz.i];
    quiz.answered = false;
    $("quizCounter").innerHTML = "Soal " + (quiz.i+1) + " <span>dari " + quiz.queue.length + "</span>";
    $("quizScore").textContent = quiz.score;
    $("quizBar").style.width = (quiz.i/quiz.queue.length*100) + "%";
    $("quizLabel").textContent = q.kind==="kalimat" ? "Apa arti kalimat ini?" : "Apa arti kata ini?";
    $("quizQuestion").textContent = q.de;
    $("quizFeedback").className = "feedback"; $("quizFeedback").innerHTML = "";
    $("btnQuizNext").hidden = true;
    var sameKind = quizPool().filter(function(x){ return x.kind===q.kind && x.id!==q.id; });
    var options = shuffleArr(shuffleArr(sameKind).slice(0,3).concat([q]));
    var box = $("quizOptions"); box.innerHTML = "";
    var letters = ["A","B","C","D"];
    options.forEach(function(opt, i){
      var b = document.createElement("button");
      b.type = "button"; b.className = "option";
      var s = document.createElement("span");
      s.className = "letter"; s.textContent = letters[i];
      b.appendChild(s);
      b.appendChild(document.createTextNode(opt.id));
      b.addEventListener("click", function(){ answerQuiz(b, opt, q); });
      box.appendChild(b);
    });
  }
  function answerQuiz(btn, opt, q){
    if(quiz.answered) return;
    quiz.answered = true;
    var correct = opt.id === q.id;
    if(correct){ quiz.score++; quiz.streak++; } else { quiz.streak = 0; }
    $("quizScore").textContent = quiz.score;
    $("quizBar").style.width = ((quiz.i+1)/quiz.queue.length*100) + "%";
    Array.prototype.forEach.call($("quizOptions").children, function(b){
      b.disabled = true;
      if(b.textContent.slice(1) === q.id){
        b.classList.add("correct");
        b.classList.add("romantic");
      }
      else if(b===btn){ b.classList.add("wrong"); b.classList.add("romantic-wrong"); }
      else b.classList.add("dim");
    });
    var fb = $("quizFeedback");
    if(correct){
      fillRomanticFeedback(fb, romanticPraiseFor(quiz.streak, quiz), q, true);
    } else {
      fillRomanticFeedback(fb, romanticComfortFor(quiz), q, false,
        "baca keras-keras “" + q.baca + "” sekali, terus sebut artinya, “" + q.id + "”. Kalau ketemu lagi nanti, kamu pasti langsung ingat, sayang.");
    }
    var next = $("btnQuizNext");
    next.hidden = false;
    next.textContent = quiz.i === quiz.queue.length-1
      ? "Lihat hasilnya, Schatz ♥"
      : (correct ? "Lanjut yuk, Schatz →" : "Tetap lanjut yuk, Schatz →");
    next.focus();
  }
  $("btnQuizNext").addEventListener("click", function(){
    if(quiz.i < quiz.queue.length-1){ quiz.i++; renderQuiz(); }
    else{
      $("quizBody").hidden = true; $("quizDone").hidden = false;
      $("quizBar").style.width = "100%";
      var s = quiz.score, n = quiz.queue.length;
      $("quizDoneTitle").textContent = s===n ? "Sempurna, Schatz! ♥" : (s>=7 ? "Bagus banget, Liebling! 💙" : "Tetap bangga sama kamu, Schatz ♥");
      $("quizDoneText").textContent = "Skor kamu " + s + " dari " + n + ", Schatz. Skor terbaikmu " + recordBest("kuis", s) + " dari " + n + " (tersimpan di HP ini). " +
        (s===n ? "Materi A1-nya nempel semua, bangga banget. Kalau mau, kita coba Simulasi Goethe bareng-bareng, pelan-pelan aja." :
         s>=7 ? "Tinggal sedikit lagi, sayang. Yang tadi belum nempel kita ulang sebentar di kartu per bab, terus main ronde baru. Kamu sudah dekat banget." :
         "Dan itu nggak apa-apa sama sekali. Solusinya pelan-pelan aja: balik ke kartu per bab sebentar, baca keras-keras, terus coba ronde baru. Aku temenin, nggak usah minder.");
    }
  });
  $("btnQuizAgain").addEventListener("click", startQuiz);

  /* ================= TULIS ================= */
  var write = { started:false, queue:[], i:0, score:0, done:false, revealed:false, streak:0, praiseIdx:0, comfortIdx:0 };
  function writePool(){
    var pool = KOSAKATA.map(function(c){ return {de:c.de,id:c.id,baca:c.baca}; });
    KALIMAT.forEach(function(c){
      if(c.de.split(" ").length <= 4) pool.push({de:c.de,id:c.id,baca:c.baca});
    });
    return pool;
  }
  function normalize(s){
    return s.toLowerCase()
      .replace(/ß/g,"ss").replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue")
      .replace(/[.!?,;:'"“”()]/g,"").replace(/\//g," ")
      .replace(/\s-[a-z]*(?=\s|$)/g,"").replace(/\s+/g," ").trim();
  }
  /* Jawaban Tulis yang diterima: bentuk dasar kartunya saja.
     Notasi jamak (", -e" / ", Mütter") dan keterangan dalam kurung bukan
     bagian dari kata, artikel boleh ada/boleh tidak, dan untuk kartu
     bergaris miring ("groß / klein") salah satu katanya sudah benar. */
  function answerVariants(de){
    var cleaned = String(de)
      .replace(/\([^)]*\)/g," ")
      .replace(/,\s*-[a-zäöüß]*(?=[\s\/]|$)/gi," ")
      .replace(/,\s*[A-ZÄÖÜ][a-zäöüß]+(?=\s*\/|$)/g," ");
    var parts = [cleaned].concat(cleaned.split("/"));
    var out = {};
    parts.forEach(function(part){
      var v = normalize(part);
      if(!v) return;
      out[v] = true;
      out[v.replace(/^(der|die|das) /,"")] = true;
    });
    return out;
  }
  function startWrite(){
    write.started = true;
    write.queue = shuffleArr(writePool()).slice(0, ROUND);
    write.i = 0; write.score = 0; write.streak = 0;
    write.praiseIdx = Math.floor(Math.random() * ROMANTIC_PRAISE.length);
    write.comfortIdx = Math.floor(Math.random() * ROMANTIC_COMFORT.length);
    $("writeBody").hidden = false; $("writeDone").hidden = true;
    renderWrite();
  }
  function renderWrite(){
    var q = write.queue[write.i];
    write.done = false; write.revealed = false;
    $("writeCounter").innerHTML = "Soal " + (write.i+1) + " <span>dari " + write.queue.length + "</span>";
    $("writeScore").textContent = write.score;
    $("writeBar").style.width = (write.i/write.queue.length*100) + "%";
    $("writeQuestion").textContent = "“" + q.id + "”";
    $("writeInput").value = ""; $("writeInput").disabled = false;
    $("btnWriteCheck").disabled = false;
    $("btnWriteReveal").hidden = false;
    $("btnWriteNext").hidden = true;
    $("writeFeedback").className = "feedback"; $("writeFeedback").innerHTML = "";
    $("writeInput").focus();
  }
  function writeFeedback(ok, q, revealed){
    var fb = $("writeFeedback");
    /* Benar, salah, maupun ngintip: sama persis dengan Kuis, romantis semua */
    if(ok){
      fillRomanticFeedback(fb, romanticPraiseFor(write.streak, write), q, true);
    } else if(revealed){
      fillRomanticFeedback(fb, {head:"Ngintip dulu nggak apa-apa, Schatz ♥",
        note:"Ngintip juga bagian dari belajar, sayang. Nggak usah minder, ya."}, q, null,
        "baca keras-keras “" + q.baca + "” sekali, lalu eja “" + q.de + "” pelan-pelan dalam hati. Habis itu lanjut aja, nanti dia nempel sendiri.");
    } else {
      fillRomanticFeedback(fb, romanticComfortFor(write), q, false,
        "baca keras-keras “" + q.baca + "” sekali, lalu eja “" + q.de + "” pelan-pelan dalam hati. Habis itu lanjut aja, sayang — nggak perlu diulang sampai capek, nanti dia nempel sendiri.");
    }
  }
  function finishWriteQuestion(correct){
    write.done = true;
    $("writeInput").disabled = true;
    $("btnWriteCheck").disabled = true;
    $("btnWriteReveal").hidden = true;
    $("writeBar").style.width = ((write.i+1)/write.queue.length*100) + "%";
    var next = $("btnWriteNext");
    next.hidden = false;
    next.textContent = write.i === write.queue.length-1
      ? "Lihat hasilnya, Schatz ♥"
      : (correct ? "Lanjut yuk, Schatz →" : "Tetap lanjut yuk, Schatz →");
    next.focus();
  }
  $("writeForm").addEventListener("submit", function(e){
    e.preventDefault();
    if(write.done) return;
    var q = write.queue[write.i];
    var guess = normalize($("writeInput").value);
    if(!guess){ $("writeInput").focus(); return; }
    var ok = !!answerVariants(q.de)[guess];
    if(ok && !write.revealed){ write.score++; write.streak++; }
    else if(!ok){ write.streak = 0; }
    $("writeScore").textContent = write.score;
    writeFeedback(ok, q, false);
    finishWriteQuestion(ok);
  });
  $("btnWriteReveal").addEventListener("click", function(){
    if(write.done) return;
    write.revealed = true;
    write.streak = 0;
    writeFeedback(false, write.queue[write.i], true);
    finishWriteQuestion(false);
  });
  $("btnWriteNext").addEventListener("click", function(){
    if(write.i < write.queue.length-1){ write.i++; renderWrite(); }
    else{
      $("writeBody").hidden = true; $("writeDone").hidden = false;
      $("writeBar").style.width = "100%";
      var s = write.score, n = write.queue.length;
      $("writeDoneTitle").textContent = s===n ? "Sempurna, Schatz! ♥" : (s>=7 ? "Bagus banget, Liebling! 💙" : "Tetap bangga sama kamu, Schatz ♥");
      $("writeDoneText").textContent = "Kamu menulis benar " + s + " dari " + n + " tanpa ngintip, Schatz. Skor terbaikmu " + recordBest("tulis", s) + " dari " + n + " (tersimpan di HP ini). " +
        (s===n ? "Ejaannya rapi banget, bangga. Kalau mau, kita lanjut ke Simulasi Goethe bareng-bareng, pelan-pelan aja." :
         s>=7 ? "Tinggal poles sedikit lagi, sayang: ulang kosakata yang tadi belum nempel, baca keras-keras sekali, terus ronde baru. Kamu sudah bisa banget." :
         "Menulis memang yang paling susah, jadi nggak usah minder ya. Solusinya: latihan kartu Kosakata sebentar, baca keras-keras, lalu balik ke sini. Pelan-pelan aja, aku temenin sampai bisa.");
    }
  });
  $("btnWriteAgain").addEventListener("click", startWrite);

  /* ================= KUIS ARTIKEL: der · die · das ================= */
  var artikelQuiz = { started:false, queue:[], i:0, score:0, answered:false, streak:0, praiseIdx:0, comfortIdx:0 };
  var ARTIKEL_META = {
    der:{kind:"maskulin", color:"cream"},
    die:{kind:"feminin", color:"pink"},
    das:{kind:"netral", color:"biru muda"}
  };
  /* Soal diambil dari kata benda di kartu Kosakata, jadi yang dilatih
     persis artikel yang sudah dilihat di kartu. Kartu pasangan
     (der Lehrer / die Lehrerin) dipecah jadi dua soal. Bentuk yang
     hanya jamak (die Eltern, die Kopfschmerzen) dilewati biar nggak
     bikin bingung soal jenis katanya. */
  function artikelPool(){
    var pool = [];
    KOSAKATA.forEach(function(c){
      var deParts = c.de.split(" / ");
      var idParts = c.id.split(" / ");
      var bacaParts = c.baca.split(" / ");
      deParts.forEach(function(part, i){
        var m = part.match(/^(der|die|das)\s+([A-ZÄÖÜ][^,\s]*)/);
        if(!m) return;
        if(m[2]==="Eltern" || m[2]==="Kopfschmerzen") return;
        var meaning = idParts.length===deParts.length ? idParts[i] : c.id;
        /* Kartu pasangan menulis arti keduanya cuma "perempuan" */
        if(m[2]==="Lehrerin") meaning = "guru perempuan";
        if(m[2]==="Ärztin") meaning = "dokter perempuan";
        pool.push({
          artikel:m[1], noun:m[2], de:m[1] + " " + m[2], bab:c.bab,
          id: meaning,
          baca: bacaParts.length===deParts.length ? bacaParts[i] : c.baca
        });
      });
    });
    return pool;
  }
  /* 10 soal seimbang: der, die, das masing-masing 3-4 soal, dan nggak
     ada artikel yang sama muncul 3 kali beruntun. */
  function artikelQueue(){
    var byArtikel = {der:[], die:[], das:[]};
    artikelPool().forEach(function(q){ byArtikel[q.artikel].push(q); });
    var order = shuffleArr(["der","die","das"]);
    var queue = [];
    order.forEach(function(art, i){
      queue = queue.concat(shuffleArr(byArtikel[art]).slice(0, i===0 ? 4 : 3));
    });
    var tries = 0, run = 0, maxRun = 0;
    do{
      queue = shuffleArr(queue);
      run = 0; maxRun = 0;
      for(var i=0;i<queue.length;i++){
        run = (i>0 && queue[i].artikel===queue[i-1].artikel) ? run+1 : 1;
        if(run>maxRun) maxRun = run;
      }
      tries++;
    }while(maxRun>2 && tries<30);
    return queue.slice(0, ROUND);
  }
  /* Penjelasan polanya, cuma pola yang memang bisa dipegang untuk kata
     itu. Kalau nggak ada pola jelas, solusinya trik warna paketnya. */
  function artikelHint(q){
    var noun = q.noun;
    if(q.artikel==="die"){
      var suffix = noun.match(/(ung|heit|keit|schaft|ion)$/);
      if(suffix) return "akhiran -" + suffix[1] + " selalu pakai die, jadi “" + q.de + "” itu paket pink.";
      if(/in$/.test(noun)) return "akhiran -in untuk orang perempuan selalu pakai die, jadi “" + q.de + "” itu paket pink.";
      if(["Frau","Mutter","Schwester"].indexOf(noun) >= 0)
        return "orang perempuan pakai die, jadi “" + q.de + "” itu paket pink.";
      if(/e$/.test(noun)) return "banyak kata berakhiran -e pakai die, dan “" + q.de + "” salah satunya — paket pink, ya.";
    }
    if(q.artikel==="das"){
      if(/(chen|lein)$/.test(noun)) return "akhiran -chen/-lein selalu pakai das, jadi “" + q.de + "” itu paket biru muda.";
      if(/o$/.test(noun)) return "banyak kata berakhiran -o pakai das, dan “" + q.de + "” salah satunya — paket biru muda, ya.";
      if(noun==="Kind") return "anak pakai das, jadi “" + q.de + "” itu paket biru muda.";
    }
    if(q.artikel==="der"){
      if(["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag","Sommer","Winter"].indexOf(noun) >= 0)
        return "hari dan musim pakai der, jadi “" + q.de + "” itu paket cream.";
      if(["Mann","Vater","Bruder","Freund","Chef","Kollege","Kunde","Lehrer","Student","Arzt"].indexOf(noun) >= 0)
        return "orang laki-laki pakai der, jadi “" + q.de + "” itu paket cream.";
    }
    return "yang ini nggak ada pola jelasnya, sayang, jadi hafalkan paket " +
      ARTIKEL_META[q.artikel].color + "nya sekalian: “" + q.de + "”, bukan “" + noun + "” saja.";
  }
  function appendArtikelHint(fb, q, correct){
    var sol = document.createElement("span");
    sol.className = "love-solution";
    var label = document.createElement("span");
    label.className = "solution-label";
    label.textContent = correct ? "Ingat ya, Schatz: " : "Solusinya, Schatz: ";
    sol.appendChild(label);
    sol.appendChild(document.createTextNode(artikelHint(q) +
      (correct ? "" : " Baca keras-keras “" + q.de + "” sekali ya, biar paketnya nempel.")));
    fb.appendChild(sol);
  }
  function startArtikelQuiz(){
    artikelQuiz.started = true;
    artikelQuiz.queue = artikelQueue();
    artikelQuiz.i = 0; artikelQuiz.score = 0; artikelQuiz.streak = 0;
    artikelQuiz.praiseIdx = Math.floor(Math.random() * ROMANTIC_PRAISE.length);
    artikelQuiz.comfortIdx = Math.floor(Math.random() * ROMANTIC_COMFORT.length);
    $("artikelBody").hidden = false; $("artikelDone").hidden = true;
    renderArtikelQuiz();
  }
  function renderArtikelQuiz(){
    var q = artikelQuiz.queue[artikelQuiz.i];
    artikelQuiz.answered = false;
    $("artikelCounter").innerHTML = "Soal " + (artikelQuiz.i+1) + " <span>dari " + artikelQuiz.queue.length + "</span>";
    $("artikelScore").textContent = artikelQuiz.score;
    $("artikelBar").style.width = (artikelQuiz.i/artikelQuiz.queue.length*100) + "%";
    var question = $("artikelQuestion");
    question.innerHTML = "";
    var blank = document.createElement("span");
    blank.className = "art-blank";
    blank.id = "artikelBlank";
    blank.textContent = "___";
    question.appendChild(blank);
    question.appendChild(document.createTextNode(" " + q.noun));
    $("artikelMeaning").textContent = "Artinya “" + q.id + "” — " + (BAB[q.bab] || "");
    $("artikelFeedback").className = "feedback"; $("artikelFeedback").innerHTML = "";
    $("btnArtikelNext").hidden = true;
    var box = $("artikelOptions"); box.innerHTML = "";
    /* Urutannya selalu der · die · das biar warnanya nempel di posisi yang sama */
    ["der","die","das"].forEach(function(art){
      var b = document.createElement("button");
      b.type = "button";
      b.className = "option artikel-option " + art;
      b.setAttribute("data-artikel", art);
      b.setAttribute("aria-label", "Pilih " + art + ", " + ARTIKEL_META[art].kind + " " + ARTIKEL_META[art].color);
      var word = document.createElement("span");
      word.className = "art-word";
      word.textContent = art;
      var small = document.createElement("small");
      small.textContent = ARTIKEL_META[art].kind + " · " + ARTIKEL_META[art].color;
      b.appendChild(word);
      b.appendChild(small);
      b.addEventListener("click", function(){ answerArtikelQuiz(b, art, q); });
      box.appendChild(b);
    });
  }
  function answerArtikelQuiz(btn, art, q){
    if(artikelQuiz.answered) return;
    artikelQuiz.answered = true;
    var correct = art === q.artikel;
    if(correct){ artikelQuiz.score++; artikelQuiz.streak++; } else { artikelQuiz.streak = 0; }
    $("artikelScore").textContent = artikelQuiz.score;
    $("artikelBar").style.width = ((artikelQuiz.i+1)/artikelQuiz.queue.length*100) + "%";
    var blank = $("artikelBlank");
    if(blank){
      blank.textContent = q.artikel;
      blank.className = "art-blank filled " + q.artikel;
    }
    Array.prototype.forEach.call($("artikelOptions").children, function(b){
      b.disabled = true;
      if(b.getAttribute("data-artikel") === q.artikel){
        b.classList.add("correct");
        b.classList.add("romantic");
      }
      else if(b===btn){ b.classList.add("wrong"); b.classList.add("romantic-wrong"); }
      else b.classList.add("dim");
    });
    var fb = $("artikelFeedback");
    if(correct){
      fillRomanticFeedback(fb, romanticPraiseFor(artikelQuiz.streak, artikelQuiz), q, true);
    } else {
      fillRomanticFeedback(fb, romanticComfortFor(artikelQuiz), q, false);
    }
    appendArtikelHint(fb, q, correct);
    var next = $("btnArtikelNext");
    next.hidden = false;
    next.textContent = artikelQuiz.i === artikelQuiz.queue.length-1
      ? "Lihat hasilnya, Schatz ♥"
      : (correct ? "Lanjut yuk, Schatz →" : "Tetap lanjut yuk, Schatz →");
    next.focus();
  }
  $("btnArtikelNext").addEventListener("click", function(){
    if(artikelQuiz.i < artikelQuiz.queue.length-1){ artikelQuiz.i++; renderArtikelQuiz(); }
    else{
      $("artikelBody").hidden = true; $("artikelDone").hidden = false;
      $("artikelBar").style.width = "100%";
      var s = artikelQuiz.score, n = artikelQuiz.queue.length;
      $("artikelDoneTitle").textContent = s===n ? "Sempurna, Schatz! ♥" : (s>=7 ? "Bagus banget, Liebling! 💙" : "Tetap bangga sama kamu, Schatz ♥");
      $("artikelDoneText").textContent = "Skor artikel kamu " + s + " dari " + n + ", Schatz. Skor terbaikmu " + recordBest("artikel", s) + " dari " + n + " (tersimpan di HP ini). " +
        (s===n ? "der, die, das-nya nempel semua, bangga banget. Paket warnanya sudah jadi milikmu." :
         s>=7 ? "Tinggal sedikit lagi, sayang. Yang tadi ketuker, ingat warna paketnya aja — cream, pink, atau biru muda — terus main ronde baru. Kamu sudah dekat banget." :
         "Dan itu nggak apa-apa sama sekali, der/die/das memang yang paling sering ketuker. Solusinya pelan-pelan aja: baca panduan der · die · das sebentar, ingat warna paketnya, terus coba ronde baru. Aku temenin, nggak usah minder.");
    }
  });
  $("btnArtikelAgain").addEventListener("click", startArtikelQuiz);
  $("btnArtikelGuideFromQuiz").addEventListener("click", openArtikelGuide);
  $("btnArtikelGuideFromDone").addEventListener("click", openArtikelGuide);
  $("btnArtikelQuizFromGuide").addEventListener("click", function(){
    document.querySelector('.tab[data-mode="artikel"]').click();
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("panel-artikel").scrollIntoView({behavior: reduced ? "auto" : "smooth", block: "start"});
  });

  /* ================= SIMULASI: LOGIKA ================= */
  var MODULES = [
    {key:"hoeren",name:"Hören",idName:"Mendengar",mins:20,desc:"15 soal gaya Modellsatz: 6 dialog pendek a/b/c (audio 2 kali), 4 pengumuman Richtig/Falsch (audio cuma 1 kali), 5 pesan telepon a/b/c (2 kali)."},
    {key:"lesen",name:"Lesen",idName:"Membaca",mins:25,desc:"15 soal gaya Modellsatz: 5 Richtig/Falsch dari 2 teks pendek, 5 soal a/b cari informasi di dua situs/iklan, 5 Richtig/Falsch papan tanda & jam buka."},
    {key:"schreiben",name:"Schreiben",idName:"Menulis",mins:20,desc:"Gaya Modellsatz: Teil 1 baca skenario lalu isi 5 kolom formulir yang hilang, Teil 2 tulis pesan ±30 kata dengan 3 poin wajib, sapaan + penutup."},
    {key:"sprechen",name:"Sprechen",idName:"Berbicara",mins:15,desc:"Desain baru: perkenalan + eja nama + nomor telepon, 2 tema tanya-jawab, lalu merumuskan permintaan dan bereaksi. Ucapkan keras-keras ya."}
  ];
  var simScores = { hoeren:null, lesen:null, schreiben:null, sprechen:null };
  if(window.__savedSimScores){
    Object.keys(simScores).forEach(function(k){
      if(typeof window.__savedSimScores[k] === "number") simScores[k] = window.__savedSimScores[k];
    });
  }
  var sim = { key:null, step:0, steps:[], answers:[], plays:{}, checks:{}, timerId:null, secondsLeft:0 };

  function moduleByKey(k){
    for(var i=0;i<MODULES.length;i++) if(MODULES[i].key===k) return MODULES[i];
    return null;
  }
  function fmtScore(n){ return String(n).replace(".", ","); }
  function fmtTime(s){
    var m = Math.floor(s/60), r = s%60;
    return (m<10?"0":"")+m+":"+(r<10?"0":"")+r;
  }
  function startTimer(mins){
    stopTimer();
    sim.secondsLeft = mins*60;
    updateTimer();
    sim.timerId = setInterval(function(){
      if(sim.secondsLeft > 0){ sim.secondsLeft--; updateTimer(); }
      else stopTimer();
    }, 1000);
  }
  function stopTimer(){ if(sim.timerId){ clearInterval(sim.timerId); sim.timerId = null; } }
  function resumeTimer(){
    if(sim.timerId || sim.secondsLeft<=0 || !sim.key) return;
    updateTimer();
    sim.timerId = setInterval(function(){
      if(sim.secondsLeft > 0){ sim.secondsLeft--; updateTimer(); }
      else stopTimer();
    }, 1000);
  }
  function updateTimer(){
    var t = $("simTimer");
    t.textContent = sim.secondsLeft>0 ? fmtTime(sim.secondsLeft) : "Waktu habis";
    t.className = "timer" + (sim.secondsLeft<=60 ? " low" : "");
  }

  function renderSimHome(){
    stopTimer();
    stopSpeaking();
    destroyRecordersIn($("simBody"));
    $("simHome").hidden = false;
    $("simRunner").hidden = true;
    var grid = $("moduleGrid");
    grid.innerHTML = "";
    MODULES.forEach(function(m, i){
      var card = document.createElement("button");
      card.type = "button"; card.className = "module-card";
      var h = document.createElement("h3");
      h.innerHTML = "";
      var dn = document.createElement("span"); dn.className = "de-name"; dn.textContent = (i+1)+". "+m.name;
      h.appendChild(dn);
      h.appendChild(document.createTextNode(" · "+m.idName));
      var p = document.createElement("p"); p.textContent = m.desc;
      var meta = document.createElement("div"); meta.className = "module-meta";
      var pill1 = document.createElement("span"); pill1.className = "pill"; pill1.textContent = m.mins+" menit";
      var pill2 = document.createElement("span"); pill2.className = "pill accent"; pill2.textContent = "Nilai maks 25";
      meta.appendChild(pill1); meta.appendChild(pill2);
      if(simScores[m.key] !== null){
        var pill3 = document.createElement("span"); pill3.className = "pill done";
        pill3.textContent = "✓ Selesai · "+fmtScore(simScores[m.key])+" / 25 — ketuk untuk ulang";
        meta.appendChild(pill3);
      }
      card.appendChild(h); card.appendChild(p); card.appendChild(meta);
      card.addEventListener("click", function(){ startModule(m.key); });
      grid.appendChild(card);
    });
    renderSimResult();
  }

  function renderSimResult(){
    var box = $("simResultBox");
    box.innerHTML = "";
    var doneCount = MODULES.filter(function(m){ return simScores[m.key]!==null; }).length;
    if(!doneCount) return;
    var table = document.createElement("table"); table.className = "result-table";
    var total = 0;
    MODULES.forEach(function(m){
      var tr = document.createElement("tr");
      var td1 = document.createElement("td"); td1.textContent = m.name+" ("+m.idName+")";
      var td2 = document.createElement("td");
      td2.textContent = simScores[m.key]===null ? "belum dikerjakan" : fmtScore(simScores[m.key])+" / 25";
      if(simScores[m.key]!==null) total += simScores[m.key];
      tr.appendChild(td1); tr.appendChild(td2); table.appendChild(tr);
    });
    if(doneCount === 4){
      var trT = document.createElement("tr"); trT.className = "total";
      var tdT1 = document.createElement("td"); tdT1.textContent = "Total nilai";
      var tdT2 = document.createElement("td"); tdT2.textContent = fmtScore(Math.round(total*10)/10)+" / 100";
      trT.appendChild(tdT1); trT.appendChild(tdT2); table.appendChild(trT);
    }
    box.appendChild(table);
    if(doneCount === 4){
      var pass = total >= 60;
      var v = document.createElement("div");
      v.className = "verdict " + (pass ? "pass" : "fail");
      var b = document.createElement("b");
      b.textContent = pass ? "Bestanden! Kamu lulus simulasi A1 🎉" : "Belum lulus — tapi sudah dekat.";
      var p = document.createElement("p"); p.style.margin = "0";
      p.textContent = pass
        ? "Nilai "+fmtScore(Math.round(total*10)/10)+" dari 100, di atas batas lulus 60. Pertahankan dengan mengulang modul yang nilainya paling kecil, lalu coba simulasi lagi minggu depan biar makin mantap."
        : "Nilai "+fmtScore(Math.round(total*10)/10)+" dari 100, batas lulusnya 60. Lihat modul mana yang paling kecil, balik ke bab kartunya, lalu ulang modul itu saja dulu. Pelan-pelan, pasti bisa.";
      v.appendChild(b); v.appendChild(p);
      box.appendChild(v);
    } else {
      var hint = document.createElement("p"); hint.className = "hint-line";
      hint.textContent = "Selesaikan keempat modul untuk melihat total nilai dan status lulusmu (batas lulus 60 dari 100).";
      box.appendChild(hint);
    }
  }

  $("btnSimReset").addEventListener("click", function(){
    MODULES.forEach(function(m){ simScores[m.key] = null; });
    saveProgress();
    renderSimHome();
  });
  $("btnSimQuit").addEventListener("click", renderSimHome);

  function startModule(key){
    var m = moduleByKey(key);
    sim.key = key; sim.step = 0; sim.answers = []; sim.plays = {}; sim.checks = {};
    sim.formValues = {}; sim.msgValue = ""; sim.speakData = {};
    if(key==="hoeren") sim.steps = SIM_HOEREN.map(function(q,i){ return {type:"mcq", q:q, idx:i}; });
    if(key==="lesen") sim.steps = SIM_LESEN.map(function(q,i){ return {type:"mcq", q:q, idx:i}; });
    if(key==="schreiben") sim.steps = [{type:"form"},{type:"msg"}];
    if(key==="sprechen"){
      sim.steps = [];
      SIM_SPRECHEN.teil1.forEach(function(t,i){ sim.steps.push({type:"speak1", item:t, idx:i}); });
      shuffleArr(SIM_SPRECHEN.teil2).slice(0,2).forEach(function(t, n){ sim.steps.push({type:"speak2", item:t, idx:SIM_SPRECHEN.teil2.indexOf(t), themaNo:n+1}); });
      shuffleArr(SIM_SPRECHEN.teil3).slice(0,4).forEach(function(t){ sim.steps.push({type:"speak3", item:t, idx:SIM_SPRECHEN.teil3.indexOf(t)}); });
    }
    $("simHome").hidden = true;
    $("simRunner").hidden = false;
    $("simTitle").textContent = m.name+" · "+m.idName;
    startTimer(m.mins);
    renderSimStep();
    $("simRunner").scrollIntoView({block:"start"});
  }

  function simProgress(){
    $("simBar").style.width = (sim.step/sim.steps.length*100) + "%";
  }
  function setNext(label, enabled, handler){
    var btn = $("btnSimNext");
    btn.hidden = false;
    btn.textContent = label;
    btn.disabled = !enabled;
    btn.onclick = handler;
  }
  function labelEl(text){
    var p = document.createElement("p"); p.className = "q-label"; p.textContent = text; return p;
  }
  function textEl(text, cls){
    var p = document.createElement("p"); p.className = cls || ""; p.textContent = text; return p;
  }

  function renderSimStep(){
    simProgress();
    stopSpeaking();
    showAudioStatus("");
    var body = $("simBody");
    destroyRecordersIn(body);
    body.innerHTML = "";
    var step = sim.steps[sim.step];
    var isLast = sim.step === sim.steps.length-1;
    if(step.type==="mcq") renderMcq(body, step, isLast);
    else if(step.type==="form") renderForm(body);
    else if(step.type==="msg") renderMsg(body);
    else if(step.type==="speak1") renderSpeak1(body, step, isLast);
    else if(step.type==="speak2") renderSpeak2(body, step, isLast);
    else if(step.type==="speak3") renderSpeak3(body, step, isLast);
  }
  function advance(){
    if(sim.step < sim.steps.length-1){ sim.step++; renderSimStep(); }
    else finishModule();
  }

  function renderMcq(body, step, isLast){
    var q = step.q;
    body.appendChild(labelEl(q.teil+" — Soal "+(sim.step+1)+" dari "+sim.steps.length));
    if(sim.key==="hoeren"){
      var maxPlays = q.plays || 2;
      var row = document.createElement("div"); row.className = "audio-row";
      var plays = sim.plays[step.idx] || 0;
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "nav-btn accent";
      btn.textContent = plays===0 ? "▶ Putar audio" : "▶ Putar lagi ("+plays+"/"+maxPlays+")";
      btn.disabled = plays >= maxPlays;
      if(plays >= maxPlays) btn.textContent = maxPlays===1 ? "Audio sudah diputar 1 kali" : "Audio sudah diputar 2 kali";
      btn.addEventListener("click", function(){
        var hn0 = String(step.idx + 1); if(hn0.length < 2) hn0 = "0" + hn0;
        if(playingSrc === "assets/audio/hoeren-" + hn0 + ".mp3" && voicePlayer && !voicePlayer.paused) return;
        sim.plays[step.idx] = (sim.plays[step.idx]||0) + 1;
        var n = sim.plays[step.idx];
        btn.textContent = n >= maxPlays ? (maxPlays===1 ? "Audio sudah diputar 1 kali" : "Audio sudah diputar 2 kali") : "▶ Putar lagi ("+n+"/"+maxPlays+")";
        btn.disabled = n >= maxPlays;
        var hn = String(step.idx + 1); if(hn.length < 2) hn = "0" + hn;
        playVoice("assets/audio/hoeren-" + hn + ".mp3", null, function(){
          sim.plays[step.idx] = Math.max(0, (sim.plays[step.idx] || 1) - 1);
          var m = sim.plays[step.idx];
          btn.disabled = false;
          btn.textContent = m === 0 ? "▶ Putar audio" : "▶ Putar lagi (" + m + "/"+maxPlays+")";
        });
      });
      var hint = document.createElement("span"); hint.className = "hint-line"; hint.style.margin = "0";
      hint.textContent = maxPlays===1
        ? "Pengumuman ini cuma diputar 1 kali, seperti ujian aslinya — dengarkan baik-baik ya, Schatz."
        : "Dengarkan baik-baik. Audio ini boleh diputar 2 kali.";
      row.appendChild(btn); row.appendChild(hint);
      body.appendChild(row);
    } else {
      var t = document.createElement("div"); t.className = "sim-text"; t.textContent = q.text;
      body.appendChild(t);
    }
    body.appendChild(textEl(q.q, "q-text sans"));
    var shortOpts = q.opts.length===2 && q.opts.every(function(o){ return o.length <= 14; });
    var box = document.createElement("div"); box.className = "options " + (shortOpts ? "two-col" : "single-col");
    var letters = (q.opts[0]==="Richtig" && q.opts[1]==="Falsch") ? ["R","F"] : ["a","b","c"];
    q.opts.forEach(function(opt, i){
      var b = document.createElement("button");
      b.type = "button"; b.className = "option";
      if(sim.answers[step.idx] === i) b.classList.add("selected");
      var s = document.createElement("span"); s.className = "letter"; s.textContent = letters[i];
      b.appendChild(s);
      b.appendChild(document.createTextNode(opt));
      b.addEventListener("click", function(){
        sim.answers[step.idx] = i;
        Array.prototype.forEach.call(box.children, function(x){ x.classList.remove("selected"); });
        b.classList.add("selected");
        setNext(isLast ? "Selesai — lihat nilai →" : "Soal berikutnya →", true, advance);
      });
      box.appendChild(b);
    });
    body.appendChild(box);
    setNext(isLast ? "Selesai — lihat nilai →" : "Soal berikutnya →",
      sim.answers[step.idx] !== undefined, advance);
  }
  function renderForm(body){
    body.appendChild(labelEl("Schreiben "+SIM_SCHREIBEN.formTitle));
    body.appendChild(textEl(SIM_SCHREIBEN.formIntro, "sub"));
    var grid = document.createElement("div"); grid.className = "form-grid";
    SIM_SCHREIBEN.fields.forEach(function(f, i){
      var wrap = document.createElement("div"); wrap.className = "field";
      var lab = document.createElement("label");
      lab.textContent = f.label+" ";
      var small = document.createElement("small"); small.textContent = "("+f.hint+")";
      lab.appendChild(small);
      var input = document.createElement("input");
      input.type = "text"; input.autocomplete = "off"; input.spellcheck = false;
      input.value = sim.formValues[i] || "";
      input.setAttribute("aria-label", f.label);
      input.addEventListener("input", function(){ sim.formValues[i] = input.value; });
      wrap.appendChild(lab); wrap.appendChild(input);
      grid.appendChild(wrap);
    });
    body.appendChild(grid);
    body.appendChild(textEl("Lima kolom ini nilainya maks 10. Baca skenarionya pelan-pelan — semua jawabannya ada di cerita, tinggal disimpulkan. Ejaan nama, tanggal, dan email harus tepat ya, Schatz.", "hint-line"));
    setNext("Lanjut ke Teil 2 →", true, advance);
  }

  function renderMsg(body){
    body.appendChild(labelEl("Schreiben "+SIM_SCHREIBEN.msgTitle));
    body.appendChild(textEl(SIM_SCHREIBEN.msgIntro, "sub"));
    var ul = document.createElement("div"); ul.className = "sim-text";
    ul.textContent = SIM_SCHREIBEN.points.map(function(p,i){ return (i+1)+". "+p; }).join("\n");
    body.appendChild(ul);
    var field = document.createElement("div"); field.className = "field";
    var lab = document.createElement("label"); lab.textContent = "Pesanmu untuk Sarah (bahasa Jerman)";
    var ta = document.createElement("textarea");
    ta.value = sim.msgValue || "";
    ta.placeholder = "Liebe Sarah, …";
    ta.setAttribute("aria-label", "Pesan untuk Sarah");
    var wc = document.createElement("p"); wc.className = "word-count";
    function upd(){
      sim.msgValue = ta.value;
      var n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      wc.textContent = n+" kata (target sekitar 30 kata)" +
        (n < 15 ? " — tulis dulu minimal 15 kata, baru contoh jawabannya bisa dibuka." : "");
      if(revealBtn) revealBtn.disabled = n < 15;
    }
    ta.addEventListener("input", upd);
    field.appendChild(lab); field.appendChild(ta);
    body.appendChild(field); body.appendChild(wc); upd();
    var revealBtn = document.createElement("button");
    revealBtn.type = "button"; revealBtn.className = "chip-btn";
    revealBtn.textContent = "Sudah menulis? Nilai otomatis + lihat contoh";
    revealBtn.disabled = (ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0) < 15;
    var revealBox = document.createElement("div");
    revealBtn.addEventListener("click", function(){
      if(revealBtn.disabled) return;
      revealBtn.hidden = true;
      var fb = document.createElement("div");
      fb.className = "feedback show info";
      var b = document.createElement("b"); b.textContent = "Contoh jawaban (bandingkan dengan tulisanmu):";
      var p = document.createElement("p"); p.textContent = SIM_SCHREIBEN.model;
      fb.appendChild(b); fb.appendChild(p);
      revealBox.appendChild(fb);
      var auto = gradeSchreibenMsg(sim.msgValue);
      revealBox.appendChild(labelEl("Nilai otomatis pesanmu: "+fmtScore(auto.score)+" / 15"));
      auto.parts.forEach(function(part){
        var line = document.createElement("p"); line.className = "hint-line";
        line.textContent = (part.ok ? "✓ " : "✗ ") + part.label + " — " + fmtScore(part.score) + "/" + fmtScore(part.max) + (part.tip ? " · " + part.tip : "");
        revealBox.appendChild(line);
      });
      revealBox.appendChild(textEl("Kalau kamu mengubah pesan setelah ini, nilai akhir dihitung ulang otomatis dari tulisan terakhirmu.", "hint-line"));
      setNext("Selesai — lihat nilai Schreiben →", true, advance);
    });
    var row = document.createElement("div"); row.className = "audio-row"; row.style.marginTop = "16px";
    row.appendChild(revealBtn);
    body.appendChild(row); body.appendChild(revealBox);
    setNext("Nilai otomatis dulu →", false, advance);
  }

  function modelReveal(body, modelText, listenSrc){
    var row = document.createElement("div"); row.className = "audio-row";
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "chip-btn";
    btn.textContent = "Sudah bicara? Lihat contoh jawaban";
    var box = document.createElement("div");
    btn.addEventListener("click", function(){
      btn.hidden = true;
      var fb = document.createElement("div");
      fb.className = "feedback show info";
      var b = document.createElement("b"); b.textContent = "Contoh jawaban:";
      var p = document.createElement("p"); p.textContent = modelText;
      fb.appendChild(b); fb.appendChild(p);
      box.appendChild(fb);
      if(listenSrc){
        var lb = document.createElement("button");
        lb.type = "button"; lb.className = "chip-btn"; lb.style.marginTop = "12px";
        lb.textContent = "▶ Dengarkan contohnya";
        lb.addEventListener("click", function(){ playVoice(listenSrc, lb); });
        box.appendChild(lb);
      }
    });
    row.appendChild(btn);
    body.appendChild(row); body.appendChild(box);
  }

  function speakRecorder(body, filename){
    var wrap = document.createElement("div"); wrap.className = "vn-inline";
    var h = document.createElement("h3"); h.textContent = "Rekam VN jawabanmu";
    var sub = document.createElement("p"); sub.className = "sub";
    sub.textContent = "Rekam jawabanmu seperti VN. Nilai Sprechen dihitung otomatis dari transkrip yang dibuat di HP kamu sendiri, jadi ucapkan keras dan jelas. Tanpa rekaman/transkrip, bagian ini nilainya 0.";
    var stepIndex = sim.step;
    wrap.appendChild(h); wrap.appendChild(sub);
    wrap.appendChild(createRecorder({filename: filename, onTranscript:function(cands, secs){
      sim.speakData[stepIndex] = {candidates:cands || [], secs:secs || 0};
    }}));
    body.appendChild(wrap);
  }
  function renderSpeak1(body, step, isLast){
    body.appendChild(labelEl("Sprechen Teil 1 · Perkenalan diri — "+(step.idx+1)+" dari 3"));
    body.appendChild(textEl(step.item.prompt, "q-text sans"));
    body.appendChild(textEl(step.item.id+" Ucapkan keras-keras seolah penguji di depanmu, jangan dibaca dari contoh dulu.", "sub"));
    speakRecorder(body, "vn-sprechen-teil1-" + (step.idx+1));
    modelReveal(body, step.item.model, step.idx===0 ? "assets/audio/sprechen-t1-1.mp3" : null);
    setNext(isLast ? "Selesai →" : "Berikutnya →", true, advance);
  }
  function renderSpeak2(body, step, isLast){
    body.appendChild(labelEl("Sprechen Teil 2 · Thema "+(step.themaNo||1)+" dari 2 — tanya lalu jawab"));
    var card = document.createElement("div"); card.className = "speak-card";
    var th = document.createElement("p"); th.className = "thema"; th.textContent = "Thema: "+step.item.thema;
    var w = document.createElement("p"); w.className = "word"; w.textContent = step.item.word;
    var wid = document.createElement("p"); wid.className = "word-id"; wid.textContent = step.item.wordId;
    card.appendChild(th); card.appendChild(w); card.appendChild(wid);
    body.appendChild(card);
    body.appendChild(textEl(step.item.id+" Di desain baru, dalam satu tema kamu bertanya lalu menjawab. Buat pertanyaanmu sendiri dari kata di kartu, ucapkan, lalu langsung jawab pertanyaan contohnya — satu rekaman saja.", "sub"));
    speakRecorder(body, "vn-sprechen-" + slugify(step.item.word));
    modelReveal(body, "Pertanyaan: "+step.item.ask+"\nJawaban: "+step.item.answer, "assets/audio/sprechen-t2-"+(step.idx+1)+".mp3");
    setNext(isLast ? "Selesai →" : "Thema berikutnya →", true, advance);
  }
  function renderSpeak3(body, step, isLast){
    body.appendChild(labelEl("Sprechen Teil 3 · Merumuskan permintaan & bereaksi"));
    var card3 = document.createElement("div"); card3.className = "speak-card";
    var mk = document.createElement("p"); mk.className = "word"; mk.textContent = step.item.mark || "!";
    var mkId = document.createElement("p"); mkId.className = "word-id";
    mkId.textContent = step.item.mark==="?" ? "tanda ? = buat pertanyaan" : "tanda ! = buat permintaan sopan";
    card3.appendChild(mk); card3.appendChild(mkId);
    body.appendChild(card3);
    body.appendChild(textEl(step.item.situation, "q-text sans"));
    body.appendChild(textEl(step.item.mark==="?"
      ? "Ucapkan pertanyaanmu keras-keras, pakai Entschuldigung biar sopan. Lalu bereaksi juga seolah pasanganmu sudah menjawab, misalnya ucapkan terima kasih."
      : "Ucapkan permintaanmu keras-keras. Pakai Entschuldigung dan bitte biar sopan, lalu bereaksi seolah pasanganmu membantu, misalnya ucapkan terima kasih.", "sub"));
    speakRecorder(body, "vn-sprechen-teil3");
    modelReveal(body, "Kamu: "+step.item.model+"\nPasangan: "+step.item.react, "assets/audio/sprechen-t3-"+(step.idx+1)+".mp3");
    setNext(isLast ? "Selesai →" : "Situasi berikutnya →", true, advance);
  }

  /* ===== Nilai otomatis Schreiben Teil 2 & Sprechen =====
     Heuristik lokal (tanpa server/API): Schreiben dicek dari isi
     wajib, sapaan/penutup, panjang, dan kosakata Jerman; Sprechen
     dari transkrip pengenal suara browser. Ini penilaian latihan,
     bukan pengganti penguji manusia Goethe. */
  function autoNorm(text){
    return " " + normWords(text).join(" ") + " ";
  }
  function hasAny(norm, words){
    return words.some(function(w){ return norm.indexOf(" " + w + " ") > -1 || norm.indexOf(" " + w) > -1; });
  }
  function gradeSchreibenMsg(text){
    var raw = String(text || "");
    var words = raw.trim() ? raw.trim().split(/\s+/) : [];
    var n = words.length;
    var norm = autoNorm(raw);
    var parts = [];
    function add(label, score, max, tip){ parts.push({label:label, score:Math.round(score*10)/10, max:max, ok:score>=max*0.99, tip:tip||""}); }
    var greet = hasAny(norm,["liebe","lieber","hallo","guten"]) && norm.indexOf("sarah") > -1;
    add("Sapaan untuk Sarah", greet ? 1.5 : (norm.indexOf("sarah")>-1 ? 0.5 : 0), 1.5, greet ? "" : "Mulai misalnya: Liebe Sarah,");
    var thanks = hasAny(norm,["danke","dank","einladung","eingeladen"]);
    add("Terima kasih atas undangan", thanks ? 3 : 0, 3, thanks ? "" : "Tambahkan: Vielen Dank für deine Einladung!");
    var time = (norm.indexOf("19")>-1 || norm.indexOf("neunzehn")>-1) && hasAny(norm,["komme","kommen","samstag","uhr","gern"]);
    var timePart = time ? 3 : ((norm.indexOf("19")>-1 || norm.indexOf("neunzehn")>-1 || hasAny(norm,["samstag"])) ? 1.5 : 0);
    add("Bisa datang Sabtu jam 19.00", timePart, 3, time ? "" : "Tulis misalnya: Ich komme gern am Samstag um 19 Uhr.");
    var ask = (raw.indexOf("?")>-1) && hasAny(norm,["mitbringen","bringen","kuchen","getraenke","getranke","soll"]);
    var askPart = ask ? 3 : (hasAny(norm,["mitbringen","kuchen","getraenke"]) ? 1.5 : 0);
    add("Tanya perlu bawa apa", askPart, 3, ask ? "" : "Tanya misalnya: Soll ich etwas mitbringen?");
    var close = hasAny(norm,["gruesse","grusse","gruess","bis","liebe"]) && norm.indexOf("sari") > -1;
    add("Penutup + nama", close ? 1.5 : (norm.indexOf("sari")>-1 ? 0.5 : 0), 1.5, close ? "" : "Tutup misalnya: Viele Grüße, Sari");
    var lenScore = (n>=25 && n<=40) ? 1.5 : (n>=18 && n<=50) ? 1 : (n>=12 ? 0.5 : 0);
    add("Panjang sekitar 30 kata ("+n+" kata)", lenScore, 1.5, lenScore>=1.5 ? "" : "Target 25–40 kata.");
    var germanHits = ["ich","und","am","um","zu","dir","bitte","gern","viele","dank","fuer","deine","etwas","vielleicht","schreib","mir"].filter(function(w){ return norm.indexOf(" "+w+" ")>-1; }).length;
    var sentences = (raw.match(/[.!?]/g) || []).length;
    var clearScore = Math.min(1.5, germanHits/8*1 + Math.min(sentences,3)/3*0.5);
    add("Bahasa Jerman bisa dipahami", clearScore, 1.5, clearScore>=1.2 ? "" : "Pakai kalimat Jerman sederhana dan tanda titik.");
    var total = parts.reduce(function(a,p){ return a+p.score; },0);
    return {score:Math.round(Math.min(15,total)*10)/10, parts:parts, words:n};
  }
  var SPEAK_KEYS = {
    teil2:[["fruehstueck","fruehstuecke","brot","kaese","kaffee"],["supermarkt","kaufen","kaufe","markt","obst"],["wohnung","wohne","wohnen","klein","gemuetlich"],["geschwister","eltern","einzelkind","familie"],["ferien","meer","schwimme","freunde","fahre"]],
    teil3:[["stift","vergessen","hast"],["rechnung","zahlen","moechten"],["verstehe","wiederholen","langsam","koennen"],["buch","leihen","brauche","wochenende"],["zug","berlin","wann","faehrt","gleis"],["fenster","schliessen","kalt","kannst"]]
  };
  function gradeSpeakStep(step, data){
    var cands = (data && data.candidates && data.candidates.length) ? data.candidates : [""];
    var best = null;
    cands.forEach(function(cand){
      var norm = autoNorm(cand);
      var wc = normWords(cand).length;
      var score = 0, max = 2, note = "";
      if(step.type==="speak1" && step.idx===0){
        max = 3;
        var groups = [
          ["heiße/heisse", hasAny(norm,["heisse","heise"])],
          ["umur (Jahre alt)", norm.indexOf("jahre")>-1 && norm.indexOf("alt")>-1],
          ["negara (komme aus)", norm.indexOf("komme aus")>-1],
          ["tempat tinggal (wohne)", hasAny(norm,["wohne","wohnen"])],
          ["bahasa (spreche)", hasAny(norm,["spreche","sprichst","indonesisch","deutsch"])],
          ["studi/pekerjaan", hasAny(norm,["studiert","arbeit","beruf","wirtschaft","informatik","buero"])],
          ["hobi", hasAny(norm,["freizeit","gern","musik","kaffee","hobby","lese","sport"])]
        ];
        var hit = groups.filter(function(g){ return g[1]; });
        score = hit.length/groups.length*max;
        note = hit.length+"/"+groups.length+" isi perkenalan tertangkap" + (hit.length<groups.length ? "; belum: "+groups.filter(function(g){return !g[1];}).map(function(g){return g[0];}).join(", ") : "");
      } else if(step.type==="speak1" && step.idx===1){
        max = 3;
        var letters = normWords(cand).join("").replace(/[^a-z]/g,"");
        var target = "wulandari", ti = 0;
        for(var i=0;i<letters.length && ti<target.length;i++) if(letters[i]===target[ti]) ti++;
        if(letters.indexOf(target)>-1) ti = target.length;
        score = ti/target.length*max;
        note = ti+"/"+target.length+" huruf ejaan Wulandari tertangkap berurutan";
      } else if(step.type==="speak1" && step.idx===2){
        max = 3;
        var digitWords = ["null","eins","ein","sieben","zwei","drei","vier","fuenf","sechs","acht","neun"];
        var found = normWords(cand).filter(function(w){ return digitWords.indexOf(w)>-1 || /^\d+$/.test(w); }).length;
        score = Math.min(1, found/11)*max;
        note = Math.min(found,11)+"/11 angka nomor telepon tertangkap";
      } else if(step.type==="speak2"){
        max = 4;
        var q = hasAny(norm,["was","wo","wie","wann","wohin","wer","welche","haben"]);
        var keys = SPEAK_KEYS.teil2[step.idx] || [];
        var kh = keys.filter(function(k){ return norm.indexOf(k)>-1; }).length;
        score = (q?1.4:0) + Math.min(1.6, kh/2*1.6) + (wc>=10?1:(wc>=6?0.5:0));
        note = (q?"kata tanya ada":"kata tanya belum tertangkap")+", "+kh+" kata kunci nyambung, "+wc+" kata";
      } else if(step.type==="speak3"){
        max = 2;
        var polite = hasAny(norm,["bitte","entschuldigung","kannst","koennen","koennten","darf"]);
        var keys3 = SPEAK_KEYS.teil3[step.idx] || [];
        var kh3 = keys3.filter(function(k){ return norm.indexOf(k)>-1; }).length;
        score = (polite?0.7:0) + Math.min(0.8, kh3/2*0.8) + (wc>=5?0.5:(wc>=3?0.25:0));
        note = (polite?"sopan (bitte/Entschuldigung)":"belum ada bitte/Entschuldigung")+", "+kh3+" kata kunci situasi, "+wc+" kata";
      }
      score = Math.round(Math.min(max,score)*10)/10;
      if(!best || score > best.score) best = {score:score, max:max, note:note, heard:cand};
    });
    return best;
  }
  function speakStepLabel(step){
    if(step.type==="speak1") return "Teil 1 · "+["Perkenalan diri","Eja nama keluarga","Nomor telepon"][step.idx];
    if(step.type==="speak2") return "Teil 2 · Thema "+step.item.thema+" ("+step.item.word+")";
    return "Teil 3 · "+step.item.situation;
  }

  /* Formulir Schreiben dinilai dari data lengkapnya, bukan potongan:
     tanggal lahir harus tanggal+bulan+tahun, kode pos harus ikut,
     nomor telepon harus utuh, email harus persis. */
  function fieldOk(f, value){
    var compact = String(value || "").toLowerCase().replace(/[^a-z0-9@.]/g, "");
    if(f.stripDots) compact = compact.replace(/\./g, "");
    if(f.exact) return f.exact.indexOf(compact) !== -1;
    return (f.expect || []).some(function(tokens){
      return tokens.every(function(t){ return compact.indexOf(t) !== -1; });
    });
  }
  function finishModule(){
    stopTimer();
    stopSpeaking();
    $("simBar").style.width = "100%";
    var body = $("simBody");
    destroyRecordersIn(body);
    body.innerHTML = "";
    var m = moduleByKey(sim.key);
    var score = 0, detail = "";
    if(sim.key==="hoeren" || sim.key==="lesen"){
      var qs = sim.key==="hoeren" ? SIM_HOEREN : SIM_LESEN;
      var correct = 0;
      qs.forEach(function(q,i){ if(sim.answers[i]===q.a) correct++; });
      score = Math.round(correct/qs.length*25*10)/10;
      detail = "Benar "+correct+" dari "+qs.length+" soal.";
      body.appendChild(labelEl(m.name+" selesai"));
      var big = textEl(fmtScore(score)+" / 25", "q-text");
      body.appendChild(big);
      body.appendChild(textEl(detail+" Cek pembahasan tiap soal di bawah, terutama yang salah — di situ pelajarannya.", "sub"));
      qs.forEach(function(q,i){
        var ok = sim.answers[i]===q.a;
        var fb = document.createElement("div");
        fb.className = "feedback show " + (ok ? "ok" : "no");
        fb.style.marginTop = "10px";
        var b = document.createElement("b");
        b.textContent = (ok ? "✓ Benar, Schatz ♥ — " : "✗ Belum benar, Schatz ♥ — ")+"Soal "+(i+1)+": "+q.q;
        var p = document.createElement("p");
        p.textContent = "Jawaban benar: "+q.opts[q.a]+". "+q.ex +
          (sim.key==="hoeren" ? "\nTranskrip audio: “"+q.audio+"”" : "");
        fb.appendChild(b); fb.appendChild(p);
        body.appendChild(fb);
      });
    } else if(sim.key==="schreiben"){
      var formOk = 0;
      SIM_SCHREIBEN.fields.forEach(function(f,i){
        if(fieldOk(f, sim.formValues[i])) formOk++;
      });
      var msgGrade = gradeSchreibenMsg(sim.msgValue);
      score = Math.round((formOk/SIM_SCHREIBEN.fields.length*10 + msgGrade.score)*10)/10;
      body.appendChild(labelEl("Schreiben selesai"));
      body.appendChild(textEl(fmtScore(score)+" / 25", "q-text"));
      body.appendChild(textEl("Dinilai otomatis: formulir "+formOk+" dari "+SIM_SCHREIBEN.fields.length+" kolom yang hilang tepat (maks 10), pesan "+fmtScore(msgGrade.score)+" dari 15, total maks 25. Rinciannya di bawah, Schatz.", "sub"));
      msgGrade.parts.forEach(function(part){
        var fb2 = document.createElement("div");
        fb2.className = "feedback show " + (part.ok ? "ok" : "no");
        fb2.style.marginTop = "10px";
        var b2 = document.createElement("b");
        b2.textContent = (part.ok ? "✓ " : "✗ ") + part.label + " — " + fmtScore(part.score) + "/" + fmtScore(part.max);
        fb2.appendChild(b2);
        if(part.tip){ var p2 = document.createElement("p"); p2.textContent = "Solusinya, Schatz: " + part.tip; fb2.appendChild(p2); }
        body.appendChild(fb2);
      });
      var modelFb = document.createElement("div");
      modelFb.className = "feedback show info"; modelFb.style.marginTop = "10px";
      var mb = document.createElement("b"); mb.textContent = "Contoh jawaban:";
      var mp = document.createElement("p"); mp.textContent = SIM_SCHREIBEN.model;
      modelFb.appendChild(mb); modelFb.appendChild(mp); body.appendChild(modelFb);
      SIM_SCHREIBEN.fields.forEach(function(f,i){
        var ok = fieldOk(f, sim.formValues[i]);
        var fb = document.createElement("div");
        fb.className = "feedback show " + (ok ? "ok" : "no");
        fb.style.marginTop = "10px";
        var b = document.createElement("b");
        b.textContent = (ok ? "✓ " : "✗ ")+f.label+" ("+f.hint+")";
        var p = document.createElement("p");
        p.textContent = "Kamu menulis: “"+(sim.formValues[i]||"— kosong —")+"”" +
          (ok ? "" : "\nSeharusnya: "+f.answer);
        fb.appendChild(b); fb.appendChild(p);
        body.appendChild(fb);
      });
    } else if(sim.key==="sprechen"){
      var speakParts = sim.steps.map(function(step, i){ return {step:step, grade:gradeSpeakStep(step, sim.speakData[i])}; });
      score = Math.round(speakParts.reduce(function(a,x){ return a+x.grade.score; },0)*10)/10;
      body.appendChild(labelEl("Sprechen selesai"));
      body.appendChild(textEl(fmtScore(score)+" / 25", "q-text"));
      body.appendChild(textEl("Dinilai otomatis dari transkrip VN tiap bagian (Teil 1 maks 9, Teil 2 maks 8, Teil 3 maks 8). Bagian tanpa rekaman/transkrip nilainya 0. Ini nilai latihan dari mesin, bukan penguji manusia — di ujian asli kamu berpasangan dan dinilai dua penguji.", "sub"));
      speakParts.forEach(function(x){
        var fb = document.createElement("div");
        fb.className = "feedback show " + (x.grade.score >= x.grade.max*0.7 ? "ok" : "no");
        fb.style.marginTop = "10px";
        var b = document.createElement("b");
        b.textContent = speakStepLabel(x.step) + " — " + fmtScore(x.grade.score) + "/" + fmtScore(x.grade.max);
        var p = document.createElement("p");
        p.textContent = x.grade.note + (x.grade.heard ? "\nYang terdengar: “"+x.grade.heard+"”" : "\nBelum ada transkrip — rekam VN-nya dan tunggu transkrip di HP selesai supaya bisa dinilai otomatis.");
        fb.appendChild(b); fb.appendChild(p);
        body.appendChild(fb);
      });
    }
    simScores[sim.key] = score;
    saveProgress();
    var nextModule = null;
    for(var i=0;i<MODULES.length;i++){
      if(MODULES[i].key===sim.key && i<MODULES.length-1) nextModule = MODULES[i+1];
    }
    setNext(nextModule ? "Lanjut ke "+nextModule.name+" →" : "Lihat hasil akhir →", true, function(){
      if(nextModule) startModule(nextModule.key);
      else renderSimHome();
    });
    body.scrollIntoView({block:"start"});
  }


  /* ===== Kucing penyemangat ===== */
  var catPhrases = [
    "Miau! Semangat belajar!",
    "Du schaffst das! Kamu bisa!",
    "Satu kartu lagi, yuk!",
    "Pelan-pelan, yang penting jalan.",
    "Gut gemacht! Kerja bagus!",
    "Baca keras-keras ya, biar nempel!",
    "Weiter so! Terus begitu!"
  ];
  var catIdx = 0;
  function catCheer(text){
    var bubble = $("catBubble"), btn = $("catBtn");
    if(!bubble || !btn) return;
    if(text) bubble.textContent = text;
    btn.classList.remove("celebrate");
    void btn.offsetWidth;
    btn.classList.add("celebrate");
  }
  if($("catBtn")){
    $("catBtn").addEventListener("click", function(){
      catIdx = (catIdx + 1) % catPhrases.length;
      catCheer(catPhrases[catIdx]);
    });
  }

  /* ===== Mode Light (cream) / Dark (navy) ===== */
  var themeChosen = false;
  try {
    var savedThemeChoice = window.localStorage.getItem("flashcard-bahasa-jerman-theme");
    if(savedThemeChoice === "dark" || savedThemeChoice === "light") themeChosen = true;
  } catch(e){}
  function applyTheme(t){
    document.documentElement.setAttribute("data-theme", t);
    var meta = document.getElementById("themeColorMeta");
    if(meta) meta.setAttribute("content", t === "dark" ? "#071831" : "#eef3fa");
    var btns = document.querySelectorAll("[data-set-theme]");
    for(var i=0;i<btns.length;i++){
      btns[i].setAttribute("aria-pressed", btns[i].getAttribute("data-set-theme") === t ? "true" : "false");
    }
  }
  (function(){
    var btns = document.querySelectorAll("[data-set-theme]");
    for(var i=0;i<btns.length;i++){
      btns[i].addEventListener("click", function(){
        themeChosen = true;
        var chosenTheme = this.getAttribute("data-set-theme");
        try { window.localStorage.setItem("flashcard-bahasa-jerman-theme", chosenTheme); } catch(e){}
        applyTheme(chosenTheme);
      });
    }
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");
    if(window.matchMedia){
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onSystemChange = function(e){ if(!themeChosen) applyTheme(e.matches ? "dark" : "light"); };
      if(mq.addEventListener) mq.addEventListener("change", onSystemChange);
      else if(mq.addListener) mq.addListener(onSystemChange);
    }
  })();

  /* ===== Sambutan pembuka ===== */
  (function(){
    var welcome = $("welcome"), btn = $("welcomeBtn");
    if(!welcome || !btn) return;
    document.body.style.overflow = "hidden";
    try { btn.focus({preventScroll:true}); } catch(e){ btn.focus(); }
    function closeWelcome(){
      welcome.classList.add("hide");
      document.body.style.overflow = "";
      setTimeout(function(){ if(welcome.parentNode) welcome.parentNode.removeChild(welcome); }, 500);
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e){
      if(e.target && e.target.closest && e.target.closest("[data-set-theme]")) return;
      if(e.key === "Escape" || e.key === "Enter") closeWelcome();
    }
    btn.addEventListener("click", closeWelcome);
    welcome.addEventListener("click", function(e){ if(e.target === welcome) closeWelcome(); });
    document.addEventListener("keydown", onKey);
  })();

  (function syncRestoredUI(){
    var sel = $("babSelect");
    if(sel) sel.value = String(babFilter);
    document.querySelectorAll(".filter button").forEach(function(b){
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === filter ? "true" : "false");
    });
    if(mode !== "kalimat"){
      var tab = document.querySelector('.tab[data-mode="' + mode + '"]');
      if(tab){ tab.click(); return; }
    }
    renderDeck();
  })();
})();
