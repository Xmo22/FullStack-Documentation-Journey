// 10- Data Types and Typeof operator

/*

console.log(typeof("Mohamed"));
console.log(typeof 5000);
console.log(typeof 5000.99);
console.log(typeof [10 , 15 , 14]);
console.log(typeof ['os' , 'ah' , 'sa']);
console.log(typeof {name: 'Ahmed' , age: 22 , country:'Egy'});
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof null);

*/

// 11- Varaibles introduction

/*

var user = "Moahamed";
console.log(user);

console.log(hello);

hello.innerHTML = "I love JS";

*/

// 13- var let const compare

/*
console.log(a);
var a = 1;
var a = 2;

// same as const
let b = 3;
let b = 5;

*/

// 14 - String Syntax And Character Escape Sequences
/*
console.log("Mohamed Emad Hash");
console.log("Mohamed Emad 'Hash'");
console.log("Mohamed Emad \"Hash\"");
console.log("Mohamed \nEmad \nHash");
console.log("Mohamed \
Emad \
Hashem")

*/

//  15 - Concatenation

// let a = "we love";
// let b = "javaScript";
// // let c =" "

// document.write(a + " " +b);

// 16 - Template Literals Template Strings

// let a = "We Love";
// let b = "JavaScript";
// let c = "And";
// let d = "Programming";

// // console.log(a + " " + b + " " + c + " " + d);

// // console.log(a = "\"\" " + b +
// //     "\n" + c + " " + d);

// // console.log(`${a}
// // ${b}
// // ${c}
// // ${d} `)

// let title = "Elzero";
// let desc = "Elzero Web School";

// let markup = `
// <div class ="card">
// <div class="child">
// <h2> ${title} </h2>
// <p> ${desc} <p>

//  </div>
// </div>

// `;
// document.write(markup)

// 17 - Variable And Concatenation Challenge

// let my_title = "Elzero" , my_desc = "Elzero web school" , my_date = "25/10";

// let my_markup = `

// <div class = "grand">
// <h3>Hello ${my_title}</h3>
// <p>${my_desc}<p>
// <span>${my_date}</span>
// </div>

// `

// document.write(my_markup.repeat(4));

// 18 - Arithmetic Operators

// 20 - Type Coercion || Casting

// 21 - Assignment Operators

// 22 - Operators Challenges

// let a = 10; // 12
// let b = "20"; // 22
// let c = 80; // 81

// console.log(++a + +b++ + c++ - +a++); // 11 + 20 + 80 - 11 = 100

// console.log(++a + -b + +c++ - -a++ + +a); // 13 - 21 + 81 + 13 + 14 == 100

// console.log(--c + +b + --a * +b++ - +b * a + --a - +true); // 81 + 21 + 13 * 21 - 22 * 13 + 12 - 1

// let d = "-100";
// let e = "20";
// let f = 30;
// let g = true;

// console.log(+e * -d); // 2000

// console.log(-d + f + +e * 2 + g * 3);

// 23 - Number

// let big = Number.MAX_SAFE_INTEGER ;
// console.log(big + 1 === big + 2);

// let bi = BigInt(Number.MAX_SAFE_INTEGER) + 2n;
// console.log(bi + 1n === bi + 2n);

// 24 - Number Methods

// console.log(Number.isNaN(100))

// 25 - Math Object

// console.log(Math.round(99.7));
// console.log(Math.random());
// console.log(Math.trunc(89.9));

// 26 - Number Challenge

// let a = 1_00;
// let b = 2_00.5;
// let c = 1e2;
// let d = 2.4;

// console.log(a,b,c,d);

// console.log(Math.trunc(Math.min(a,b,c,d)));

// console.log(Math.pow(a,Math.trunc(d)));

// console.log(Math.trunc(d));
// console.log(Math.floor(d));
// console.log(Math.round(d));
// console.log(parseInt(d));

// console.log((Math.trunc(b) / Math.ceil(d)).toFixed(2));
// console.log(Math.ceil((Math.trunc(b) / Math.ceil(d))));

