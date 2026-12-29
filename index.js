// let a = 10;
// let b = 5;
// console.log(a + b);
// //------------------------
// let c = 25;
// let d = 15;
// let result = c - d;
// console.log(result);
// //------------------------
// let a1 = 10;
// let b1 = 5;
// let c1 = a1 - b1;
// let d1 = 7;
// let result1 = d1 * c1;
// console.log(result1);
// //------------------------
// let a2 = 10;
// let b2 = 3;
// console.log(a2 / b2);
// //------------------------
// console.log(2**10)

// dars 3

// let x = +prompt("Ballni kiriting: ");
// if(x < 0 || x < 80)
// {
//     alert("O'qishga kira olmadingiz")
// }
// if(x >= 80 && x < 100)
// {
//     alert("Siz super-kontrakt asosida o'qishga tavsiya qilindingiz!")
// }
// let y = +prompt("Kontrakt miqdori yiliga 3000$, sizning qancha pulingiz bor?")
// if(y >= 3000)
// {
//     alert("O'qishga qabul qilingdingiz!")
// }
// else{   =
//     alert("Afsuski mablag'ingiz yetarli bo'lmagani sababli o'qishga qabul qilinmadingiz")
// }
// if(x >= 100 || x <= 130)
// {
//     alert("Siz kontrakt asosida o'qishga qabul qilindingiz")
// }
// else{
//     alert("Siz o'qishga kira olmadingiz")
// }
// if(y >= 2000)
// {
//     alert("O'qishga qabul qilingdingiz!")
// }
// else{
//     alert("Afsuski mablag'ingiz yetarli bo'lmagani sababli o'qishga qabul qilinmadingiz")
// }
// if(x >= 130 && x <= 180)
// {
//     alert("Tabriklaymiz, Siz grant asosida o'qishga qabul qilindingiz!")
// }

// dars 4
 
const elForm = document.querySelector("#form");
const elInput = document.querySelector("#input");
const elsoat1 = document.querySelector("#soat1");
const elsoat2 = document.querySelector("#soat2");
const elsoat3 = document.querySelector("#soat3");
const elsoat4 = document.querySelector("#soat4");
elForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const qiymat = elInput.value;       
    elsoat1.textContent = Math.round(Number(qiymat) / 3.6);
    elsoat2.textContent = Math.round(Number(qiymat) / 20.1);
    elsoat3.textContent = Math.round(Number(qiymat) / 70);
    elsoat4.textContent = Math.round(Number(qiymat) / 800);
})
