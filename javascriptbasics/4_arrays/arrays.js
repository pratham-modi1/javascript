let marks = [50,40,60,50];
console.log(marks);

let heroes = ["superman","batman","bane"]
console.log(heroes.length)
console.log(heroes[0]);
heroes[0]="joker";                    //arrays are mutable while strings are immutable 
console.log(heroes[0]);   


console.log(typeof marks);  //array is typeof an object!


//using for-of loop to access individual elements;  we can also use for while do-while or for-in
for(let hero of heroes){
    console.log(hero);
}

let sum=0;
for(let val of marks){
sum+=val*0.9;
}
console.log(sum/marks.length);


//ARRAY METHODS



let fooditems=["potato", "apple", "litchi" ,"tomato"];
console.log(fooditems.length)
fooditems.push("chips","paneer");           //push adds to end
console.log(fooditems.length) 


let deleted = fooditems.pop();   //item from end deleted using pop
console.log(fooditems.length)
console.log(fooditems);  
console.log(deleted);

//to convert an array to string
console.log(marks.toString());
console.log(marks);



let marvel=["hulk","wanda","thanos", "Cap"];

let net = marvel.concat(heroes);
console.log(net);

marvel.unshift("antman");  //adds to start confirm it
heroes.shift();  //starting val deleted

console.log(marvel.slice(1,4));   //1,2,3 items ayenge 4 not included 
                                //slice method does not change original array but SPLICE method changes it


                                //splice = (starting index , how many next indexes deleted, replaced by)
                                console.log(marvel);
                                console.log(marvel.splice(0,2,"thor","iron man"));
                                console.log(marvel);

                                // to add using splice
                                console.log(marvel.splice(0,0,"hawkeye"));  //start,how many del, next
                                console.log(marvel);


                                console.log(marvel.splice(0,1,"apple","banana"));
                                console.log(marvel);
                                