// 27 - String Methods

//  let user = "Ahmed";

//  console.log(user.charAt());
//  console.log(user.charAt(5));
//  console.log(user.length);
//  console.log(user[5]);

// 30 - String Challenge

//  let a = "Mohamed Emad Mohamed";

//  console.log(a.slice(2,3).toUpperCase() + a.slice(3,6));

//  console.log(a.slice(-4,-3).toUpperCase().repeat(8));

// console.log(a.slice(0 , 6))

// console.log(a.substr(0,6).toLowerCase() +` `+  a.substr(11,16).toLowerCase())

// console.log(a.slice(0,1).toLowerCase() + a.slice(1,a.length-1).toUpperCase() + a.slice(-1).toLowerCase())

// 37 - If Condition Challenge

// let a = 10;
// a < 10 ? console.log(10) : a >= 10 && a <= 40 ? console.log("10 to 40") : a > 40 ? console.log("> 40") : console.log("Unknown");

// let st = "Elzero web school";

// // if(typeof(st)=== typeof"34"){
// //     console.log("Good")
// // }

// // if(!(typeof(st) !== typeof("string"))){
// //     console.log("Good")
// // }

// if(st.substr(0,6).repeat(2)==="ElzeroElzero"){
//     console.log("Good")
// }

// 36 -Nullish coalescing
// let price = 0;

// console.log(`The Price Is ${price || 200}`);
// console.log(`The Price Is ${price ?? 200}`);

// 38 - Switch statement

// 39 - Switch and if challenge

// let job = "Designer";
// let salary = 0;

// switch(job){
//     case "Manager":
//         salary = 8000;
//         console.log(`${salary}`);
//         break;

//     case "IT":
//     case "Support":
//         salary = 6000;
//         console.log(`${salary}`);
//         break;

//     case "Developer":
//     case "Designer":
//         salary = 7000;
//         console.log(`${salary}`);
//         break;

//     default:
//         salary = 4000;
//         console.log(`${salary}`);

// }

// let holidays = 3;
// let money = 0;

// if(holidays === 0){
//     money = 5000;
//     console.log(`My Money is ${money}`);
// }

// else if(holidays === 1 || holidays === 2){
//     money = 3000;
//     console.log(`My Money is ${money}`);
// }

// else if(holidays === 3){
//     money = 2000;
//     console.log(`My Money is ${money}`);
// }

// else if(holidays === 4){
//     money = 1000;
//     console.log(`My Money is ${money}`);
// }

// else if(holidays === 5){
//     money = 0;
//     console.log(`My Money is ${money}`);
// }

// else{
//     money = 0;
//     console.log(`My Money is ${money}`);
// }

// 40 - Array Big Introduction

// let arr = ["Mohamed" , "Emad" , "Hashem"];
// console.log(arr.length)

// arr[arr.length -1] = "Bakr";
// arr[arr.length] = "Ateya";
// console.log(arr.length)
// console.log(arr)

// 42 - Add And Remove From Array

// 46 - Joining Arrays

// let myFriends = ["Ahmed", "Sayed", "Ali", "Osama", "Gamal", "Ameer"];
// let myNewFriends = ["Samar", "Sameh"];
// let schoolFriends = ["Haytham", "Shady"];

// let allFriends = myFriends.concat(myNewFriends, schoolFriends, "Gameel", ["Ahmed", "Hashem"]);

// console.log(allFriends);

// 40- Array Big Introduction
// let myFriends = ["Ahmed", "Mohamed", "Sayed", ["Marwan", "Ali"]];
// console.log(`${myFriends[1][6]}`);
// console.log(`Hello ${myFriends[3][1]}`);
// console.log(`${myFriends[3][1][2]}`);

// console.log(myFriends);
// myFriends[1] = "Gamal";
// console.log(myFriends);
// myFriends[3] = ["Sameh", "Ameer"];
// console.log(myFriends);
// console.log(Array.isArray(myFriends));

// // 41- Using length with array
// let myfriends = ["Ahmed", "Mohamed", "Sayed", "Alaa"];

