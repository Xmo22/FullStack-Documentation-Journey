// Task 1

// let setOfNumbers = new Set([10]);
// setOfNumbers.add(20).add(2)




// console.log(setOfNumbers)
// console.log([...setOfNumbers][2])


// Task 2
// let myFriends = ["Osama", "Ahmed", "Sayed", "Sayed", "Mahmoud", "Osama"];

// console.log([...new Set(myFriends)].sort())


// Task 3
// let myInfo = {
//   username: "Osama",
//   role: "Admin",
//   country: "Egypt",
// };

// let myMap = new Map(Object.entries(myInfo));

// console.log(myMap);
// console.log(myMap.size);
// console.log(myMap.has("role"));


// Task 4
// let theNumber = 100020003000;



// console.log(+[...new Set([...String(theNumber)].map(Number))].filter((num) => num ).join(""));



// Task 5
// let theName = "Elzero";

// let myMap = new Set([...theName])
// console.log(myMap)
// console.log(theName.split(""))


// Task 6
let numsOne = [1, 2, 3];
let numsTwo = [4, 5, 6];

console.log([...numsOne,...numsTwo])
console.log(numsOne.concat(numsTwo))
numsOne.push(...numsTwo);
console.log(numsOne);