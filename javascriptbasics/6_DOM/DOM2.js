//access 3 unique divs with class name box and access them + add some text to them

let divs = document.querySelectorAll(".box");
console.log(divs);
let idx =1;
for(div of divs){
    div.innerText = `new unique value ${idx}`;
    idx++;
}


let heading = document.querySelector("h1");   //without defining nhi kar sakte
heading.innerText += " pizza";    //to append

console.dir(heading.innerText);  //redefined wala ayega
console.dir(heading);  //original ayega 


//get attribute

let getter = document.querySelector("#fruits");
let fruitName = getter.getAttribute("name");
console.log(fruitName);



// set attribute
getter.setAttribute("name", "tomato");

// verify by logging again
console.log(getter.getAttribute("name"));  // should now print "tomato"

//to check style
let pomegranate = document.querySelector("#fruits");
pomegranate.style.backgroundColor = "pink";  // note: camelCase 'backgroundColor'

console.log(pomegranate.style);



// create button element
let btn = document.createElement("button");

// add text inside button
btn.innerText = "Click Me";


// append the button inside the div
pomegranate.append(btn);

//similarly node.prepend(), node.before(),node.after() and node.remove() also exist

let para = document.querySelector("p");

para.remove();  //removes `today is 8th of july` line

//study more from MDN