// Auto-executed when module is required
console.log("Utils module loaded");

// Manual function
const greet = (name) => {
    console.log("Hello", name);
}

module.exports = {
    greet
};