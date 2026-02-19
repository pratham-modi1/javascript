const http = require('http')

const server = http.createServer((req, res) => {
  console.log('request event')
  res.end('Hello World')
})

server.listen(5000, () => {
  console.log('Server listening on port : 5000....')
})

/*
Main thread starts
↓
require()
↓
createServer()
↓
server.listen()
   → OS opening port (async)
↓
(wait)
↓
Port ready
↓
Event loop runs callback
↓
"Server listening..."
↓
Now requests work
*/