/*  Iteration & Transformation (Core Functional Methods) */

/*
foreach() - The forEach() method of Array instances executes a provided function once for each array element.
*/
// foreach i u map i tarberutyunn en e or map-y veradarcnegy taza array et poxvac arjeqnerov mer uzac, bayc foreachy zut prosty gorcoxutyun kene kinda read e is map y update or edit

let users = [
    {
        name: "Joe",
        surname: "Junior",
        age: "18",
        email: "jj@mail.ru"
    },
    {
        name: "Ann",
        surname: "Smith",
        age: "25",
        email: "ans@gmail.com"
    },
    {
        name: "Bob",
        surname: "Anderson",
        age: "15",
        email: "bb@aa.cml"
    },
];

// just showing ages. It does not change the original array
users.forEach((user) => {
    console.log(`${user.name}'s twice age is ${user.age * 2}`);

});

// // forEach() logic
// function funEach(array, fun) {
//     for (let i = 0; i < array.length; i++) {
//         fun(array[i]);
//     }
// }
// funEach([1, 2, 3], function (item) {
//     console.log(item);
// });



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*
map() - The map() method of Array instances creates a new array populated with the results of calling a provided function on every element in the calling array.
*/

// getting names of the users in a new array
let names = users.map((user) => {
    return user.name;
});
console.log(names);


// // map() logic
// function mapEach(array, fun) {
//     let returnArr = [];

//     for (let i = 0; i < array.length; i++) {
//         returnArr[i] = fun(array[i]);
//     }

//     return returnArr;
// };

// let mp = mapEach([2, 4, 6, 8, 10], function (item) {
//     return item * 10;
// });

// console.log(mp);



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/* 
    filter() - The filter() method of Array creates a shallow copy of a portion of a given array, filtered down to just the elements from the given array that pass the test implemented by the provided function.
*/

// getting surnames of the users who are not younger than 18
let surnames = users.filter((user) => {
    return user.age >= 18;
}).map((user) => {
    return user.surname;
})
console.log(surnames);


// // filter() Logic
// function filter(array, fun) {
//     let returnArr = [];
//     let z = 0;

//     array.forEach((item) => {
//         if (fun(item)) {
//             returnArr[z] = item;
//             z++;
//         }
//     });

//     return returnArr;
// }

// console.log(
//     filter([2, 1, 5, 0, 3, 10, 12, 35], function (item) {
//         return item % 2 === 0;
//     })
// );



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*
    reduce()
*/

// example 
let a = [
    {
        name: "joe"
    },
    {
        age: 43
    },
    {
        phone: 478313
    }
]

let b = a.reduce((aggr, val) => {

    if (val.name !== undefined) {
        aggr.name = val.name;
    }
    if (val.age !== undefined) {
        aggr.age = val.age;
    }
    if (val.phone !== undefined) {
        aggr.phone = val.phone;
    }

    return aggr;
}, {});

console.log(b);


// // reduce() logic
// function reduce(array, aggr, fun) {
//     array.forEach((item, i) => {
//         if(i === 0 && aggr === undefined) { // ete aggr default arjeq chka tvac reduce-y kvercne array-i arajin andamy
//             aggr = item;
//         } else {
//             aggr = fun(item, aggr); // fragy amen elementi hamar u amen krugin aggr-in kuta cankacac arjeq vory menq kudanq 
//         }
//     })

//     return aggr;
// }

// console.log(
//     reduce(
//         users,
//         0,
//         function (elm, sum) { // vercnum enq amen user-i tariqy // 
//             return sum += ++elm.age; // qani vor string e pocum enq num
//         }
//     )
// );



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*
    shift() - Removes the first element of an array and returns the element
    unshift(element1, ...) - Adds new elements to the beginning of an array and returns the new length of the array.\

    both methods change array length
*/

// example
const arrNum = [1, 3, 5, 7, 9];

let newArrNumLength = arrNum.unshift(2, 4, 6, 8, 10)
console.log(arrNum, 'the length is ' + newArrNumLength);

let shiftedElm = arrNum.shift();
console.log(arrNum, 'the sifted item is ' + shiftedElm);


// // unshift() logic
// function unshift(arr, val) {

//     for (let i = arr.length - 1; i >= 0; i--) {
//         arr[i + 1] = arr[i];
//     }
//     arr[0] = val;
//     return arr;
// }

// console.log(
//     unshift([1, 3, 5, 4, 21], 100)
// );



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*
    push(element1, ...) - Adds new values to the end of an array and returns the new length of the array.
    pop() - Removes/deletes the last element of an array and returns that item
*/

// example
let pushedArrLth = arrNum.push('This values are pushed', ['yep', 1, 2, 1])
console.log(arrNum, 'Length is ' + pushedArrLth);

let popedElm = arrNum.pop();
console.log(arrNum, 'poped element is [' + popedElm + ']');



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*
    concat(arr1, ...) - Connects arrays together and returns new array
*/

// example
const array1 = [1, 2, 3, 4, 5];
const array2 = [6, 7, 8, 9, 10];

console.log(
    array1.concat(array2)
);


// // concat() logic
// function concat (arr1, arr2) {
//     let returnArr = [];

//     arr1.forEach((val) => {
//         returnArr.push(val)
//     })
//     arr2.forEach((val) => {
//         returnArr.push(val)
//     })

//     return returnArr;
// }

// console.log(
//     concat(array1, array2)
// );



////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*
    findIndex() - The findIndex() method of Array instances returns 
    the index of the first element in an array that satisfies the provided testing function.
    If no elements satisfy the testing function, -1 is returned.
    if does not find returns -1

 It calls a provided callbackFn function once for each element in an array in ascending-index order, until callbackFn returns a truthy value. findIndex() then returns the index of that element and stops iterating through the array. If callbackFn never returns a truthy value, findIndex() returns -1.

    find() - The find() method of Array instances returns 
    the first element in the provided array that satisfies the provided testing function. 
    If no values satisfy the testing function, undefined is returned.

    It calls a provided callbackFn function once for each element in an array in ascending-index order, until callbackFn returns a truthy value. find() then returns that element and stops iterating through the array. If callbackFn never returns a truthy value, find() returns undefined
*/

//example
console.log(
    array1.findIndex((item) => item**2 === 25)
);
console.log(
    array2.find((item) => item**2 === 100)
);


// // findIndex() logic
// function findIndex(arr, fun) {

//        for(let i = 0; i < arr.length; i++) {
//         if (fun(arr[i])) {
//             return i;
//         }
//        }
     
//     return -1
// }

// console.log(
//     findIndex([2, 5, 0, 6], (value) => value > 4)
// );

// // find() logic
// function find(arr, fun) {
//     let i = findIndex(arr, fun);

//     if (i !== -1) {
//         return arr[i];
//     }

//     return undefined; 
// }

// console.log(
//     find([2, 5, 0, 6], (value) => value > 5)
// );
