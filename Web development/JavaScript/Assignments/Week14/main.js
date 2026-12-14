// Task 1
// let mix = [1, 2, 3, "E", 4, "l", "z", "e", "r", 5, "o"];

// let solution = mix.map(function(ele){
//     return typeof ele !== "number" ? ele : "";
// })
// .reduce(function(acc,current){
//     return `${acc}${current}`
// })

// console.log(solution)
// Elzero



// Task 2
let myString = "EElllzzzzzzzeroo";

let result = myString
    .split("")
    .filter(function (ele,index,arr) {
        return arr.indexOf(ele) === index;
    })
    .reduce(function (acc, current) {
        return `${acc}${current}`;
    });

console.log(result); // "Elzero"


// Task 3 
let myArray = ["E", "l", "z", ["e", "r"], "o"];

let flat = myArray.reduce(function(acc,current){
    return `${acc}${current}`
})
.split(",")
.join("")
console.log(flat)

// Elzero



// Task 4

let numsAndStrings = [1, 10, -10, -20, 5, "A", 3, "B", "C"];

let filtered = numsAndStrings.filter(function(ele){
    return !isNaN(ele)
})
.map(function(ele){
    return -ele;
})

console.log(filtered)

// [-1, -10, 10, 20, -5, -3]


// Task 5

let nums = [2, 12, 11, 5, 10, 1, 99];

let ans = nums.reduce(function(acc,current){
    return current % 2 !== 0 ? acc + current : acc * current 
},1)

console.log(ans);
// 500