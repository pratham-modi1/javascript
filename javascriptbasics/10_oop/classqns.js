/*q1: while creating a website for ur college. Create a class called user with 2 properties  , name & email. it also has a method called viewdata() that allows user to view website data
*/

let DATA = "secret information";

class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    viewData() {
        console.log("data = ", DATA);
    }
}

let student1 = new User("shradha", "abc@email.com");
let student2 = new User("aman", "aman@email.com");
let teacher1 = new User("Dean", "dean@college.com");

console.log(student1);
console.log(student2.viewData());

// Q2. Create a new class called Admin which inherits from User.
// Add a new method called editData to Admin that allows it to edit website data.

class Admin extends User {
    // Inherits name and email from User

    // Method to edit website data
    editData() {
        console.log("Website data edited");
    }
}

// Example usage:
 let admin1 = new Admin("Arnav", "arnav@college.com");
 console.log(admin1);
 admin1.editData(); 


 //error handling
 let a = 5;
let b = 10;
console.log("a = ", a);
console.log("b = ", b);
console.log("a+b = ", a + b);


try {
    console.log("a+b = ", a + c); //error  //jaha lage error ho usko aise likhdo pakda jayega
} catch (err) {
    console.log(err);
}

console.log("a+b = ", a + b);

