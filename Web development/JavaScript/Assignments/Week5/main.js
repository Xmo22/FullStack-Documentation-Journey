// Task 1

let a = "Elzero";
console.log(a.slice(0,1).toLowerCase()); // e
console.log(a[0].toLowerCase()); // e
console.log(a.charAt(0).toLowerCase()); // e
console.log(a.substr(0,1).toLowerCase()); // e
console.log(a.substring(0,1).toLowerCase()); // e
console.log(a.split('')[0].toLowerCase()); // eee


// Task 2
let word = "Elzero";
let letterZ = "z";
let letterE = "e";
let letterO = "O";

console.log(word.includes(letterZ)); // True
console.log(word.startsWith(letterE.toUpperCase())); // True
console.log(word.endsWith(letterO.toLowerCase())); // True