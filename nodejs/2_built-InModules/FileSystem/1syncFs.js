const syncFs = require("fs");

console.log("Start");

const first = syncFs.readFileSync("./file1.txt", "utf-8");
const second = syncFs.readFileSync("./file2.txt", "utf-8");

syncFs.writeFileSync("./result-sync.txt",`Result: ${first},${second}`, {encoding:'utf-8',flag: 'a'});
//a = append prevents overriding

console.log("Done with this task");
console.log("Starting next task");