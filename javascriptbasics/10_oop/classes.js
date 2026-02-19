// Prototypes in JS   (read from line 39)

// A JavaScript object is an entity having state and behavior (properties and methods).

// JS objects have a special property called prototype.

// We can set prototype using __proto__

// If object & prototype have the same method, 
// the object's method will be used.

const student = {
    fullname:"pratham modi",
    marks:93,
printMarks(){
    console.log("marks are", marks);
}
};

console.log(student);
console.log(student.printMarks);

////////////////////////////////////////////////////////////


const employee = {
  calcTax : ()=> {
    console.log("tax rate is 10%");
  }
};

const karanArjun = {
  salary: 50000,
};

karanArjun.__proto__ = employee;

console.log(karanArjun.calcTax);
/*his code demonstrates how to use prototypes in JavaScript. The employee object has a method calcTax. The karanArjun object is assigned employee as its prototype using the __proto__ property, allowing karanArjun to access the calcTax method through prototype inheritance.*/


/*In JavaScript, every object has a hidden internal property called [[Prototype]] (commonly accessible as __proto__).
This prototype is itself an object, and it can have its own properties and methods.

When you try to access a property or method on an object:

JavaScript first checks if that property exists on the object itself.

If it doesn’t, it looks at the object’s prototype.

If not found there, it keeps going up the prototype chain until it reaches the end (null).

This is called prototype chaining and is the basis for inheritance in JavaScript.

*/

const animal = {
    eats: true,
    walk() {
        console.log("Animal walks");
    }
};

const rabbit = {
    jumps: true
};

// Make rabbit inherit from animal
rabbit.__proto__ = animal;

console.log(rabbit.eats); // true (from animal)
rabbit.walk();           // Animal walks
console.log(rabbit.jumps); // true (own property)


//Here, rabbit inherits properties from animal via its prototype


class ToyotaCar {

  constructor(mileage){
    console.log("creating new object");
    this.mileage=mileage;
  }
  
    start() {
        console.log("start");
    }

    stop() {
        console.log("stop");
    }

    setBrand(brand) {
        this.brandname = brand;
    }
}

let fortuner = new ToyotaCar(12);
fortuner.setBrand("ABC");
console.log(fortuner);



let lexus = new ToyotaCar(13);
lexus.setBrand("lexus123");
console.log(lexus);   


console.log(lexus.start);


// Inheritance in JavaScript

// Inheritance is passing down properties & methods from parent class to child class.

// Parent class definition
class Parento {
    // properties and methods of Parent
}

// Child class inherits from Parent
class Childo extends Parento {
    // properties and methods of Child
    // If Child & Parent have the same method, Child's method will be used (Method Overriding)
}

// Example of method overriding:
// If both Parent and Child have a method with the same name,
// the Child's version will override the Parent's version when called from a Child instance.

class Parent {
    hello() {
        console.log("hello");
    }
}

class Child extends Parent {}

let obj = new Child(); 
//new Child() is the syntax used to create a new instance (object) of the Child class in JavaScript.
console.log(obj.hello());





//


class Person {
  constructor(){
    this.species = "homosapiens";
  }
    eat() {
        console.log("eat");
    }

    sleep() {
        console.log("sleep");
    }
}

class Engineer extends Person {        //khudki properties + engg ki properties
    work() {
        console.log("solve problems, build something");
    }
}

let shraddhaObj = new Engineer();

console.log(shraddhaObj.sleep());

let p1 = new Person();
let p2 = new Engineer();
console.log(p2);
console.log(p1);
    

class Engineer2 extends Person {      
    
  constructor(branch){

super();//to invoke parent class constructor// compulsory even if non parameterized

    this.branch=branch;      
      //if u dont add super then ref errorata
      //ReferenceError: Must call super constructor first then only khudka constructor
}

work() {
        console.log("heheboi");
    }
}

let woof = new Engineer2("chemical")
console.log(woof);


//new eg

class Person1 {
    constructor(name) {
        this.species = "homosapiens";
        this.name = name;   // assign the name parameter here
    }

    eat() {
        console.log("eating yum nomnomnom");
    }
}

class Engineer3 extends Person1 {      
    constructor(name, branch) {
        super(name);          // call parent constructor with name
        this.branch = branch; // assign branch parameter
    }

    work() {
        console.log("heheboi");
        
    }
}

let woof1 = new Engineer3("pratham", "CSE");
console.log(woof1);
