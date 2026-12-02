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

let a = 10; // 12
let b = "20"; // 22
let c = 80; // 81

console.log(++a + +b++ + c++ - +a++)  // 11 + 20 + 80 - 11 = 100

console.log(++a + -b + +c++ - -a++ + +a); // 13 - 21 + 81 + 13 + 14 == 100

console.log(--c + +b + --a * +b++ - +b * a + --a - +true); // 81 + 21 + 13 * 21 - 22 * 13 + 12 - 1


let d = "-100";
let e = "20"
let f = 30;
let g = true;


console.log(+e * -d) // 2000

console.log(-d + f + +e *2 + g*3)































