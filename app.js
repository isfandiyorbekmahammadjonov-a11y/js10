//1.Funksiya yasang, ushbu funksiya 2ta argument qabul qilsin
//va ularning yig’indisini qaytarib bersin.
function yigindi(n1, n2) {
  return n1 + n2;
}
let son = +prompt("1 soni kiriting:");
let son2 = +prompt("2 soni kiriting:");
console.log(yigindi(son, son2));
//2.Minutlarni butun son sifatida qabul qilib, uni sekundlarga
//o’girib beradigan funksiya yasang.
function sekund(minut) {
  console.log(minut * 60 + " sekund");
}
sekund(prompt("Minut kiriting:"));
//3.Funksiyabutunsonqabulqiladi. Funksiyaushbubutun
//sondankeyingisonniqaytarsin.
function nextInteger(int) {
  return ++int;
}
let num = +prompt("Son kiriting:");
console.log(nextInteger(num));
//4.Funskiyauchburchakningasosivabalandliginiqabulqiladi.
//Funksiyauchburchakningyuzinihisoblabqaytarsin.Uchbur
//chakyuzinitopishformulasi:S=(asos*balandlik)/2
function uchburchak(asos, baland) {
  return (asos * baland) / 2;
}
console.log(
  uchburchak(+prompt("Asosni kiriting:"), +prompt("Balandlikni kiriting:")),
);
//5.Funksiyayoshniyilko’rinishidaqabulqiladi.ushbufunksiya
//yoshnikunlardahisoblabnatijaniqaytarsin.Biryil365kundeb
//oling.
function yosh(yil) {
  console.log(yil * 365 + " kun");
}
yosh(prompt("Yoshizi kiriting:"));
//6.Quyidaginamunalargamuvofiqravishdafunksiyani tana
//qisminiyozing.
//kub(3) 27
//kub(5) 125
//kub(10) 1000
function kub(num) {
  return num ** 3;
}
console.log(kub(+prompt("Son kiriting:")));
//7.Massivniichidanbirinchielementiniqaytaradiganfunksiya
//yasang.
function firstElement(arr) {
  return arr[0];
}
let input = prompt("Sonlar kiriting:").split(" ");
console.log(firstElement(input));
//8.Funksiya2taargumentqabulqilsin.Ushbufunksiyabirinchi
//qiymatningikkinchiqiymatbilanko’paytmasiniqaytarsin.
function kopaytma(n1, n2) {
  return n1 * n2;
}
console.log(kopaytma(+prompt("1 soni kiriting:"), +prompt("2 soni kiriting:")));
//9.Soatko’rinishidaqiymatkiritilsa,sekundlardaqaytaradigan
//funksiyayasang.
function sekund(soat) {
  console.log(soat * 3600 + " sekund");
}
sekund(prompt("Soat kiriting:"));
//10.Uchburchakninguchinchitomoniningenguzunqiymatini
//qaytaradiganfunksiyayasang.
//Formula:Enguzunuchinchitomon=(tomon1+tomon2)-1
function uchinchi(tomon1, tomon2) {
  return tomon1 + tomon2 - 1;
}
console.log(
  uchinchi(
    +prompt("1 chi tomoni kiriting:"),
    +prompt("1 chi tomoni kiriting:"),
  ),
);
//11.Ikkitasonargumentsifatidakiritilsa,ushbuikkalasonnibir
//inchisiniikkinchisigabo’lgandagiqoldiqniqaytaribberadigan
//funksiyayasang.
const qoldiq = function (son1, son2) {
  return son1 % son2;
};
console.log(
  qoldiq(+prompt("Birinchi soni kiriting:"), +prompt("Ikkinchi soni kiritng:")),
);
//12.Turtburchakning bo’yi va eni berilsa uning yuzini hisoblab
//qaytaradigan funksiya yasang. Formula S = bo’yi * eni
const yuzi = function (son1, son2) {
  return son1 * son2;
};
console.log(
  yuzi(+prompt("Birinchi soni kiriting:"), +prompt("Ikkinchi soni kiritng:")),
);
//13.Funksiya “a” argument sifatida string ma’lumot qabul qiladi.
//ushbu funksiya “Something” stringiga ” ” bo’sh joy va “a”
//stringini birlashtirib qaytarsin.
const something = function (a) {
  return (a += " a");
};
console.log(something(prompt("So'z kiriting:")));
//14.Quyidagi namunalarga qaragan holatda funksiya yasang.
let kvadrat = function (num) {
  return num ** 2;
};
console.log(kvadrat(+prompt("Son kiriting:")));
//15.Funksiya raqam qabul qiladi. Agar ushbu raqam 0dan kichik
//yoki teng bo’lsa funksiya rost qaytarsin aks holda yolg’on.
const zero = function (a) {
  return a <= 0;
};
console.log(zero(+prompt("Son kiriting:")));
//16.Funksiya ko’p burchakli shaklning burchaklar sonini qabul
//qiladi. Natijada funksiya ushbu shaklning ichki burchaklar
//yig’indisini qaytarsin. Formula (n - 2) x 180
const burchak = function (n) {
  return (n - 2) * 180;
};
console.log(burchak(+prompt("Son kiriting:")));
//17.Basketbol o’yinida ikki ochkolik va uch ochkolik gollar
//mavjud. Agar funksiya 1-argument sifatida ikki ochkolik gollar
//sonini va 2-argument sifatida uch ochkolik gollar sonini qabul
//qilsa, jamoaning jami ochkosini qaytaradigan funksiya yasang.
const gol = function (n, n2) {
  return n * 2 + n2 * 3;
};
console.log(
  gol(
    +prompt("2 balli gollarni kiriting:"),
    +prompt("3 balli gollarni kiriting:"),
  ),
);
//18.Quyidagi namunalarni kuzatgan holda unga muvofiq
//funksiya yasang.
const words = function () {
  let text = "MubashirEdabit";
  let result = text.replace("Edabit", "");
  return result;
};
console.log(words());
//19.Ikkita son kiritilsa, agar ularning yig’indisi 100dan kichkina
//bo’lsa rost, katta bo’lsa yolg’on qiymat qaytaradigan funksiya
//yasang.
let yuz = function (son1, son2) {
  if (son1 + son2 < 100) {
    return true;
  } else {
    return false;
  }
};
console.log(yuz(+prompt("1 soni kiriting:"), +prompt("2 soni kiriting:")));
//20.Quyidagi namunalarni kuzatgan holda unga muvofiq keladigan funksiya yasang
let namuna = function (arr) {
  return arr[arr.length - 1];
};
console.log(namuna(prompt("Sonlar kiriting:").split(" ")));
//21.Fermada turli xildagi hayvonlar mavjud. Shunday funksiya
//yasangki, ushbu funksiya jami fermadagi hayvonlar oyoqlari
//nechta ekanligini hisoblab qaytarsin. Bunda funksiya birinchi
//argument sifatida tovuqlar sonini, ikkinchi argument sifatida
//qo’ylarni va uchinchi argument sifatida sigirlarning sonini
//qabul qiladi.
let ferma = function (tovuq, qoy, sigir) {
  return tovuq * 2 + qoy * 4 + sigir * 4;
};
console.log(
  ferma(
    +prompt("Tovuqlar soni kiriting:"),
    +prompt("Qo'ylar soni kiriting:"),
    +prompt("Sigirlar soni kiriting:"),
  ),
);
//22.Javascriptda “&&” matiqiy operatori mavjud. Ushbu operator ikkita mantiqiy ifoda qabul qiladi. Quyidagi namunaga
//muvofiq keladigan funskiya yasang. Ushbu operatordan foydalangan holda!
let va = function (togri, yolgon) {
  return togri && yolgon;
};
console.log(
  va(
    prompt("True yoki false kiriting:") === "true",
    prompt("True yoki false kiriting:") === "true",
  ),
);
//23.Funksiya 2ta son qiymat qabul qiladi. Agar 1-son 2-songa
//teng bo’lsa rost, aks holda yolg’on qiymat qaytsin. Bunda ikkala
//qiymatning ma’lumot turi bir xil bo’lsin.
let teng = (num1, num2) => {
  if (num1 === num2) {
    return true;
  } else {
    return false;
  }
};
console.log(teng(+prompt("1 soni kiriting:"), +prompt("2 soni kiriting:")));
//24.Futbolda ochkoni hisoblaydigan funksiya yasang. Bunda
//funksiya yutishlar soni, duranglar soni va mag’lubiyatlar sonini
//qabul qiladi. 1ta yutish = 3 ochko, 1ta durang = 1 ochko, 1ta
//mag’lubiyat = 0 ochko hisoblanadi
const fudbol = (n, n2, n3) => {
  return n * 3 + n2 * 1 + n3 * 0;
};
console.log(
  fudbol(
    +prompt("G'alaba o'yinlarni kiriting:"),
    +prompt("Durang o'yinlarni kiriting:"),
    +prompt("Mag'lubyat o'yinlarni kiriting:"),
  ),
);
//25.Funskiya soatlar va minutlarni argument sifatida qabul
//qiladi. Ushbu funkisya soatlar va minutlarni sekundga o’girib
//ularning yig’indisini qaytarsin.
const vaqt = (soat, minut) => {
  return soat * 3600 + minut * 60;
};
console.log(vaqt(+prompt("Soatni kiriting:"), +prompt("Minutni kiriting:")));
//27.Funskiay 2ta istalgan turdagi qiymatlar qabul qiladi. Agar
//ushbu 2ta qiymat ham qiymat jihatidan ham ma’lumot turi
//jihatidan teng bo’lsa rost, aks holda funkisya yolg’on qiymat
//qaytarsin.
let types = (one, two) => {
  if (one === two) {
    return true;
  } else {
    return false;
  }
};
console.log(
  types(prompt("1 qiymatni kiriting:"), prompt("2 qiymatno kiriting:")),
);
//28.Funksiya boolean qiymat qabul qiladi. Ushbu funksiya
//boolean qiymatni stringga o’girib qaytarib bersin.
let boolean = (bir) => {
  return String(bir);
};
console.log(boolean(prompt("1 qiymatni kiriting:")));
//30.Framelar sonini hisoblaydigan funksiya yarating. Frame bu
//1 sekundda necha marta ko’rinishlar soni aylanishi. Funksiya
//minutlar va 1 sekundda nechta framelar soni aylanishini argument sifatida qabul qiladi. Funksiya jami framelar sonini
//qaytarsin
