/* 
    //toUpperCase() - returns the string in upper case

    //toLowerCase() - returns the string in lower case

    //substring(startIdx, endIdx) - picks/gets a part of the string by start and end indexes. 
// vercvacy slsvigy henc demi tvac indexov bayc verjin indexy chi vercne, kvercne minchev tvyal indexy ynkac characternery // 
*/

function properName(name) {

    let result = name.substring(0, 1).toUpperCase() + name.substring(1, name.length).toLowerCase();

    return result;
}

console.log(
    properName("hoVSEp")
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 
    //split(sep) - veradarcnum e array vori mej kan text-i bajanvac masery.
    'sep' kntrenq te vor elementov kjarde texty,
    aysinqn ete dnenq 'a' amen a-ic araj u heto karandznanan u 'a'-n el chi exni vortev menq iranov enq jardel texty
*/

function toUpperAll(names) {
    let arr = names.split(" ");

    let upperArr = arr.map((i) => {
        return i.substring(0, 1).toUpperCase() + i.substring(1, i.length).toLowerCase();
    })

    return upperArr;

}

console.log(
    toUpperAll("hOvSEp ARMen arPINe MAriAm")
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
    //replaceAll(search, replaceText) - changes what we searched and returns a new string with that changes
    search - i mej cankacac ban karox enq grel, te 1 tar te amboxjakan bar 
// ka naev replace(a, b) vory poxum e menak arajin handipac search-y nayc All()-y poxum e bolory //
*/

let expectation = "Hoso is the best child in the family";
let reality = expectation.replaceAll("Hoso", "Mayush");
console.log(reality);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
    //search("") - returns the index of the 1st character of our search
*/

let famIndex = expectation.search("family");
console.log(famIndex);

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
    at(index) - retunts the character that is located at that current index we gave

    charAt(index) - the same as at() with some differences

    differences.
    at() - if the index is out of range, returns undefined
         - allows to use negative value for index
         - is newer(ECMAScript 2022)
         - works with both arrays and strings
    charAt() - if index is out of range returns empty string (0) 
             - cannot use negative index values
             - works with only strings
*/

let atMethod = "This allows to use positive and negative values";// negative starts counting from the end

console.log(
    "5 index is '" + atMethod.at(5) + "' and the -5 is '" + atMethod.at(-4) + "'"
);

console.log(
    "5 index is '" + atMethod.charAt(5) + "' and the -5 is '" + atMethod.charAt(-4) + "'"
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 
    //concat(str1, str2, ...) - just connects strings together as we do with '+' or 'template literals'
*/


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 
    //startsWith(searchString, startPosition) - checks wheter or not the string begins with the characters of a specified string
    method starts searching from startPosition(default value is 0)

    //endsWith(searchString, endPosition) - checks wheter or not the string end with searchScring (returns true/false)
    endPosition is optional. Default endPosition is string.length (searchString's last character's index + 1
    *searchString cannot be regEx. searchString is case-sensetive
*/

console.log(
    atMethod.endsWith("negative")
);
console.log(
    atMethod.endsWith("and", 31)
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 
    //includes(searchString, startIndex) - checks wheter or not the string includes the substring we gave
    searchString is case sensetive and cannot be a regEx
    startIndex is the index the method starts to search (default it's 0)
*/

let str = "JavaScript is a nice programming language.";
console.log(
    str.includes("Script", 5)
);
console.log(
    str.includes("Script", 4)
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* 
    //indexOf(searchString, position) - returns the index of the first occurrence of the searchString
    searchString is case sensetive and cannot be regex
    position is the index it starts from it to search
    if position index is greater than strings length, indexOf() is not gonna search at all
    if position index is less than 0, it behaves like it would be 0
    if we search for empty string, it returns position's value

    //lastIndexOf() - returns the index of the last occurrence of the searchString// starts counting from the end
*/

let sst = "My house is more expensive than your house";

//regular
console.log(
    sst.indexOf("house") + "\n", 
    sst.lastIndexOf("house") 
);

// with position regular
console.log(
    sst.indexOf("house", 3) + "\n", // kvercne arajiny vordev kashxati 3 - verj
    sst.lastIndexOf("house", 38) // kvercne verjiny vorder kashxati 38 - skizb(0)
);

// with position not found
console.log(
    sst.indexOf("house", 5) + "\n", // vercnegy erkrord house -y // kashxati 5 ic sksac minchev verj
    sst.lastIndexOf("house", 30) // vercnegy skzbi house-y // kashxati sksac 30ic depi 0
);

// undefined
console.log(
    sst.indexOf("brat") + "\n",
    sst.lastIndexOf("bro")
);


////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*

*/