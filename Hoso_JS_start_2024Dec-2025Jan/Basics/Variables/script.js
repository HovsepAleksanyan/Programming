/* variables are boxes for storing data */


// always use const if you know that the value will not change
// var has functional scope
// let and const have block scope

function sayAge(value) {
 
    if (value > 18) {
        var message = "Wow you are an adult";
    } else if (value < 10) {
        let ms = "You are a kiddo";
    }

    console.log(message); // can acces because var-s scope is the function so we can asses the var anywhere in this function
    // console.log(ms); // Cant acces because let is in the if scope
}

sayAge(19);






// also
let w = "This is not in the window";
var wsw = "This is in the window";

console.log(window.wsw);
console.log(window.w);
// variables created with var become a property of the global object





// here is one more difference between let and var
// actually there are more but these are the most importants

console.log(i); // undefined
// console.log(j); // error


var i = 5;
let j = 14;

// you can't use let before initialization
// but you can use var beacuse it's like placing the declaration of the var on the top, so that's why it has undefined value



/* There are more differences between them you can learn about that in the js references */