// myfriends.length = 2;

// console.log(myfriends);

// 42-Add and remove frome array\
// let myFriends = ["Ahmed", "Mohamed", "Sayed", "Alaa"];
// console.log(myFriends);
// myFriends.unshift("Osama", "Nabil");

// console.log(myFriends);

// myFriends.push("Samah", "Eman");

// console.log(myFriends);

// let first = myFriends.shift();

// console.log(myFriends);

// console.log(`First Name Is ${first}`);

// let last = myFriends.pop();

// console.log(myFriends);

// console.log(`Last Name Is ${last}`);

// 43- Searching array
// let myFriends = ["Ahmed", "Mohamed", "Sayed", "Alaa", "Ahmed"];

// console.log(myFriends);
// console.log(myFriends.indexOf("Ahmed"));
// console.log(myFriends.indexOf("Ahmed", 2));

// console.log(myFriends.lastIndexOf("Ahmed"));
// console.log(myFriends.lastIndexOf("Ahmed", -2));

// console.log(myFriends.includes("Ahmed"));
// console.log(myFriends.includes("Ahmed", 2));

// if (myFriends.lastIndexOf("Osama") === -1) { // not exist
//     console.log("Not Found");
// }

// 44- sorting array

// let myFriends = [10, "Sayed", "Mohamed", "90", 9000, 100, 20, "10", -20, -10];

// console.log(myFriends);
// console.log(myFriends.sort());
// console.log(myFriends.sort().reverse());

// 45- slicing array , 46 joining arrays

// let myFriends = ["Ahmed", "Sayed", "Ali", "Osama", "Gamal", "Ameer"];
// console.log(myFriends);
// console.log(myFriends.slice());
// console.log(myFriends.slice(1));
// console.log(myFriends.slice(1, 3));
// console.log(myFriends.slice(-3));
// console.log(myFriends.slice(1, -2));
// console.log(myFriends.slice(-4, -2));

// console.log(myFriends);
// myFriends.splice(1, 2, "Sameer", "Samara");

// console.log(myFriends);

// let myNewFriends = ["Samar", "Sameh"];
// let schoolFriends = ["Haytham", "Shady"];

// let allFriends = myFriends.concat(myNewFriends, schoolFriends, "Gameel", [1, 2]);
// console.log(allFriends);

// console.log(allFriends.join());
// console.log(allFriends.join(" "));
// console.log(allFriends.join(" @ "));
// console.log(allFriends.join(" || ").toUpperCase());

// 47 - Array challenge
// let zero = 0;

// let counter = 3;

// let my = ["Ahmed", "Mazero", "Elham", "Osama", "Gamal", "Ameer"];
// // reverse = my.reverse();
// // my.shift();
// // my.shift();

// // console.log(my)

// // console.log(my.slice(++zero,counter).reverse());

// // let el = my[--counter].slice(zero,counter);
// // console.log(el);

// // let zeropart = my[++zero].slice(counter);
// // console.log(zeropart)

// // console.log(el + zeropart);

// let a = my[++zero].slice(++counter , ++counter); // r
// let b = my[zero].slice(counter).toUpperCase()
// console.log(a+b);

// 48 - Loop - For And Concept Of Loop

// 49 - Looping On Sequences

//  50 - Nested loops and trainings

// let products = ["Keyboard" , "Mouse" , "Pen" , "Pad" , "Monitor"];

// let colors = ["red" , "green" , "Blue"];

// let models = [2020,2021]
// let num =1

// for(let i = 0; i < products.length; i++){
//     console.log(`${num++}- ${products[i]}`);

//     console.log("Colors: ");
//     for(let j = 0; j < colors.length; j++){

//         console.log(`- ${colors[j]}`);

//     }
//     console.log("Models: ");

//     for(let k = 0; k < models.length; k++){

//         console.log(`- ${models[k]}`);

//     }
//     console.log("====================");
// }

// 53 -  Practice - Add Products To Page

