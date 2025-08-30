// /*
// Create a function called transform which takes an array of objects of this form:

//     [
//        {fn: "Joe", ln: "Mikaelyan", ph: "039 323 233", gender: "male" },
//        {fn: "Mike", ln: "Hovsepyan", ph: "039 323 233", gender: "male" },
//        {fn: "Jane", ln: "Karapetyan", ph: "039 323 233", gender: "female" },
//        {fn: "Jill", ln: "Isahakyan", ph: "039 323 233", gender: "female" }
//     ]

// The function should filter the list down to only those whose gender value is “female” and return an array with those objects transformed into the following form:

//     [
//        {firstName: "Jane", lastName: "Karapetyan", phone: "039 323 233", gender: "female" },
//        {firstName: "Jill", lastName: "Isahakyan", phone: "039 323 233", gender: "female" }
//     ]
// */

// const users = [
//     { fn: "Joe", ln: "Mikaelyan", ph: "039 323 233", gender: "male" },
//     { fn: "Mike", ln: "Hovsepyan", ph: "039 323 233", gender: "male" },
//     { fn: "Jane", ln: "Karapetyan", ph: "039 323 233", gender: "female" },
//     { fn: "Jill", ln: "Isahakyan", ph: "039 323 233", gender: "female" }
// ];

// function transform(usersArray) {
//     const filteredUsers = usersArray.filter((user) => {
//         return user.gender === "female";
//     }).map((user) => {
//         return {
//             "firstName": user.fn,
//             "lastName": user.ln,
//             "phone": user.ph,
//             "gender": user.gender
//         }
//     })

//     return filteredUsers;
// }

// transform(users);


// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// /*
// Create a function called getAvgAgeByColor that takes an array of objects about people and a hair color.  The function should return the average age of everyone in the array with the given hair color.

// Example:

//     getAvgAgeByColor([
//         {name: "Joe", age: 13, hairColor: "red"}, 
//         {name: "Mike", age: 10, hairColor: "brown"}, 
//         {name: "Jane", age: 4, hairColor: "red"}, 
//         {name: "Susan", age: 30, hairColor: "brown"}
//     ], "brown"); 
//     // should return 20, the average age of everyone who’s hair color is brown
// */

// const people = [
//     { name: "Joe", age: 13, hairColor: "red" },
//     { name: "Mike", age: 10, hairColor: "brown" },
//     { name: "Jane", age: 4, hairColor: "red" },
//     { name: "Susan", age: 30, hairColor: "brown" }
// ];

// function getAvgAgeByColor(peopleArr, color) {
//     const filteredUsers = peopleArr.filter((person) => {
//         return person.hairColor === color
//     });

//     const average = filteredUsers.reduce((aggr, user) => {
//         return aggr += user.age;
//     }, 0) / filteredUsers.length

//     return average;
// }

// console.log(
//     getAvgAgeByColor(people, "red")
// );


// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// /*
// Create a function called getPersonWithMostFriendsByName that returns the name of the person 
// who has the most number of friends with the given name.

// Example:

//     getPersonWithMostFriendsByName([
//      {
//       name: "Joe", 
//       friends: [
//     {name: "Susan", age: 12}, 
//     {name: "Jane", age: 43}, 
//     {name: "Susan", age: 33}
//        ]
//         }, 
//      {
//       name: "Liz", 
//       friends: [
//     {name: "Mila", age: 12}, 
//     {name: "Susan", age: 43}, 
//     {name: "Jane", age: 33}
//        ]
//         },
//     {
//       name: "Mike", 
//       friends: [
//     {name: "Susan", age: 12}, 
//     {name: "Susan", age: 43}, 
//     {name: "Susan", age: 33}
//        ]
//         }
//     ], "Susan"); // should return “Mike”, since he has most number of friends named Susan
// */

// const peopleArr = [
//     {
//         name: "Joe",
//         friends: [
//             { name: "Jack", age: 12 },
//             { name: "Jane", age: 43 },
//             { name: "Susan", age: 33 }
//         ]
//     },
//     {
//         name: "Liz",
//         friends: [
//             { name: "Mila", age: 12 },
//             { name: "Susan", age: 43 },
//             { name: "Susan", age: 33 }
//         ]
//     },
//     {
//         name: "Mike",
//         friends: [
//             { name: "Susan", age: 12 },
//             { name: "Susan", age: 43 },
//             { name: "Susan", age: 33 }
//         ]
//     }
// ]

// function getPersonWithMostFriendsByName(people, friendName) {
//     const filteredUsers = people.map((person) => {
//         return {
//             name: person.name,
//             count: person.friends.filter((friend) => friend.name === friendName).length
//         }

//     });

//     const result = filteredUsers.reduce((aggr, user) => { // stex kvercne arajin andamy u khamemate myusi het, vorn or mec exav 'aggr'-in et arjeqy kuda u tpes minchev verj u arden vorn or exav mex et kveradarcne vorpes function-i ardyunq
//         if (user.count > aggr.count) {
//             return user
//         }

