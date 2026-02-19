const pathVar = require("path");
console.log("path is separated by " , pathVar.sep);

const filePath = pathVar.join("nodejs","2_built-InModules","pathModule.js");
console.log(filePath);

//base path 
console.log("Base file of given path is", pathVar.basename(filePath));

//absolute path
console.log(pathVar.resolve(__dirname,"RandomFileThatDoesntEvenExist.js"));
