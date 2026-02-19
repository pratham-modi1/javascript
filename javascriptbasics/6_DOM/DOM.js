//all part post line50 is important rest not much just gpt
alert("Welcome");

console.dir(window.document);


//used to do html in js
console.dir(window.document.childNodes[0]);
console.dir(window.document.childNodes[1]);

console.dir(document.body.childNodes[0]);


console.dir(document.body.childNodes[1]);
document.body.childNodes[5].innerText = "abcd";

/* DOM MANIPULATION

SELECTING BY ID : document.getElementById("my id")                Element not Elements
SELECTING BY CLASS : document.getElementsByClassName("my class")
SELECTING BY TAG : document.getElementsByTagName("my tag")

*/

let headingvariable = document.getElementById("headerrr");
console.dir(headingvariable);

let classs = document.getElementsByClassName("hehe");
console.dir(classs);   //class keyword reserved

let taggos =document.getElementsByTagName("p");
console.dir(taggos);


//even better would be to use query selector
// document.querySelector("class/tag/id")     it returns first element
// document.querySelectorAll("class/tag/id")  it returns a node list

let firstel =  document.querySelector("p");                 //tag
console.dir(firstel);
let secondel =  document.querySelectorAll("p");
console.dir(secondel);

let thirdel = document.querySelector(".hehe") ;               //class
console.dir(thirdel);


//similarly for id us "#myID" i.e # before the ID             //id

//DOM MANIPULATION

console.log(firstel.tagName);

console.dir(document.querySelector("body").children);

console.dir(document.querySelector("div").children);


console.dir(document.querySelector("div").innerHTML);

console.dir(document.querySelector("div").innerText);

console.dir(document.querySelector("div").textContent);  //hidden text is also shown