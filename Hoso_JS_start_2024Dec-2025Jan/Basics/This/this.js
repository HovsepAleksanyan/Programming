/* 
    'this' refers to the context a function is executed 
*/

/* 
    In non-strict mode 'this' is always an object as 'this substitution' makes sure of it.
    Setting non-object values as 'this' in non-strict mode it gets substituted  as..
    undefined / null => global object
    number / string /    |
    boolean / bigint /   | => wrapper object 
    symbol               |
*/

function foo(ms) {
    console.log(`%c${ms}`, "color:red; font-weight:bold", this);
}

const obj = {
    day: 27,
    month: 7,
    year: 2025
};


/***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***/

///////////
obj.foo = foo;
obj.foo("When a function is called as an object method, the 'this' refers to that object"); // The function as 'this' gets the object befoe '.'


///////////
foo("When a function is called as standalone(regular call), the'this' refers to the global object(non-strict), undefined(strict-mode)");
// The 'this' refers to global object, 'window' in non-strict mode in browsers, 'undefined' in strict mode, and 'global' in node.js


///////////
foo.call({ name: "Function.prototype.call()" }, "We can use .call() method to set the 'this' value for a particular call and pass arguments one by one");
// Using call method we call it with the 'this' value we want and pass arguments one by one


///////////
foo.apply({ name: "Function.prototype.apply()" }, ["We can use .apply() as the .call(), but the arguments are passed in an array"]);
// Using apply method we call it with our chosen 'this' and pass arguments in array. apply method automatically spreads the values


///////////
const fooBound = foo.bind({ name: "Function.prototype.bind()" }); // We use bind to create a function with our 'this'. We can also pre-pass arguments if we want
fooBound("We can use the .bind() method to create a new function with the 'this' value we attached. Once bound, 'this' will never change, no matter how the function is later called.");



//// 'this' substitution
console.log("%cIn 'strict-mode' 'this' can refer to any value but in 'non-strict' mode => ", "color:blue; font-weight:bold");

foo.call(null, "'undefined' and 'null' get substituted with 'globalThis'(window) ");
foo.call(2005, "'number', 'string', 'boolean', 'bigInt' and 'symbol' get substituted with their wrapper object ");

/***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***/
// this in arrow functions, constructions and later this in oop


/***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***/

//// 'this' in arrow functions
console.log(
    "%cWhen a function is defined, it creates a closure over the surrounding scope. Arrow functions also inherit the this value since they don't have their own.",
    "color:blue; font-weight:bold"
);


function regFunc() {
    console.log(this + " Regular function is called as an obj method, so the 'this' is the obj"); // 'this' is not determined yet, it does when the function is called 
}

const arrowFunc = () => {
    console.log(this + " Arrow function inherits 'this' from outer scope(window)"); // does not have it's own 'this', so inherits from surrounding scope, in this case 'window' object
}

const o = {
    regular: regFunc,
    arrow: arrowFunc,
    name: "Behavior of 'this' in regular and arrow functions."
}

o.regular();
o.arrow();


/***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***//***/



// temaic durs
/*

const obaaj = {
    name: 'asdas',
    hi: function () {
        alert(this.name)
    }
} 

obaaj.hi(); // prints name cause we call it with . and function gets the object as this
const a = obaaj.hi; 

a(); // prints undefined as we call it independently, although we wrote a = obaaj.hi that's just a reference to that function so when calling it the this decides and in this caase it is window global object


# here if we write arrow function the this will be the global object,
# because the arrow functuon inherits from the 
# 'surrounding lexical scope' which can be created by
# functions, scopes/{}(let, const), modules, classes ... , 
# but objects do not create lexical scope



*/