

/*
    Writing recurive factorial function
*/

function factorial(num) {
    let factorial = 1;
    for (let i = 2; i <= num; i++) {
        factorial *= i;
    }

    return factorial;
}

console.log(
    factorial(5)
);


function factorialRecurs(num) {
    if (num <= 1) {
        return 1;
    }

    return num * factorialRecurs(--num);
}

console.log(
    factorialRecurs(5)
);

/*
    factorial(5) 
        5 * fac(4)
            chen haskna blyaty
  vrodi jogi          
*/


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*
    Writing recursive array foreach function
*/

function foreach(array, fun) {

    for (let i = 0; i < array.length; i++) {
        fun(array[i], i)
    }

}


foreach([1, 5, 3, 7], (item) => {/*console.log(item)*/ });


function foreachRecurs(array, fun) {


    function loop(i) {
        if (i >= array.length) {
            return;
        }
        fun(array[i], i);
        loop(i + 1);
    }


    return loop(0);

}

foreachRecurs([1, 2, 3, 4, 5], (val, index) => {
    // console.log(val);
})


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


/*
    writing recursive pow function
*/

function pow(num, deg) {
    const staticNum = num

    if (deg === 0) {
        return 1;
    }

    for (let i = 1; i < deg; i++) {
        num = num * staticNum;

    }

    return num;
}

console.log(pow(2, 3));



// function powRecurs(num, deg) {
//     const staticNum = num;

//     function loop(i) {
//         if (i === deg) {
//             return num;
//         } 

//         num = num * staticNum;

//         loop(i + 1);
//     }

//     loop(1)
//     return num;
// }

function powRecurs(x, y) {

    if (y === 0) {
        return 1;
    }

    return x * powRecurs(x, y - 1);
}


console.log(
    powRecurs(5, 3)
);



/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* sum() function */

const array = [5, 12, 33, [100, 500, [1, 2]], 20, [1000, [1, 1]]];

function sum(arr) {

    return arr.reduce((aggr, val) => {

        if (Array.isArray(val)) {
            console.log(val);

            return aggr + sum(val);
        }

        return aggr + val;
    }, 0)

}

console.log(
    sum(array)
);


/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* strigify(json) function */

const obj = {
    user1: {
        name: "Hovsep",
        surname: "Aleksanyan",
        friends: {
            friend1: "Ashot",
            friend2: "Ando"
        }
    },
    user2: {
        name: "Mariam",
        surname: "Aleksanyan",
        friends: {
            friend1: "Ruzik",
            friend2: "Anna"
        }
    }
}


function stringify(object) {
    const keys = Object.keys(object);

    return keys.reduce((aggr, val) => {

        if ("object" === typeof object[val]) {

            return aggr += `${val}: {${stringify(object[val])}} `
        }



        return aggr += `"${val}": "${object[val]}", `;
    }, "")
}

console.log(
    stringify(obj)
);


// let a = {"name": "Hovsep", "surname": "Aleksanyan", {"friend1": "Ashot", "friend2": "Ando", }, }, {"name": "Mariam", "surname": "Aleksanyan", {"friend1": "Ruzik", "friend2": "Anna", }, }, 

let g = JSON.stringify(obj);

console.log(g);
