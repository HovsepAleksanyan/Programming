// վարժություն 1
//   -Մաքրեք այս կոդը
//   -Ինչ է արդյունքը?

const a = {
    age: 22,
    name: "Joe",
    getName: function () {
        return this.name;
    },
    getAge: () => this.age ////

};

console.log(a.getName()); // Joe
console.log(a.getAge()); // undefined, because arrow funcion gets it's this from parent function. 
// There is no parent function for it so it takes global object as this


////////////////////////////////////////////////////////////////////////////////////////////////////////

// վարժություն 2
//   -Մաքրեք այս կոդը
//   -Ինչ է արդյունքը?

window.name = "Khachatur"; // this.name = "Khachatur"

const f = () => this.name; // the this is the window global object because it is created in it and does not matter how you call it.

const b = {
    name: "Mike"
};

console.log(f.call(b)); // khachatur


////////////////////////////////////////////////////////////////////////////////////////////////////////

// վարժություն 3
//   -Մաքրեք այս կոդը
//   -Ինչ է արդյունքը?

function fun() {
    return () => this.age; ////
}

const c = {
    age: 22
};

const z = fun.call(c);
console.log(z()); // 22 because we give to fun function c as this and the arrow function gets it from it's parent function


////////////////////////////////////////////////////////////////////////////////////////////////////////

// վարժություն 4
//   -Մաքրեք այս կոդը

let j = [5, 40, 29, 44, 33];

function o() {
    let k = [];
    j.forEach(function (val) {
        k.push(val + 1);
    });

    let z = k.filter(function (val) {
        return val % 2 === 0;
    });

    return z;
}

console.log(o());

// optimized
function o2(arr) {
    return arr.map((val) => val + 1).filter((val) => val % 2 === 0);
}

console.log(o2(j));
