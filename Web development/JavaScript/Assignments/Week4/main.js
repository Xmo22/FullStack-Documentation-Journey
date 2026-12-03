// Week 4

// Task 1

// Examples
console.log(100_000); // 100000
console.log(100000); // 100000
console.log(5e4 + 5e4); // 100000

// Your Solutions
console.log(Math.ceil(99999.5)); // 100000
console.log(Math.floor(100000.4)); // 100000
console.log(Math.round(99999.8)); // 100000
console.log(Math.trunc(100000.8)); // 100000
console.log(Math.pow(10,5)); // 100000
console.log(10 ** 5); // 100000
console.log(Math.min(100000,1000000)); // 100000
console.log(Math.max(100000,10000)); // 100000
console.log(50000 + 50000); // 100000
console.log(50000 * 2); // 100000

// Task 2
console.log(Math.max(Number.MIN_SAFE_INTEGER , Number.MAX_SAFE_INTEGER));

console.log(-Number.MIN_SAFE_INTEGER);


// Task 3 
console.log(Number.MAX_SAFE_INTEGER.toString().length);

// Task 4
let myVar = "100.56789 Views";

console.log(parseInt(myVar)); // 100
console.log(Number(parseFloat(myVar).toFixed(2))); // 100.57

// Task 5
let num = 10;

console.log(Number.isInteger(num) + Number.isInteger(num) ); // 2

// Task 6
let flt = 10.4;

console.log(Math.trunc(flt)); // 10
console.log(Math.round(flt)); // 10
console.log(Math.floor(flt)); // 10
console.log(Number(parseInt(flt))); // 10
console.log(+flt.toFixed()); // 10


// Task 7
console.log(Math.floor(Math.random()*5))