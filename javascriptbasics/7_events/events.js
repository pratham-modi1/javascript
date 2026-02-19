//https://chatgpt.com/share/698d4628-af08-8007-8b36-34274aae8cb3
//events are like clicking a button then u get some other page
//battery low notified
//mouse click event etc


let btn1 =document.querySelector("#btn1");
btn1.onclick = () => {

//do something
console.log("btn 1 was clicked");

};


let divver = document.querySelector("#box");

divver.onmouseenter = (e) => {
console.log("hehehehehehe");
console.log(e);
console.log(e.type);
console.log(e.target);  //	The exact element that was clicked / triggered event

console.log(e.clientX,e.clientY); //tells posn on screen xy coordinates


};



//js is given more priority so hehehehhehe is printed and not u are in box

//event object i.e "e" is a spl obj that has details abt the event 


/*event listeners 
node.addEventListener(event,callback);
node.removeEventListener(event,callback); */

let lettuce = document.querySelector("#btn2");

btn2.addEventListener("click",(e)=>{
    console.log("hehe boi");
    console.log(e);
})
btn2.addEventListener("double-click",(e)=>{
    console.log("hehe boiiiiiiiiii");
})


let modebtn = document.querySelector("#mode");
let currmode = "light";

modebtn.addEventListener("click", ()=> {
    if(currmode == "light") {
        currmode = "dark";
        document.querySelector("body").classList.remove("light");
        document.querySelector("body").classList.add("dark");
    } else {
        currmode = "light";
        document.querySelector("body").classList.remove("dark");
        document.querySelector("body").classList.add("light");
    }
    console.log(currmode);
});


//https://chatgpt.com/share/698d4628-af08-8007-8b36-34274aae8cb3