// let products = ["Keyboard" , "Mouse" , "Pen" , "Pad" , "Monitor"];
// let colors = ["red" , "green" , "Blue"];

// let showcount = 4;

// document.write(`<h1> Show ${showcount} products </h1>`);

// for(let i = 0 ; i < showcount ; i++){
//     document.write(`<div>`);
//     document.write(`<h3> [${i+1}] ${products[i]} </h3>`);
//     for(let j =0; j < colors.length; j++){
//         document.write(`<p> ${colors[j]} </p>`)
//     }

//     document.write(`<p> ${colors.join(" || ")} </p>`)
//     document.write("=================")
//     document.write(`</div>`);

// }

// let admins = ["Ahmed" , "Osama" , "Sayed"]
// let emp = ["Amgad" , "Amir" , "Amany" , "Omar" , "Othman" ,"Samah" , "Samia" , "Afaf"]
// let admins_num = admins.length;
// let team_count = 1;

// document.write(`<h1> We have ${admins_num} Admins </h1>`)

// document.write(`<hr>`)

// for(let i = 0 ; i <admins.length; i++){
//     let emp_count = 1;
//     document.write(`<div>`)
//     document.write(`<h2>The Admin for Team ${team_count} is ${admins[i]}</h2> `)
//     document.write(`<h3>Team Members:</h3>`)
//     team_count++;

//     for(let j = 0 ; j < emp.length; j++){
//         if(admins[i].charAt(0) === emp[j].charAt(0)){
//             document.write(`<p> ${emp_count}- ${emp[j]} <p> `);
//             emp_count++;
//         }
//     }
//     document.write(`</div>`)

//     document.write(`<hr>`)

// }

// 57- Function Intro And Basic Usage
// function sayHello(username){
//     console.log(`Hello ${username}`)
// }

// sayHello("Mohamed");

// // 58 - Function Advanced Examples

// function calc(...numbers){
//     let result = 0;
//     for(let i = 0; i < numbers.length; i++){
//         result += numbers[i];
//     }
//     return `Sum is: ${result}`;
// }

// console.log(calc(1,2,3,4,5,5))

// 62 - Function Ultimate Practice

// function portfolio(us = "un",ag = "un",rt = "un",show = "Yes",...skills){
//     document.write(`<div>`);
//     document.write(`<h2> Welcome to ${us} portfolio </h2>`);
//     document.write(`<h3> My age is: ${ag} </h3>`);
//     document.write(`<h3> My rate per hour is: ${rt}$ </h3>`);
//     if (show === "Yes") {
//         if (skills.length > 0) {
//           document.write(`<p>Skills: ${skills.join(" || ")}</p>`);
//         } else {
//           document.write(`<p>Skills: No Skills</p>`);
//         }
//        }
//     else {
//             document.write(`<p>Skills Is Hidden</p>`);
//           }

//     document.write(`</div>`);
// }

// console.log(portfolio("Mohamed" , "23" , "15" ,"Yes", "HTML"));

// 63 - Random Arguments Function Challenge

// function show_details(...data){
//     let a = 0;
//     let b = 0;
//     let c = 0;

//     for(let i = 0; i < 3; i++){
//         typeof data[i] === "string" ? (a = data[i]) :
//         typeof data[i] === "number" ? (b = data[i]) :
//         data[i] === false ? c = (" not available for hire") : c= ( "available for hire");
//     }
//     return console.log(`Hi ${a} Your age is ${b} and you are ${c}`);
// }

// console.log(show_details("ali" , 38 , false));
// console.log(show_details("ali" , true , 38));

// 64 - Anonymous Function And Practice

// let calculator = function(num1,num2){
// return num1 * num2;
// }

// console.log(calculator(5,10));

// 65 - Return Nested Function

// function greetings(fname,lname){
//     let message = "Hello";

//     function concat(){
//         message = `${message} ${fname} ${lname}`
//         return message;
//     }
//     return concat();

// }

// console.log(greetings("Mohamed" , "Emad"))

// 67 - Scope - Global And Local

