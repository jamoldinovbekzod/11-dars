// 67.Funksiyaga son so’z ko’rinishida kiritilsa, raqam ko’rinishida
// qaytarilsin
// “bir” -> 1
// “ikki” -> 2
// “uch” -> 3
// “to’rt” -> 4
// “besh” -> 5
// “olti” -> 6
// “yetti” -> 7
// “sakkiz” -> 8
// “to’qqiz” -> 9
// “nol” -> 0

// function qaramSoz(soz) {
//     const raqam = {
//          bir: 1,
// ikki: 2,
// uch: 3,
// tort: 4,
// besh: 5,
// olti: 6,
// yetti: 7,
// sakkiz: 8,
// toqqiz: 9,
// nol: 0
//     }
//     return raqam[soz];
// }
//  console.log(qaramSoz("bir"));

// 68.Funskiyaga sonlar massivi beriladi, va 2-argument sifatida
// bitta son beriladi agar ushbu son massivni ichida bo’lsa funksiya
// true qaytarsin, aks holda false.

// function bormi(arr, son) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === son) {
//             return true;
//         }
//     }
//      return false;
// }
// console.log(bormi([1, 2, 3, 4, 5], 3));
// console.log(bormi([1, 1, 2, 1, 1], 3));

// 69.Funskiya sonlar va stringlar massivi berilsa, massivning
// ichidagi sonlarni stringga o’girib, ushbu massivni funksiya yana
// qaytarib bersin.

// function sonString(arr) {
//     let natija = [];
//     for (let i = 0; i < arr.length; i++) {
//         natija[i] = String(arr[i]);
//     }
//     return natija;
// }
// console.log(sonString([1, 2, "a", "b"]));

// 70.Kubik rubik yasash uchun kubikchalar kerak bo’ladi.
// Funksiya kubik rubikni necha qatorligiga qarab turib,
// kubikchalar sonini qaytasin.

// function kubikSoni(son) {
//     let natija = son * son * 6;
//     return natija;
// }
// console.log(kubikSoni(1));
// console.log(kubikSoni(2));

// 71.Oddiy avtomobil 4ta yo’lovchi va 1ta havdovchini o’z ichiga
// olishi mumkin. Bundan kelib chiqib safarga chiqish uchun
// odamlar soni aniq bo’lsa funksiya kamida nechta avtomobil
// kerakligini qaytarsin.

// function sayohat(odamlar) {
//     let natija = Math.ceil(odamlar / 5);
//     return natija;
// }
// console.log(sayohat(5));
// console.log(sayohat(11));

// 72.Funksiya tekshirisin, agar unga berilgan stringda bo’sh joy
// mavjud bo’lsa true qaytarsin, aks holda false.

// function boshJoy(str) {
//     for (let i = 0; i < str.length; i++){
//         if (str[i] === " ") {
//             return true;
//         }
//     }
//     return false;
// }
// console.log(boshJoy("hello"));
// console.log(boshJoy("hello, world"));

// 73.Funksiya biron qutining olchamlari ma’lumotlarini object
// sifatida qabul qiladi. funksiya ushbu qutining hajmini qaytarib
// bersin. Hajm = Balandlik * Eni * Uzunlik.

// function hajm(quti) {

//     return quti.width * quti.height * quti.length;
// }
// console.log(hajm({ width: 2, length: 5, height: 1 }));

// 74.Funksiya son1, son2 va massiv qabul qiladi. Funksiya ushbu
// massivni ichidan son1dan katta va son2dan kichik sonlarni
// ajratib olib yangi massiv qaytarsin. Bunda son1 doim son2dan
// kichik.

// function sonlar(son1, son2, arr) {
//     let yangi = [];
//     for (let i = 0; i < arr.length; i++) {
//         if (son1 < arr[i] && son2 > arr[i]) {
//             yangi[yangi.length] = arr[i];
//         }
//     }
//     return yangi;
// }
// console.log(sonlar(3, 8, [1, 5, 95, 0, 4, 7]));

// 75.Funksiya massiv qabul qiladi. Ushbu funksiya unga berilgan
// massiv elementlariga mos o’rinda joylashgan elementlarning
// turini saqlagan massiv qaytarsin.

// function turlar(arr) {
//     let yangi = [];
//     for (let i = 0; i < arr.length; i++){
//         yangi[i] = typeof (arr[i]);
//     }
//     return yangi;
// }
// console.log(turlar([1, 2, "null", []]));

// 76.Funskiya string va number qabul qiladi. Funksiya ushbu
// stringni berilgan son miqdoricha qayta-qayta yozib natijani
// string ko’rinishida qaytarsin.

// function qaytarString(str, miqdor) {
//     return str.repeat(miqdor);
// }
// console.log(qaytarString("Mubashir", 2));

// 77.Funksiyaga so’z kiritilsa, agar ushbu so’z ko’plikda bo’lsa
// funksiya true qaytarsin, aks holda false.

// function koplik(str) {
//     function koplik(soz) {
//         if (soz.endsWith("lar")) {
//             return true;
//         } else {
//             return false;
//         }
//     }

//     console.log(koplik("daraxtlar"));
//     console.log(koplik("kitob"));
// }

// 78.Funksiya string qabul qiladi. Ushbu funksiya ushbu stringni
// bosh va oxirgi harflarini birlashtirgan stringni qaytarsin.

