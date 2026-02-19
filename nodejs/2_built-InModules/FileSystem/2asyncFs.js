const asyncFs = require('fs');
//callback hell due to nested loops here, we will improve it using promises later

console.log('start');
asyncFs.readFile('./file1.txt', 'utf8', (err, result) => {
  if (err) {
    console.log(err);
    return;
  }
  const first = result;
  asyncFs.readFile('./file2.txt', 'utf8', (err, result) => {
    if (err) {
      console.log(err);
      return;
    }
    const second = result;
    asyncFs.writeFile('./result-async.txt',`Here is the result : ${first}, ${second}`,
     (err) => {
        if (err) {
          console.log(err);
          return;
        }
        console.log('done with this task');
      }
    );
  
  });
});

console.log('starting next task');