//         return aggr;
//     })

//     return result.name
// }

// console.log(
//     getPersonWithMostFriendsByName(peopleArr, "Susan")
// );


// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// /*
// Write a function removeAtIndex which takes an array and returns a nsew array with the value at the given index removed.

// Example:

//     removeAtIndex([5, 10, 15, 20], 2); // should return [5, 10, 20]
// */

// function removeAtIndex(array, idx) {

//     const filteredArr = array.filter((val, i) => {
//         return i !== idx;
//     })

//     return filteredArr;
// }

// console.log(
//     people, removeAtIndex(people, 0)
// );


// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// /*
// Use the search function to create a function called find that
// takes an array of objects and a search string and returns an array containing 
// all objects that have a value for which the given search string exists. 
// Assume that none of the objects in the input array references any other objects or arrays. 
// */

// const fruits = [
//     { name: "Apple", color: "red" },
//     { name: "Banana", color: "yellow" },
//     { name: "Orange", color: "orange or red" },
//     { name: "Apple", color: "yellow" }
// ]

// function find(array, text) {

//     const filteredArr = array.filter((obj) => { // {name: "apple", color:"red"}
//         const values = Object.values(obj); // ["apple", "red"]
//         for (let i = 0; i < values.length; i++) { // hertov kvercne amen meky
//             if (values[i].search(text) !== -1) { // search kene mer tvac text-y (vordev krna 1 barm che isk mezi metq e nayenq parunakum e text-y te che)
//                 return true; // ete parunakum e kveradarcnenq true aysinqn et pahin vercrac obj-n kerta kmtni en array-i mmej vorn or filter-y kveradarcne
//             }
//         }
//         return false; // isk ete chi parunake ciklic durs kelni kancni myus gorcoxutyany vory false kveradarcne aysinqn et obj-n chi mtni filter-i veradarcrac arr-i mej
//     });

//     return filteredArr;
// }


// console.log(
//     find(fruits, "red"),
//     find([
//         { title: "White Fang", author: "Jack London" },
//         { title: "The Adventures of Tom Sawyer", author: "Mark Twain" }
//     ], "Twain")
// );


// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// /*
//     Create a function called magic which accepts an object and
//     returns a new object where the keys have become the values and the values have become the keys.
// */

// const tmpObj = {
//     name: "Hovsep",
//     surname: "Aleksanyan",
//     age: 19,
//     phone: "8184290049",
// }

// function magic(obj) {

//     return Object.keys(obj).reduce((aggr, key) => { // vercnegy key-erov array-y u amenqi vrayov kfra

//         return aggr = { ...aggr, [obj[key]]: key }      // u aggr-in kuda popoxvac key-value ov arjecnery u verjum kveradarcne aggr-y

//     }, {})

//     /* 
//     stex variable chka qanzi ete menq kstexcenq popoxakann u me angam mekic kogtagrocenq el imast chka sarqelu.
//     spes aveli karch e u lav
//     */

// }

// console.log(magic(tmpObj));


// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// /*
// Create a function, called diamond, that makes a string that looks like a diamond where the height of the diamond is of the given odd number.  The given number is always a positive, whole, odd number.

// Hint: remember that "\n" causes a new line in the rendering

// Example: 

//     function diamond(height) {
//         // ... your logic goes here ...
//     }

//     alert(diamond(5)); // should show the following

//     //   *
//     //  ***
//     // *****
//     //  ***
//     //   *
// */

// // function print(count) {
// //     let str = "";
// //     for (let i = 0; i < count; i++) {
// //         str += "*";
// //     }
// //     return str;
// // }

// // function diamond(height) {


// //     for (let i = 0; i <= height; i++) {

// //         console.log(print(i));


// //         if (i === height) {
// //             for(let j = --height; j >= 0; j--) {
// //                 console.log(
// //                     print(j)
// //                 );

// //             }
// //         }

// //     }


// // }

// // diamond(5);


// //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


// /*
// Ստեղծել max անունով ֆունկցիա, որը կվերադարձնի տրված զանգվածի ամենամեծ թիվը
// Օրինակ՝    max([5, 28, 99, 23, 100, 32]); // վերադարձնում է 100
// */

// const arrNum = [15, 32, 98, 100, 100, 456, 421];

// function findMaxMin(arr) {

//     const max = arr.reduce((aggr, num) => {
//         if (num > aggr) {
//             return num;
//         }

//         return aggr;
//     }, arr[0]) 
//     /* 
//     aveli lav e arjeq chtanq aggr-in u inqy vercne arr[0] vororvhetev 
//     ete tanq arr[0] heto num-n el kvercne arr[0] u irar het khamemate. 
//     isk ete chtanq num-y kvercne arr[1]
//     */

//     const min = Math.min(...arr);

//     return {maxNumber: max, minNumber: min};
// }

// console.log(findMaxMin(arrNum));


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