// function boshOxiri(str) {
//     function boshOxiri(str) {
//         return str[0] + str[str.length - 1];
//     }
// }
// console.log(boshOxiri("salom"));

// 79.Jon so’zni qiynalib talaffuz qiladi. Masalan quyosh so’zini
// qu… qu… quyosh deb, daraxt so’zini da… da… daraxt deb, ya’ni
// boshida 2 marta so’zini 2ta harfini aytadi keyin hammasini.
// Agar funksiya string kiritilsa xuddi shunday formatda string
// qaytarsin.

// function sozAytish(word) {
//     function sozAytish(word) {
//         return word.slice(0, 2) + "... " + word.slice(0, 2) + "... " + word;
//     }
// }
// console.log(sozAytish("quyosh"));
// console.log(sozAytish("daraxt"));

// 80.Quyidaga namunani kuzatgan holda funksiya yasang.

// function ahvol(holat = "neutral") {
//     return "Today, I am feeling " + holat;
// }

// console.log(ahvol("happy"));
// console.log(ahvol("sad"));
// console.log(ahvol());

// 81.Funksiyaga so’z berilsa, ushbu funksiya ushbu so’zda nechta
// bo’g’in borligini aytsin.

function bogin(word) {
    // code...
}

// 82.Funskiyaga belgi kiritilsa ushbu belgining ASCII kodini
// qaytarsin.

// function ascii(belgi) {
//     return belgi.charCodeAt(0);
// }

// console.log(ascii("A"));
// console.log(ascii("a"));
// console.log(ascii("B"));

// 83.Funksiyaga 2ta so’z beriladi, anashu 2ta so’z bir-biriga teng
// bo’lsa true qaytsin, aks holda false. Bunda ikkala so’zining katta
// yoki kichik harflarda yozilgani ahamiyatsiz deb oling.

// function tengmi(soz1, soz2) {
//     return soz1.toLowerCase() === soz2.toLowerCase();
// }

// console.log(tengmi("Salom", "salom"));
// console.log(tengmi("KITOB", "kitob"));
// console.log(tengmi("Salom", "Dunyo"));

// 84.Funksiyaga so’z berilsa, funksiya ushbu so’zining nechta
// belgidan iborat ekanligini qaytarsin. Bunda string.length
// propertisizdan foydalanish mumkin emas !!!

// function belgiSoni(word) {
//     return word.length;
// }

// console.log(belgiSoni("salom"));
// console.log(belgiSoni("kitob"));
// console.log(belgiSoni("dasturlash"));

// 85. Karona virusdan tuzalganlar soni, yangi kasallanganlar
// soni va hozirda kasallar soni natijalari qo’limizda mavjud.
// Tuzalganlar soni va yangi kasallar soni har kuni bir xil natija.
// Funksiya necha kundan keyin barcha tuzalishini qaytarsin.

// function kun(tuzalgan, yangi, kasal) {
//     let kun = 0;

//     while (kasal > 0) {
//         kasal = kasal - tuzalgan + yangi;
//         kun++;

//         if (tuzalgan <= yangi) {
//             return "Barcha kasallar tuzalmaydi";
//         }
//     }

//     return kun;
// }

// console.log(kun(10, 2, 40));

// 86.Quyidagi namunani kuzatgan holda funkisya yasang.

// function namuna(arr) {
//     let yangi = [];

//     for (let i = 0; i < arr.length; i++) {
//         yangi[i] = arr[i] * 2;
//     }

//     return yangi;
// }

// console.log(namuna([2, 5, 3]));
// console.log(namuna([1, 86, -5]));
// console.log(namuna([5, 382, 0]));

// 87.Funksiya so’zlar massivini qabul qiladi. Funksiya ana shu
// so’zlarning uzunligidan iborat bo’lgan yangi massiv qaytarsin.

// function wordLengths(arr) {
//     let yangi = [];

//     for (let i = 0; i < arr.length; i++) {
//         yangi[i] = arr[i].length;
//     }

//     return yangi;
// }

// console.log(wordLengths(["hello", "world"]));

// console.log(wordLengths(["Halloween", "Thanksgiving", "Christmas"]));

// console.log(
//     wordLengths(["She", "sells", "seashells", "down", "by", "the", "seashore"]),
// );

// 88.Taksi kilometriga 1000 so’mdan haq oladi. Lekin birinchi
// kilometri 4000 so’m. Agar funksiya taksiga to’langan yakuniy
// summani qabul qilsa. Funksiya taksining necha kilometr
// yurganini qaytarsin.

// function taksi(summa) {
//     if (summa < 4000) {
//         return 0;
//     }

//     return 1 + (summa - 4000) / 1000;
// }

// console.log(taksi(4000));
// console.log(taksi(5000));
// console.log(taksi(7000));
// console.log(taksi(10000));

// 90.Funksiya string qabul qiladi. Va har belgini orasiga bo’sh joy
// qo’yib qaytarsin.

// function boshJoy(str) {
//     let yangi = "";

//     for (let i = 0; i < str.length; i++) {
//         yangi = yangi + str[i] + " ";
//     }

//     return yangi.trim();
// }

// console.log(boshJoy("space"));
// console.log(boshJoy("far out"));
// console.log(boshJoy("elongated musk"));