// function show(){
//     let a = 1;
//     let b = 2;

//     console.log(`Local: ${a}`)
//     console.log(`Local: ${b}`)
// }

// // let a = 1;
// // let b = 2;

// show();
// console.log(`Global: ${a}`)
// console.log(`Global: ${b}`)

// let a;
// console.log(a);

// 70 - Arrow Function Challenge

// let names =  (...people) => ` [${people.join('], [')}] => Done  `;

//   console.log(names("Osama", "Mohamed", "Ali", "Ibrahim"));

// let myNumbers = [20, 50, 10, 60];

// let calc = (one, two, ...nums) => one + two + nums[0];

// console.log(calc(10, myNumbers[0], myNumbers[1]));

// let invertedNumbers = [1,-10,-20,15,100,-30]

// let reverse = invertedNumbers

// .map(function(ele)
// {
//     return -ele ;
// })

// let ignoreNumbers = "Elz123er4o";

// let ign = ignoreNumbers
//   .split("")
//   .map(function (ele) {
//     return isNaN(parseInt(ele)) ? ele : "";
//   })
//   .join("");

// console.log(ign);

// 73 - Higher Order Functions - Filter

// let friends = ["Ahmed", "Sameh", "Sayed", "Asmaa", "Amgad", "Israa"];

// let check = friends.filter(function(ele){
//     return ele[0] === 'A';
// })
// console.log(check)

// let numbers = [11, 20, 2, 5, 17, 10];

// let onlyEven = numbers.filter(function(ele){
//     return ele % 2 === 0 ? true : false;
// })
// console.log(onlyEven)

// 74 - Higher Order Functions - Filter Practice

// let sentence = "I Love Foood Code Too Playing Much";

// let filteredWord = sentence.split(" ")
// .filter(function(ele){
//     return ele.length <= 4;
// })
// .join(" ");
// console.log(filteredWord);

// let ignoreNumbers = "Elz123er4o";

// let onlyString = ignoreNumbers.split("").
// filter(function(el){
//     return isNaN(el)
// })
// .join("")
// console.log(onlyString);

// let mix = "A13BS2ZX";
// let mixedContent = mix.split("")
// . filter(function(el){
//     return !isNaN(el);
// }
// )
// .map(function(el){
//     return el * el;
// })
// .join(" ")
// ;
// console.log(mixedContent)

//   76 - Higher Order Functions - Reduce Practice

/*
  Higher Order Functions Challenges

  You Can Use
  - ,
  - _
  - Space
  - True => 1 => One Time Only In The Code

  You Cannot Use
  - Numbers
  - Letters

  - You Must Use [Filter + Map + Reduce + Your Knowledge]
  - Order Is Not Important
  - All In One Chain

*/

// let myString = "1,2,3,EE,l,z,e,r,o,_,W,e,b,_,S,c,h,o,o,l,2,0,Z";

// let solution = myString.split("").
// filter(function(ele){
//     return isNaN(ele);
// })
// .map(function (ele) {
//     return ele !== "," ? ele : "";
//   })

// .reduce(function(acc,current){
//     return `${acc}${current}`;
// })
// .slice(true, -!false)
// .split("_")
// .join(" ");

// console.log(solution); // Elzero Web School

// "use strict";

// function showThis() {
//   console.log(this);
// }

// showThis(); // undefined

// let myElement = document.createElement("div");
// let myAttr = document.createAttribute("data-custom");
// let myText = document.createTextNode("Product One");
// let myComment = document.createComment("This Is Div");

// myElement.className = "product";
// myElement.setAttributeNode(myAttr);
// myElement.setAttribute("data-test", "Testing");

// // Append Comment To Element
// myElement.appendChild(myComment);

// // Append Text To Element
// myElement.appendChild(myText);

// // Append Element To Body
// document.body.appendChild(myElement);

// let element = document.createElement("div");
// element.className = "product";
// let myTexth = document.createTextNode("Heading")
// let myText = document.createTextNode("This is text")

// let heading = document.createElement("h2")
// heading.appendChild(myTexth)
// element.appendChild(heading)

