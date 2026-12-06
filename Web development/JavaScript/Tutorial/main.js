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


// 47 - Array challenge

