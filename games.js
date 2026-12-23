// Oyun ve etkinlik önerileri
// Alanlar: [tür ("o" oyun, "e" etkinlik), ad, en az kişi, en çok kişi, açıklama]
var GAMES=[
["o","Tabu",4,12,"Yasaklı kelimeleri söylemeden takımına kelimeyi tahmin ettir."],
["o","Mafya",6,16,"Köylüler ve mafya arasında rollü, tartışmalı bir oyun."],
["o","Dedektif",5,12,"Biri katil, diğerleri kimin olduğunu bulmaya çalışır."],
["o","Pantomim",4,14,"Konuşmadan, sadece hareketle kelimeyi anlat."],
["o","Sessiz Sinema",4,14,"Film veya dizi adını sadece mimiklerle anlat."],
["o","Kim Olduğunu Tahmin Et",3,10,"Alnındaki kişiyi evet/hayır sorularıyla bul."],
["o","Doğruluk mu Cesaret mi",3,12,"Doğruyu söyle ya da verilen görevi yap."],
["o","Kelime Zinciri",2,10,"Önceki kelimenin son harfiyle yeni kelime söyle."],
["o","Uno",2,10,"Elindeki kartları ilk bitiren kazanır."],
["o","Okey",4,4,"Taşlarla seri ve çift dizip eli ilk bitiren kazanır."],
["o","Aklımdaki Sayı",2,12,"Birinin tuttuğu sayıyı en az soruyla bul."],
["o","Kim Kimdir",4,20,"Herkes kâğıda bir şey yazar, yazanı tahmin etmeye çalışırız."],
["o","Tavla",2,2,"Zar atıp pulları toplamaya çalıştığın klasik ikili oyun."],
["o","Satranç",2,2,"Sakin, düşündüren ikili strateji oyunu."],
["o","Mangala",2,2,"Kuyulardaki taşları dağıtıp en çok taşı toplamaya çalış."],
["o","Domino",2,4,"Taşları uç uca ekleyip elini ilk bitir."],
["o","Monopoly",2,6,"Mülk al, kira topla, rakiplerini iflas ettir. Uzun sürer."],
["o","Activity",4,12,"Çiz, anlat ya da canlandır, takımın bilsin."],
["o","Jenga",2,8,"Kuleyi yıkmadan bloğu çek ve üste koy."],
["o","Dobble",2,8,"Kartlardaki ortak sembolü herkesten önce bul."],
["o","Bluff",3,8,"Kart oyunu. Blöf yap ya da rakibin blöfünü yakala."],
["o","Batak",4,4,"Dört kişilik klasik iddialı kart oyunu."],
["o","İsim Şehir",2,12,"Aynı harfle isim, şehir ve hayvan yaz. Kâğıt kalem yeter."],
["o","Ben Hiç Yapmadım",3,15,"Cümleyi söyle, yapmış olanlar parmak kaldırsın."],
["o","Bilgi Yarışması",2,12,"Sorularla iki takım yarışsın."],
["o","Çizim Tahmini",4,12,"Çiz, takımın kelimeyi tahmin etsin. Kâğıt kalem yeter."],
["o","Kulaktan Kulağa",5,15,"Cümle fısıltıyla dolaşır, sonunda ne olduğuna bak."],
["o","Müzik Tahmini",2,12,"Şarkının ilk saniyelerinden adını tahmin et."],
["o","Taş Kağıt Makas Turnuvası",2,16,"Eleme usulü. Kaybeden çıkar, son kalan kazanır."],
["o","Hangisini Tercih Edersin",2,12,"Zor iki seçenek arasında seç ve nedenini anlat."],
["o","İki Doğru Bir Yalan",3,12,"Kendin hakkında üç cümle söyle, yalanı buldurma."],
["o","Scrabble",2,4,"Harflerle kelime kurup puan topla."],
["o","Beş Saniye",3,10,"Konuya beş saniyede üç cevap ver."],
["e","Bowling",2,12,"Eğlenceli, herkesin katılabileceği rahat bir seçim."],
["e","Sinema",2,10,"Vizyondaki bir filme birlikte gidin."],
["e","Piknik",3,15,"Parkta yiyecekler ve oyunlarla vakit geçirin."],
["e","Kahve ve sohbet",2,8,"En sakin seçenek. Bir kafede oturup konuşun."],
["e","Yürüyüş",2,10,"Sahilde ya da parkta uzun bir yürüyüş."],
["e","Bisiklet turu",2,8,"Bisikletle şehirde ya da sahilde gezin."],
["e","Ev partisi",3,20,"Müzik, atıştırmalık ve oyunlarla evde buluşun."],
["e","Film maratonu",2,10,"Evde seri film ya da dizi izleyin."],
["e","Yemek yapma",3,8,"Birlikte yemek hazırlayıp birlikte yiyin."],
["e","Dışarıda yemek",2,12,"Hep gitmek isteyip gidemediğiniz mekâna gidin."],
["e","Halı saha",10,14,"İki takım kurup maç yapın."],
["e","Kaçış odası",3,6,"Takımca bulmacaları çözüp odadan çıkın."],
["e","Karaoke",3,12,"Mikrofonu elden ele verip şarkı söyleyin."],
["e","Mangal",4,20,"Açık havada ızgara yapıp sohbet edin."],
["e","Müze gezisi",2,8,"Sakin ve farklı bir gün için kültürel gezi."]
].map(function(r){return{t:r[0],n:r[1],a:r[2],b:r[3],d:r[4]}});
// Eğer admin panelinden (localStorage) kaydedilmiş veri varsa onları kullan
(function () {
    var kayitli = localStorage.getItem("neYapalimGames");
    if (kayitli) {
        try {
            GAMES = JSON.parse(kayitli);
        } catch (e) {}
    } else {
        // İlk açılışta mevcut listeyi ID ekleyerek localStorage'a kaydet
        GAMES = GAMES.map(function (item, index) {
            return {
                id: index + 1,
                t: item.t,
                n: item.n,
                a: item.a,
                b: item.b,
                d: item.d
            };
        });
        localStorage.setItem("neYapalimGames", JSON.stringify(GAMES));
    }
})();
