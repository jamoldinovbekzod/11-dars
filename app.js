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


