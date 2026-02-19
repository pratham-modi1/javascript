//we will autorun this file using nodemon dependency
//type npm run dev once in cli then watch

const lodashvar = require("lodash");
const items = [1, [2, [3, [4, [5]]]]];

const newitems = lodashvar.flattenDeep(items);
console.log(newitems);

//you can uninstall 
//npm uninstall <packagename>