// let para = document.createElement("p");
// para.appendChild(myText)
// element.appendChild(para)

// for(let i = 0; i <= 100 ; i++){
//   document.body.appendChild(element.cloneNode(true));
//   }

// let userName = document.querySelector("[name = 'Username']")
// let userAge = document.querySelector("[name = 'Age']")

// document.forms[0].onsubmit = function(event){
//   let userValid = false;
//   let AgeValid = false;
//   if(userName === "" || userName.value.length <= 10){
//     userValid = true;
//   }

//   if (userAge.value !== "") {
//     AgeValid = true;
//   }

//   if (!userValid || !ageValid) {
//     event.preventDefault();

//   }
// }

//  document.links[0].onclick = function(event){
//   event.preventDefault();
//  }

// 104 - setTimeout and clearTimeout

// let counter = setTimeout(sayHello,5000,"Mohamed" , "23")

// function sayHello(name,age){
//   console.log(`Hello my name is ${name} I am ${age} years old`)
// }

// let btn = document.querySelector("button")

// btn.onclick = function(){
//   clearTimeout(counter);
// }

// 105 - setInterval and clearInterval

// let div = document.querySelector("div");

// function countdown(){
//   div.innerHTML -= 1
//   if(div.innerHTML === "0")
//   {
//     clearInterval(counter)
//   }
//   }
// let counter = setInterval(countdown,1000)

//106 - Window Location Object

// let btn = document.querySelector("button")

// window.onscroll = function(){
//   if(window.scrollY > 600){
//     btn.style = "display: block;"
//   }
//   else{
//     btn.style = "display: none;"
//   }
// }

// btn.onclick = function(){
//   window.scrollTo({
//     left: 0,
//     top:0,
//     behavior:"smooth"
//   })
// }

// 112-  Local Storage Practice
// if(window.localStorage.getItem("color")){
//   exp.style.backgroundColor = window.localStorage.getItem("color");

//   lis.forEach((li) => {
//     li.classList.remove("active");
//   })

// document.querySelector(`[data-color = "${window.localStorage.getItem("color")}"]`).classList.add("active");
// }

// lis.forEach((li) => {
//   li.addEventListener("click" , (e) => {
//     lis.forEach((li) => {
//       li.classList.remove("active")
//     })
//     e.currentTarget.classList.add("active");
//     window.localStorage.setItem("color" , e.currentTarget.dataset.color)
//     exp.style.backgroundColor = e.currentTarget.dataset.color;
//   })
// })

// 125 - Map Data Type Vs Object

// let myObject = {};
// let myEmptyObject = Object.create(null);
// let myMap = new Map();

// console.log(myObject);
// console.log(myEmptyObject);
// console.log(myMap);

// let myNewObject = {
//   10: "Number",
//   10: "string",
// };

// console.log(myNewObject[10]);

// let myNewMap = new Map();

// myNewMap.set(10 , "Number")
// myNewMap.set("10" , "String")

// console.log(myNewMap.get(10))
// console.log(myNewMap.get("10"))

// console.log("#".repeat(20))

// console.log(myNewObject);
// console.log(myNewMap)

// 127- Map Vs WeakMap

// let mUser = { theName: "Elzero" };
// let myMap = new Map();
// myMap.set(mUser, "object value");
// mUser = null;
// console.log(myMap);

// console.log("#".repeat(30))

// let wMapUser = { theName: "Elzero" };
// let myWeakMap = new WeakMap();
// myWeakMap.set(wMapUser , " object value;")
// wMapUser = null;
// console.log(myWeakMap);

//  Map And Set + What You Learn => Challenge

// let n1 = [10, 30, 10, 20];
// let n2 = [30, 20, 10];

// console.log(new Set([...n1,...n2]).size * [...n1,...n2].length * Math.min(...n1) ); // 210

// 137 - Regular Expressions - Ranges Part 2

let myString = "AaBbcdefG123!234%^&*";

let char = /[a-z]/ig;

console.log(myString.match(char));
