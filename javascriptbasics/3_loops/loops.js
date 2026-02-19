for(let i=0;i<5;i++){
    console.log(i);
}

// console.log("new value of i is ", i);

// here 'let i' is a variable only for the block above
//if you print 'i' now outside the {}, it will show error

// OTOH if you use var i in loop then u can even use it later

for(var j=0;j<5;j++){
    console.log(j);
}

console.log("new value of j is ", j);


/*So after the last successful iteration when j was 4, j++ increments j to 5.
Then, before running the loop body again, the condition j<5 is checked and fails.
At this point, the loop exits, but j is already 5.*/


//while 
let i=5;
while(i<=10){
    console.log(i);
    i++;
}


//do while
let k=10;
do{
    console.log(k);
    k--;
}
while(k>8);


//other special loops

//for-of loop
//used on strings and arrays
//syntax:  for(let 'variable' of 'stringvariable' )



let apple = "pratham";
let size=0;

for(let i of apple ){
    console.log(i);
    size++;
}

console.log("size of the name is", size);



//for-in loop   
//used on objects and arrays   //returns keys of the object
//syntax:  for(let 'variable' in Objectvariable)

let student = {
    name:"rahul",
    age:19,
    ispass:true,
    cgpa:10,
}

for(let key in student){
    console.log("key=",key,"value=",student[key]);
}





//qn : GUESS A NO FROM 1-10:


let game = 6;
let userinput = prompt("Enter a number:");

// Convert userinput to a number, since prompt returns a string
userinput = Number(userinput);

while(userinput !== game) {
    userinput = Number(prompt("You entered wrong, input your number again:"));
}

console.log("Congrats! You entered the right number bro 🎉");
   

//str
let username = prompt("Enter your full name:");

let fixedUsername = username
  .toLowerCase()
  .trim()
  .replaceAll(" ", "");

let finalUsername = "@" + fixedUsername + fixedUsername.length;

console.log(finalUsername);
