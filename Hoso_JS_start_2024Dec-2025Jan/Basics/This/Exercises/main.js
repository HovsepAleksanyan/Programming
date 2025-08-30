// վարժություն 1
// Փոխեք այս կոդը այնպես, որ այն alert անի 45

// const a = {
//     age: 23,
//     foo: function (arr) {
//         arr.forEach(function (val) {
//             alert(this.age + val);
//         }, this); // Mitqy context poxanceln e. prosty this-y vorpes thisArg foreach- i kam bind kenenq this-ov
//     }
// };
// a.foo([22]);

// --------------------------------------------------------------------------

// վարժություն 2
// Ի՞նչը alert կարվի էկրանին և ինչու

// function zoo() {
//     alert(this.age);
// }
// const b = {
//     age: 44
// };
// const a = {
//     age: 23,
//     foo: zoo.bind(b)
// };
// a.foo();

// --------------------------------------------------------------------------

// վարժություն 3
// Փոխեք այս կոդը այնպես, որ այն alert անի "Mike"

// const a = {
//     name: "Joe",
//     f: function () {
//         alert(this.name);
//     }
// }
// const b = {
//     name: "Mike"
// };

// // 1
// a.f.call(b); // 1. call function-v poxum enq this-y

// // 2
// const c = a.f.bind(b); // 2. bind kenenq b obj-ov u kkanchenq et stacvac function-y vori context-y b-n e u takic kashxati a.f -y 
// c();

// a.f();

// --------------------------------------------------------------------------

// վարժություն 4
// Փոխեք այս կոդը այնպես, որ այն ստեղծի նոր Person օբյեկտ

// function Person() {
//     this.name = "Mike";
//     this.age = 33;
// }
// const a = new Person(); // Avelacnum enq new keyword-y vory tuyl e talis stexcel obj. Ashxatacnum e constructor function-y
// console.log(a);

// --------------------------------------------------------------------------

/*
 վարժություն 5
 Փոխեք կոդը այնպես, որ ֆունկցիայի 
 գործառույթում this լինի undefined:
*/
"use strict" // avelacnum enq use strict qani vor strict ode - um global this - poxaren stanum e undefined
function func() {
    console.log(this);
}
func.call();