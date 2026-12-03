// Week 3

// Task 1
console.log(10 * 20 + 15 % 3 + 190 + 10 - 400); // 0

// Task 2

let num = 3;

// Solution One
console.log(num + num); // 6

// Solution Two
console.log(num * num - num); // 6

// Soultion Three
console.log(num + num + (num%num)); // 6

// Soultion Four
console.log(num ** 2 - num); // 6

// Solution Five
console.log(num ** 2 - true * 3); // 6

// Solution Six
console.log(num + num - false); // 6


// Task 3
let numb = "10";

// Solution One
console.log(+numb + +numb); // 20

// Solution Two
console.log(+numb * (true + true )); // 20

// Solution Three
console.log(+numb - -numb); // 20

// Solution Four
console.log(+numb + +numb + +numb - +numb); // 20


// Task 4
let points = 10;

points = points + true + true + true; // points++

console.log(points); // 13

points = points - true - true - true - true - true; // points--

console.log(points); // 8;
