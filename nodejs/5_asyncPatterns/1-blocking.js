//sync
const http = require('http');

const server = http.createServer((req, res) => {
  console.log('Request received:', req.url);

  if (req.url === '/') {
    res.end('Home Page');
  }
  else if (req.url === '/about') {
    // BLOCKING CODE
    for (let i = 0; i < 10; i++) {
      for (let j = 0; j < 100; j++) {
        console.log(`${i} ${j}`);
      }
    }
    res.end('About Page');
  }
  else {
    res.end('Error Page');
  }
});

server.listen(5000, () => {
  console.log('Server listening on port 5000...');
});
/*
Time →

Request /about arrives
Main thread: running loops..................

Request / arrives
Main thread: still busy
Request waits

Loops finish
Main thread: now handles /

Response sent
*/