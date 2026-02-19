alert("operators and conditional statements");

//Arithmetic Operators

let a = 5;
let b = 10;
console.log("a=",a, "& b=",b);

console.log("a+b = ", a+b);

console.log("a^b = ", a**b);

console.log("remainder of a/b = ", a%b);


let c=  19;
let d= "19";   //string



 c%=4;                                //same as c = c%4   //a+=4 mean a=a+4 
 console.log(c);


 console.log(a!=b);
 console.log(c==d);       //if this shows true it means d's datatype got converted. 
                          //in such a case use ===  (stricter version)

  // '===' means equal to & type (makes sure string and int do not get compared)
  
  
  console.log(c!==d && 5<4);
  console.log("i am pratham if", c!==d || 5<4);



  //conditional statements
let mode="dark";
  let color;

  if(mode==="dark"){
    color = "black"
  }
  else{
    color="white"
  }
  console.log(color);

  let ager=18;
  
  //ternary operator

  let result = ager>18? "adult":"not adult";
  console.log(result);


  //switch statement also exists, 

  let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Today is Monday!");
    break;
  case "Tuesday":
    console.log("Today is Tuesday!");
    break;
  case "Wednesday":
    console.log("Today is Wednesday!");
    break;
  case "Thursday":
    console.log("Today is Thursday!");
    break;
  case "Friday":
    console.log("Today is Friday!");
    break;
  case "Saturday":
    console.log("Today is Saturday!");
    break;
  case "Sunday":
    console.log("Today is Sunday!");
    break;
  default:
    console.log("Invalid day!");
}


  //for input use prompt

  let num=prompt("enter a number");

  if(num%5==0){
    console.log(num,"is a mult of 5")
  }
  else{
    console.log(num,"is not a multiple of 5");
  }