// functions

// JS da funksiyalar function kalit so'zi bilan e'lon qilinadi
// Funksiyalar parametr qabul qilishi mumkin
// parametr - kiruvchi ma'lumot
// return - funksiya qaytarishi kerak bo'lgan yakuniy natija
// argument - parametrga berilgan qiymat

// Funksiya e'lon qilish
function nameOffn(a) {

    return a * 2 

}

// // funksiyani chaqirish 
// console.log(nameOffn(10));
// function nameLength(name) {

//     return name.nameLength

// }

// console.log(nameLength('Sherzod'));
// console.log(nameLength('Jumanazar'));
// console.log(nameLength('Aziza'));

let arr = [1, 2, "3", '4', 5]

function sumMix(x){
    let result = 0
    for(el of x){
        result = result + Number(el)
    }
    return result;
}

console.log(sumMix(arr));
// split, reverse, join
