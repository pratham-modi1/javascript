// Async-Await

// An async function always returns a promise.

// Syntax for an async function:
async function myFunc() {
  // function body
}

// The 'await' keyword pauses the execution of its surrounding async function
// until the promise is settled (either resolved or rejected).
  async function hello(){
    console.log("hello");
  }
  console.log(hello());
  //

  function api() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("weather data");
      resolve(200);
    }, 2000);
  });
}

async function getWeatherData() {
  await api(); // 1st
  await api(); // 2nd
}
console.log(getWeatherData());

/*original example 

function getData(dataId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", dataId);
      resolve("success");
    }, 2000);
  });
}
async function getAllData() {
  console.log("getting data1....");
  await getData(1);
  console.log("getting data2....");
  await getData(2);
  console.log("getting data3....");
  await getData(3);
  console.log("getting data4....");
  await getData(4);
  console.log("getting data5....");
  await getData(5);
}

console.log(getAllData());

*/


//to print it without calling it, we do this\
/*

(async getAllData() {
  console.log("getting data1....");
  await getData(1);
  console.log("getting data2....");
  await getData(2);
  console.log("getting data3....");
  await getData(3);
  console.log("getting data4....");
  await getData(4);
  console.log("getting data5....");
  await getData(5);
}();
encl in parenthesis and add another paranthesis at end

this is known as IIFE function
executes automatically
*/