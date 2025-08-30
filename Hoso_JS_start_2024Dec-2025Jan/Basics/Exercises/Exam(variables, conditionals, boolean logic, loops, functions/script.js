/* 1 */
// What is JavaScript?

// JavaScript is a programming language for createing interactive websites and web applications;

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 2 */
// What is a variable? Provide an example of how to create it?

// Variable is a 'box'? in what we can place/keep values?
// let state = 'idk maan';

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 3 */
// What values have we learned?

// string, number, array, function, boolean

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 4 */
// What is the value of a variable before it has been assigned a value?

// it's 'undefined'

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 5 */
// What comparison operators have we learned?

// <, >, ==, ===, =<, =>

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 6 */
// What are functions?  Provide examples of how to use them.

// Functions are blocks of code that we cat use multiple times in different situations, also they are values, we can

/* */
// let multiply = function (a, b) {
//     let result = a * b;

//     return result;
// }

// alert(multiply(5, 10));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 7 */
// What math operators do we know?

// +, -, *, /, **, ++, --, % ??

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 8 */
//  How can we concatenate strings?

// let a = 'like';
// let b = 'this';
// let ab = 'We can do it ' + a + ' ' + b;
// alert(ab);

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 9 */
// How can we convert from string to number and number to string?

/* string to number */
// let snum = '20';
// let num = +snum;
// //or
// let num1 = parseInt(snum);
// console.log(num, num1);

/* number to string */
// let num = 30;
// let strNum = num.toString();
// console.log(typeof (strNum));
// // or
// let strNum1 = num + "";
// console.log(typeof (strNum1));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 10 */
// What boolean operators do we know?

// !, ==, ===

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 11 */
// How does if/if else/else work?  Please provide an example.

// let num = 10;

// if (num % 2 === 0) {
//     alert('The number ' + num + " is even");
// } else {
//     alert('The number ' + num + " is odd");
// }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 12 */ /* 13 */
// How can we create a loop in our code?  Please provide an example.
// How do we create, read, edit and know the length of an array?  Please provide an example

// let arrNum = [10, 3, 5, 4, 7, 8, 24, 16, 45, 24, 11, 23, 44];
// let arrE = [];
// let arrO = [];
// let j = 0;
// let k = 0;

// for (let i = 0; i < arrNum.length; i++) {

//     if (arrNum[i] % 2 === 0) {
//         arrE[j] = arrNum[i];
//         j++;
//     } else {
//         arrO[k] = arrNum[i];
//         k++;    
//     }

// }

// console.log(arrE);
// console.log(arrO);

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 4 */
// What is a multidimensional array?  Please provide an example.

// If an array has an array(s) inside it, it is a multidementional array

// let array = [
//     'this',
//     'is',
//     1,
//     [
//         'example',
//         'of',
//         ['multidementional', ['array']]
//     ],
//     'yby ap jan',
//     'this is',
//     true
// ];

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 15 */
// Write a program that prompts a user for their age.  If the submitted age is less than 10, show an alert “hi”.  If the age is greater than or equal to 10 but less than 18, alert “hello”.  In all other cases, alert “greetings”.

// let userAge = parseInt(prompt("How old are you?"));

// if (userAge >= 10 && userAge < 18) {
//     alert('hello(<18)');
// } else if (userAge < 10) {
//     alert('hi(<10)');
// } else {
//     alert('Greetings(>18)')
// }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 16 */
// Write a program that keeps asking the user for a number.  When the user writes exit, show an alert that has the sum of all previously typed numbers in it and end the program.

// let sum = 0;

// while (true) {
//     let userRespond = prompt("");
//     if (userRespond === 'exit') {
//         alert(sum);
//         break;
//     } else {
//         sum += +userRespond;
//     }
// }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 17 */
// Write a function called computeTriangleArea that takes the base and height of a triangle and returns the computed area of the triangle.  Example: computeTriangleArea(2, 9); should return 9 as the result.

// function computeTriangleArea(height, base) {
//     let area = height * base / 2;
    
//     return area;
// }

// alert(computeTriangleArea(2, 9))

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 18 */
// Write a function called reverse that takes an array and returns a new array that has the same values as the original array but sorted in the reverse order.  Example:  reverse([1, 2, 3, 4]); should return an array like this: [4, 3, 2, 1]

// function reverse(arr) {
//     let reversedArray = [];
//     let j = arr.length - 1;

//     for (let i = 0; i < arr.length; i++) {
//         reversedArray[j] = arr[i];
//         j--;
//     }

//     return reversedArray;
// }

// console.log(reverse([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 19 */
//  Write a function called average which, given an array of numbers, returns the average (or mean) of these numbers.  Example: average([4, 3, 6, 10, 2]); should return 5

// function average(arr) {
//     let sum = 0;
//     let quanitityOfNumbers = arr.length;

//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i]
//     }
//     let result = sum / quanitityOfNumbers;

//     return result;
// }

// console.log(average([1, 5, 10, 4]));

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 20 */
//   Write a function called factorial that takes a number and returns the factorial of that number.   Remember, factorial says to multiply all whole numbers from our chosen number down to 1.  Example: factorial(5) should return 120

// function factorial(num) {
//     let fctal = 1;

//     for (let i = 1; i <= num; i++) {
//         fctal *= i;
//     }

//     return fctal;
// }

// console.log(factorial(5));
