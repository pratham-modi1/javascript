const osmodule = require("os");

//info abt current user
const user = osmodule.userInfo()
console.log(user);

//method that returns system uptime in secs
console.log(`The System Uptime is ${osmodule.uptime()} seconds`);

//details abt currentOS 
const currentOS = {
    curr : osmodule.type(),
    release : osmodule.release(),
    totalmem: osmodule.totalmem(),
    remmem : osmodule.freemem()
};
console.log(currentOS)
console.log("Thank You");