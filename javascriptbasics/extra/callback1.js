/* console.log("one");

setTimeout(() => {           //wont come after or before one, two apna apna chalega alag se unbothered
    console.log("this will get printed after 5000 miliseconds");
}, 5000);

console.log("two");  */



//




 /* function sum(a, b) {
  console.log(a + b);
}

function calculator(a, b, sumCallback) {
  sumCallback(a, b);
}

calculator(1, 2, (a, b) => {
  console.log(a + b);
});

calculator(1,2,sum);  */




//





/*
const hello = ()=> {
    console.log("hello");
}
setTimeout(hello,7000);
*/






//callback hell




/*function getData(dataId) {
  setTimeout(() => {
    console.log("data", dataId);
  }, 2000);
}

getData(1);
getData(2);      //teeno ek sath ayenge but we want delay bw each of them. individual delay
getData(3);      //in instagram first username exists or not is checked in database then only we type password
              
*/
//to solve this type
/*
function getData(dataId, getNextData) {
  setTimeout(() => {
    console.log("data", dataId);
    if (getNextData) { // Check if getNextData exists
      getNextData();
    }
  }, 2000);
}

getData(1, () => {
  getData(2,()=>{
    getData(4);
  });
});
*/
//aise karne me dikkat hoti hai nested ki wajah se so callback hell aahe so promises introudced




// Promises in JavaScript

// A Promise is used for the "eventual" completion of a task.
// It is an object in JavaScript.
// Promises provide a solution to callback hell (deeply nested callbacks).

// Example syntax for creating a Promise:
//let promise1 = new Promise((resolve, reject) => {
  // ... code for the asynchronous task goes here ...
//});

// The function passed to the Promise constructor has two handlers:
// - resolve: called when the task completes successfully
// - reject: called when the task fails

// Note: resolve and reject are callbacks provided by JavaScript.


// Creating a Promise
/*const promise1 = new Promise((resolve, reject) => {
    console.log("I am a promise");
    resolve("some error");
});

console.log(promise1);
*/
/*

const getPromise = () => {
    return new Promise((resolve, reject) => {
        console.log("I am a promise");
        resolve("success");  //if reject hota toh we would do reject("network error");
    });
};

let promise = getPromise();
promise.then((res) => {
    console.log("promise fulfilled", res);
});

in case of reject
     promise.catch((err) => {
                console.log("error",err) 
                                            }) */


/*promise chain
function asyncFunc() {
return new Promise((resolve, reject) => {
setTimeout(() => {
console.log("data1");
resolve("success");
    }, 2000);
  });}


function asyncFunc2() {
return new Promise((resolve, reject) => {
setTimeout(() => {
console.log("data2");
resolve("success");
  }, 2000);
 });
}



console.log("fetching data1......");

asyncFunc().then((res) => {
 
  console.log("fetching data2 ....");
 
  asyncFunc2().then((res)=>{});
});
*/
 
// Function returning a Promise
function getData(dataId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", dataId);
      resolve("success");
    }, 3000); // or 5000 in the second screenshot
  });
}

// Promise Chain Example
getData(1)
  .then((res) => {
    return getData(2);
  })
  .then((res) => {
    return getData(3);
  })
  .then((res) => {
    console.log("success");
  });
