// // let arr = ["Hoso", "Mayush", "Arpush", "Armush"];

// // let i = 0;
// // let j = arr.length - 1;


// // while (i < arr.length / 2) {
// //     let x = arr[i];
// //     arr[i] = arr[j];
// //     arr[j] = x;

// //     i++;
// //     j--;
// // }

// // console.log(arr);



// ////////////////////////////////////////////////////////////////////////


// // let arr = [5, 10, 15];
// // let arr2 = [];
// // let i = 0;

// // while (i < arr.length) {
// //     arr2[i] = arr[i] * 2;
// //     arr[i] = arr[i] * 2;

// //     i++;
// // }

// // alert(arr);
// // alert(arr2);

// ////////////////////////////////////////////////////

// // let y = 66;
// // let x = 5;
// // let z = 9, a = y + x;
// // let o = [y * 2];
// // o[x] = 4;

// // alert(((!!!(z === 1 + 3 * 2 + (5 % 2))) && !(o[0] === 662)) || (x * y < 100 && o.length >= 6)); // true


// //////////////////////////////////////////////////////////////////

// // gets an array of numbers and returns their summary
// let arrNum = [15, 2, 4, 7, 3, 3, 55];

// let sumNum = function (arr) {
//     let sum = 0;
//     let i = 0;

//     while (i < arr.length) {
//         sum = sum + arr[i];

//         i++
//     }

//     return sum;
// }


// alert(sumNum(arrNum));

// //////////////////////////////////////////////////////////////////

// // gremgy funckia vorn or kvercne arary texterov u kuda te amen baric qani hat ka
// let textArray = [
//     "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.",
//     "While there isn't a built-in case-insensitive indexOf method, you can achieve the same result using a combination of other methods:",
//     "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like)."
// ]

// function wordsA(array) {
//     let returnObj = {};
//     let subArray = [];

//     for (let i = 0; i < array.length; i++) {
//         subArray[i] = array[i].toLowerCase().split(" ");
//         returnObj["text_" + i] = { "theText": array[i], words: {} }

//         subArray[i].forEach((word) => {
//             if (returnObj["text_" + i].words[word]) {
//                 returnObj["text_" + i].words[word]++;
//             } else {
//                 returnObj["text_" + i].words[word] = 1
//             }
//         });
//     }
//     console.log(returnObj);

//     console.log(subArray);

// }

// wordsA(textArray);


// //////////////////////////////////////////////////////////////////

// // vercnegy text-y menak voch te array texteri
// let text= "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.";

// function words(text) {

//     let returnObj = {};
//     let array = text.toLowerCase().split(" ");

//     array.forEach((word) => {
//         if (returnObj[word]) {
//             returnObj[word]++;
//         } else {
//             returnObj[word] = 1;
//         }
//      });

//      console.log(returnObj);

//     // console.log(array);
// }

// words(text)






////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/* exercises with filter/forach/map and loops provided bt chat gpt */

/*
1. Find Common Elements Between Two Arrays
Write a function that takes two arrays of numbers 
and returns a new array containing the elements that appear in both arrays.
You can only use forEach to solve this.
*/

const numbers1 = [1, 25, 453, 1258, 658, 9872, 10354, 15823, 100];
const numbers2 = [35, 100, 4522, 356, 25, 1011, 325, 9872, 52301];

function compare(arr1, arr2) {
    let returnArr = [];
    let i = 0;


    arr1.forEach((num1) => { // amen meki hamar kfra kvercne number-y uu 

        arr2.forEach((num2) => { // uu henc kvercne tvyal number-y kskse fral arden 2rd array-i hamar u kvercne number-y uu 

            if (num1 === num2) { // uu khamemate ete vercrac tvyal numbernery nuynn en isk ete che kvercne myus number-y 2rd arrayic minchev prcni
                returnArr[i] = num1;
                i++;
            }

        })

    })

    return returnArr;
}

console.log(
    compare(numbers1, numbers2)
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
4. Nested Array Transformation
You have an array of arrays, where each inner array represents a collection of items. 
Write a function that flattens the array and 
then transforms each item by applying a mathematical operation (like squaring each number).
You must use map and forEach.
*/

const dataNumbers = [
    [1, 2, 3],
    [4, 5],
    [6, 7]
];

// function sortt(arr) {
//     let result = [];


//     arr.map((item) => {
//         return item.map((num) => {
//             console.log(num);
//             return num ** 2;
//         });
//     }).forEach((arrNum) => {
//         arrNum.forEach((num) => {
//             result.push(num)
//         })
//     })


//     return result;
// }

// console.log(
//     sortt(data)
// );

/* Trying more optimal */

function ssortt(arr) {
    let result = [];

    arr.forEach((item) => { // kfra amen elementi/arrayi vrayov
        item = item.map((num) => { // qarakusi khane item/array - i meji tvery ukveradarcne nor array et tverov
            return num ** 2;
        })

        result = [...result, ...item]; // nor array-i mej kbace u klce amen elementy u + kene ham el ira meji exacy
    })

    return result;

}

console.log(
    ssortt(dataNumbers)
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
5. Transform an Array of Objects with Multiple Conditions
You have an array of objects, where each object represents a product with properties name, price, and inStock. Write a function that:

Filters out products that are out of stock
Increases the price of the remaining products by 20%
*/

const products = [
    { name: 'laptop', price: 1200, inStock: true },
    { name: 'phone', price: 800, inStock: false },
    { name: 'tablet', price: 600, inStock: true },
    { name: 'computer', price: 1000, inStock: false },
    { name: 'earphones', price: 200, inStock: true }
];

function check(array) {

    let tmpArr = array.filter((product) => { // ktoxna menak en apranqy vory in stock e
        return product.inStock
    }).map((product) => { // kfra amen in stock apranqi vrayov
        product.price += (product.price * 20) / 100; // giny kbarcracne 20%-ov
        return product; // arden kveradarcne avelcac gnov nuyn apranqy
    })


    return tmpArr;

}

console.log(
    check(products)
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
6. Count Elements in a Nested Array
Given an array of arrays, each containing multiple elements,
write a function that counts the total number of elements using forEach. 
This challenge tests how you can work with nested structures.
*/

const data = [
    ['apple', 'banana', 'pear'],
    ['carrot', 'spinach'],
    ['orange']
];

function count(arr) {
    let count = 0;

    arr.forEach((item) => { // kvercne amen element-y u element-i meji itemneri qanaky kgumare irar pahelov count varable i mej
        count += item.length;
    })

    return count;

}

console.log(
    count(data)
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


let y = 10;

let div = function (t, s) {
    return t / s;
};

let dip = function (y, zoo) {
    return zoo(y) * zoo(y);
};

let yup = function (c) {
    return div(y, 2);
}

let d = dip(4, yup);

alert(d);

// 25