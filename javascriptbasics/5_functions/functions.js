function summer(a,b){  //parameters = block scope

console.log("summm");
return a+b;

}

console.log(summer(3,4));

//we can print functions even without any parameters for eg


function winter(){
    console.log("cold");
}
winter();  //call directly


// arrow functions
//syntax:                 const Fxnname = (parameter1,...)= {  }

const arrowsum=(a,b)=> {
    console.log(a);
    return a+b;
}
console.log(arrowsum(5,4));





//qn: enter a string, ill count the vowels

let username= prompt("enter the name");
let count=0;

for(let i=0;i<username.length;i++){
  let ch = username[i];
    if(
        ch === 'a' ||
        ch === 'e' ||
        ch === 'i' ||
        ch === 'o' ||
        ch === 'u') {
        count++;
    }
}

console.log("Number of vowels in username: ", count);



//for each function or call-back function (fxn passed as an arguement to another function)

/*  syntax:   arr.forEach((val) => {
    console.log();
    })
*/

//this is example of higher order function hof
//hof are those that use another function as parameter or return another function.
//you dont have to call, foreach is automatically called



let cities = ["pune","mumbai","delhi"];

cities.forEach((val)=>{
    console.log(val.toUpperCase());
})


let cities2 = ["pune","mumbai","delhi"];

cities2.forEach((val,n)=>{
    console.log(val.toUpperCase(),n);
})



let cities3 = ["pune","mumbai","delhi"];

cities3.forEach((val,n,cities3)=>{
    console.log(val.toUpperCase(),n,cities3);
})
console.log(cities3);

//for a array of given no.s print sq of each value using foreach loop

let arr=[1,2,3,4,5,7];

arr.forEach((val) => {
    console.log(val*val);
    })


    //MAP METHOD
    
 /* In JavaScript, map is a built-in array method that creates a new array by applying a function to each element of the original array.
It does not modify the original array.

 SYNTAX : const newArray = oldArray.map(callback);

 oldArray is your original array.

callback is a function that is called once for each element.
function callback(element, index, array)

*/

    //Let's say you have an array of numbers and you want to square each number.

    const numbers = [1, 2, 3, 4, 5];

const squared = numbers.map(num=> num*num);

console.log(squared); // [1, 4, 9, 16, 25]

/* QUESTION2

Suppose you have:
const numbers = [10, 20, 30, 40];
You want to create a new array like:

["Value: 10", "Value: 20", "Value: 30", "Value: 40"]
*/
const labeled = numbers.map(num => "Value: " + num);

console.log(labeled);
// Output: ["Value: 10", "Value: 20", "Value: 30", "Value: 40"]



//FILTER ARRAY : RETURNS ELEMENTS IN A NEW ARRAY THAT FOLLOW SOME CONDITION/FILTER
let oldiearr=[1,2,3,4,5];

let newarr = oldiearr.filter( (val)=>{
    return val%2==0;
    })

    console.log(newarr);

    //study reduce array if reqd
    // do practice qns
    