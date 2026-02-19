const apple = require('fs');
const util = require('util');

// convert callback functions into promise-based functions
const readFilePromise = util.promisify(apple.readFile);
const writeFilePromise = util.promisify(apple.writeFile);

const start = async () => {
  try {
    // read first file
    const first = await readFilePromise('../2_built-InModules/FileSystem/file1.txt', 'utf8');

    // read second file
    const second = await readFilePromise('../2_built-InModules/FileSystem/file2.txt', 'utf8');

    // write result file
    await writeFilePromise(
      '../2_built-InModules/FileSystem/newresult.txt',
      `THIS IS AWESOME : ${first} ${second}`
    );

    // print contents
    console.log(first, second);
  } catch (error) {
    console.log(error);
  }
};

// run the async function
start();
