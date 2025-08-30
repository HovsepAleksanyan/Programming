const person = {
    name: "Hovsep",
    surname: "Aleksanyan",
    age: 19,
    number: 8185641234
};

/* 
    Object.keys()-vercnum e objecti banalinery
    Object.values()-vercnum e objecti arjeqnery
*/

function strFy(obj) {
    let str = "";
    let keys = Object.keys(obj);

    keys.forEach((key,) => {
        let value = obj[key];

        str += `${key}:${value}, \n`;
    })

    str = `{\n${str}}`
    return str;
}

console.log(
    strFy(person)
);
 
////////////////////////////////////////////////////////////

/*
    JSON.stringify() - object-y veracum e text-i
    JSON.parse() - strigify exac text-y veracnum e object-i

    JSON.stringify()
*/

let stringified = JSON.stringify(person, undefined, 2); // 3rd parameter-y 'space'-n e bac-y yanim
let parsed = JSON.parse(stringified)

console.log(person);
console.log(stringified);
console.log(parsed);
