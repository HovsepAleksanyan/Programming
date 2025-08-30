class Animal {
    constructor(name) {
        this._name = name; // if we use _ before var name other programmers understand they are not supposed to touch that
    }

    toString() {
        return this._name;
    }
}

class Dog extends Animal {
    constructor (name, age) {
        super(name);
        this._age = age;
    }
    talk() {
        console.log(this._name + " says woof");
    }
    toString(){
        return "Dog " + this._name + " is " + this._age + " years old"
    }
}

class Cat extends Animal {
    talk() {
        console.log(this._name + " says Meow");
    }

    strSup() {
        return super.toString();
    }
}

const dog1 = new Dog("Jeko");
const cat1 = new Cat("Gugush");

alert(dog1);// calls the dog class's toString function
dog1.talk();
alert(cat1);  // calls the extended class's toString because it does not have
cat1.talk();

alert(cat1.strSup()) // calls Animal's toString because in the strSup function we erturns parent's toString function 

/*
    this.anyMethod() - calls the current classes function if it has it,
                       if dooes not have it then calls parent's function
    
    1.
    super.anyFuntion() - calls parent's function// super = parent
    2.
    super() - calls parent classes constructor function
*/      

const dog2 = new Dog("Rex", 10); // using parent's constructor
console.log(dog2.toString());
/////////

dog2 instanceof Dog; // returns true, because dog2 is creted from Dog class
dog2 instanceof Cat; // false, becaues dog2 is created from Dog class
dog2 instanceof Animal // true, becaues it is created also from Animal beacues Dog extends from Animal

