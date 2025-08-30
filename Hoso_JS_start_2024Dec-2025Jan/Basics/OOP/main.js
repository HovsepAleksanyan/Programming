// const person1 = {
//     name: "Joe",
//     lastName: "Jaspers",
//     age: 55,
//     friends: [],
//     getFullName() {
//         return this.name + " " + this.lastName;
//     }
// };

// const person2 = {
//     name: "Mike",
//     lastName: "Jackson",
//     age: 46,
//     friends: []
// };

// let s = person1.getFullName();

// alert(s)

function Person(name, surname, age) {
    this.name = name;
    this.surname = surname;
    this.age = age;
    this.getFullName = () => {
        return this.name + " " + this.surname;
    };
}

const person3 = new Person("Hoso", "Aleksanyan", 19);
alert(person3.getFullName());