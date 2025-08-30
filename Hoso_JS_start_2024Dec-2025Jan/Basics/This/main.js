function foo(txt, num) {
    if (this.name !== undefined && this.surname !== undefined) {
        console.log(txt + " " + this.name + " " + this.surname + "--" + (num === undefined ? "" : num));
    } else {
        console.log(this);
    }
}

let person = {
    name: "Joe",
    surname: "Smith"
};

/* */
person.foo = foo;
person.foo("My name is"); // 'this' = person object


/* */
foo() // 'this' = window object


/* 
    function.call() - the first argument passed becomes the function's this (arguments are passed ony by one)
 */
foo.call(person, "|This is call function|") // 'this' = the 1st argument passed


/*
    function.apply() - same as call(), 'this' = the 1st argument passed, but arguments are passed in an array
*/
foo.apply({ ...person, age: 50 }, ["|arg is passed in array|"])


/* 
    function.bind() -  returns new function with the 'this' we gave as the argument
*/
let binded = foo.bind("'this' passed with 'bind'");
binded();

// // bind logic
// let tmpPerson = {
//     name: "Hovsep",
//     surname: "Aleksanyan"
// };

// function tmpBind(fun, context) {
//     return function (...args) { // this function let's say is the tmpBinded // ...args gets arguments and puts in array
//         fun.call(context, ...args); // ...args pulls out arguments from array and puts one by one
//         // fun.apply(context, args); // apply would be better choice becaues it gets array not single values
//     }
// }

// let tmpBinded = tmpBind(foo, tmpPerson);

// tmpBinded("|This is bind function logic|", 50);


/*
    new Object() - 
*/

function Person() { // function constructor used to create objects
    // creates new .this = {} //for example and returns it
    /* this = {} */

    this.name = "Joseph",
    this.surname = "Smith"
    
    /* return this */
}   

const objPerson = new Person();
console.log(objPerson);


console.log(JSON);
