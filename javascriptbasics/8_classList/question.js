//create a new button element and give it atext "click me", set bg color to red and text color to white
//insert button element as first tag inside body element

let btn = document.createElement("button");  // create the button first in html

btn.innerText = "Click Me";

btn.style.backgroundColor = "red";

btn.style.color="white";

//body ke andar aur starting me so we use prepend
//if starting but body ke bahar use before

document.querySelector("body").prepend(btn);


//QUESTION2
/*create p tag in html give it some class and styling. 
now create new class in css and try to append this class to the p element. 
did u notice how u overwrite the class name when u add a new one ? 
solve this pbm using class list*/

let para = document.querySelector("p");
//para.setAttribute("contentos","newclass");
//this would overwrite so use class list

para.classList.add("newclass");
 //use mdn to study more abt class list like classlist.remove etc
