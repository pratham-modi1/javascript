console.log("start task");

console.time("loop");

let sum = 0;
for (let i = 0; i < 100; i++) {
    sum += i;
}

console.timeEnd("loop");

console.log("end task");
