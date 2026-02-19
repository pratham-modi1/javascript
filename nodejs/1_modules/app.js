// app.js

const data = require("./data");
const utils = require("./utils"); // auto runs here

console.log(module);
console.log(data.publicVar);
console.log(data.config.appName);

utils.greet("Pratham");

// console.log(data.privateVar); // ❌ undefined
