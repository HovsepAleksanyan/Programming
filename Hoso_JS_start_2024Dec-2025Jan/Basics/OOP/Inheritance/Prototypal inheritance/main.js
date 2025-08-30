const a = {
    name: "Joe",
    age: 100
};

const b = {
    lastName: "JackSon"
};

// const c = {
//     age: 19,
//     showAge() {
//         console.log(this.age);
//     }
// };

// // do not use values that start with _ it is none of your business bro
// a.__proto__ = b;
// b.__proto__ = c;  

// a.showAge(); // 100

// delete a.age;
// a.showAge(); // 19 - because a does not have age but inherits from b that inherits from c

// /* a inherits values but does not have them, so if we print a we are going to see only the values a have but not the values a inherits*/

//////////////////////

/* 1st way to inherit */
const ab = Object.create(b);
ab.name = "Valod";
console.log(ab.name);
console.log(ab.lastName);

/* 2nd way to inherit */
function A() {
    // this = {}
    // this.__proto__ =  A.prototype

    this.name = "Bob";

    // return this
}
A.prototype = b;
const ab2 = new A();
console.log(ab2.name + " " + ab2.lastName);

//////////////////////
/* const obj = {} ==> new Object() */

console.log(A.prototype);
A.prototype.a = a;
console.log(A.prototype);

//////

Object.prototype.toString = function () {
    alert("Changed toString");
}

ab.toString()