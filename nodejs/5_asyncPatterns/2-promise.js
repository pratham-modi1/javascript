const apple = require('fs');

// function that returns a Promise
const getText = (path) => {

  return new Promise((resolve, reject) => {
    apple.readFile(path, 'utf8', (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });

};


// using the promise
getText('../2_built-InModules/FileSystem/file1.txt')
  .then((result) => console.log(result))
  .catch((err) => console.log(err));


  /*1. Program starts

2. require('fs')
   → File System module is loaded into memory.

3. getText function is defined
   → No execution yet.

4. getText(path) is called

5. Inside getText:
   a. A new Promise is created
   b. Promise state = PENDING

6. readFile(path, 'utf8', callback) is called

7. What Node does internally:
   → File reading task is sent to background (libuv thread pool)
   → Main thread becomes FREE immediately
   → Node does NOT wait

8. Promise is returned immediately

9. .then() and .catch() are registered
   → They are waiting for Promise result

----------------------------------------

10. Background thread reads the file

11. When file reading finishes:
    → Callback runs

    If error:
        reject(err)
        Promise state = REJECTED

    If success:
        resolve(data)
        Promise state = FULFILLED

----------------------------------------

12. When resolve() is called:
    → .then() callback is placed in MICROTASK QUEUE

13. Event Loop checks:
    → Main thread free?
    → Yes

14. Event Loop executes microtask:
    → console.log(result)

----------------------------------------

FINAL FLOW SUMMARY

Main Thread:
getText() → send readFile to background → continue

Background Thread:
Read file → call resolve()

Event Loop:
Move .then() to microtask queue → execute → print result

----------------------------------------

IMPORTANT CONCEPTS

• readFile = Asynchronous (non-blocking)
• Promise = Handles async result
• resolve() → .then()
• reject() → .catch()
• File reading happens in background threads
• .then() runs via Event Loop (microtask queue)
*/