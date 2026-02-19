let str ="apple";  //index of a is 0

console.log(str[1]);
console.log(str.length);


//template literals

let object = {
    name:"pen",
    price:100,
    
}

console.log("price of", object.name, " is", object.price);

//alternatively u can print it using back track 
console.log(` net price of ${object.name} is ${object.price+18/100*object.price} \n with gst`);

//  use \t for tab space







//string methods
//original string isnt changed here, we r creating a new string
let newstr = str.toUpperCase(str);
let newerstr =str.toLowerCase(newstr);
console.log(newstr);
console.log(newerstr);


//to remove whitespaces from strings beginning and endin type console.log(str.trim()) here str is variable name
let opener = "      virendra sehwag";
console.log(opener);
console.log(opener.trim());

//other methods

let no3 = "shubman gill";
let no4 = "sai sudharsan";

console.log(no3.slice(8,12));    //start,end  //returns part of string //ending non inclusive
console.log(no3.concat(no4));  //if u simply do no3+no4 still concatenation hoga
console.log(no3 + no4);


console.log(no3.replace("g","p"));   //replace g with p

console.log(no4.charAt(0));



//ask user to enter their name , return their username as such @name.length

let fullName = prompt("enter your fullName:");

let Usern = "@" +fullName+fullName.length
console.log(Usern);