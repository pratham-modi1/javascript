console.log("start task")

let sum = 0;
setTimeout(()=>{
    console.log("second task")
},0)

console.log("next task")
console.log("next task")
console.log("next task")
console.log("next task")
console.log("next task")
console.log("next task")
console.log("next task")

//JavaScript never interrupts synchronous code.

//Once synchronous execution starts, it must finish completely before any async callback runs.

//That’s why your setTimeout always runs at the end.