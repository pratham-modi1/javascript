//js is connected to browser via console
//console log is used to print a message to console

console.log("Yashasvi Jaiswal and Kl Rahul opened the batting.");

//let us define variables, remember case sensitivity exists i.e 'a' & 'A' are different

names="Karun Nair";
age="34";
price="22,200,000";

console.log(names);
console.log(age);
console.log(price);

x=null;
y=undefined;

console.log(x);
console.log(y);


answer=false;
console.log(answer);



//if you define variable with either of these keywords: let,var,const  then u may or may not be able to redefine

// var : can be redeclared and updated
// let : cannot be redeclared but can be updates
// const : cannot be redeclared or updated also defining is necessary const apple; is wrong, val needed unlike let

let fruit="apple";
console.log(fruit);
fruit="banana";
console.log(fruit);


{ 
const player="ronaldo";    //when you apply {}, then variable within it, is only a variable for   this block
console.log(player);
}

{
const player="messi";
console.log(player);       //you can redeclare it since its being declared in a different block\
}


//to find datatype, type 'typeof variable-name' in console

let indigo=BigInt(12);
let violet=Symbol("Hello!");
console.log(indigo);
console.log(violet);

//there are '7' primitive datatypes : bintint  symbol  string  int  bool  undefined  null
//non primitive include objects(arrays and functions)

//let us declare object:

const student={                   //student is an object
    username:"pratham",           //obj is a collection of keys like cgpa age username etc.
    cgpa:8.78,
    age:19,

}

console.log(student);
console.log(typeof student);



console.log(student.username);
console.log(student["cgpa"]);

student["age"] = student["age"]+1;
console.log(student.age);
//const function cannot be redefined redeclared but keys of constant objs can be varied. 

