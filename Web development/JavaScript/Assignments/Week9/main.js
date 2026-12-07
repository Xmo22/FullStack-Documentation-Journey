// // Task 1

// let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
// let num = 3;

// // Method 1
// console.log(myFriends.slice(--num - num , ++num) ); // ["Ahmed", "Elham", "Osama"];

// // Method 2
// let copyFriends = myFriends.slice();
// copyFriends.pop();
// console.log(copyFriends);


// // task 2

// let friends = ["Ahmed", "Eman", "Osama", "Gamal"];

// friends.pop();
// friends.shift()

// // Write Your Code Here

// console.log(friends); // ["Eman", "Osama"]

// // task 3

// let arrOne = ["C", "D", "X"];
// let arrTwo = ["A", "B", "Z"];
// let finalArr = arrOne.concat(arrTwo).sort().reverse();

// console.log(finalArr); 


// // task 4
// let website = "Go";
// let words = [`${website}ogle`, "Facebook", ["Elzero", "Web", "School"]];

// console.log(`${words [2][0]}`.toUpperCase().slice(2)); // ZERO

// task 5

// let needle = "JS";
// let haystack = ["PHP", "JS", "Python"];

// if(haystack.lastIndexOf(needle) === -1){
//     console.log("Not Found");
// }
// else{
//     console.log("Found");
// }

// if(haystack.includes(needle)){
//     console.log("Found");
// }
// else{
//     console.log("Not Found");
// }

// if (haystack.indexOf(needle) === -1) {
//     console.log("Not Found");
//   }
//   else{
//     console.log("Found");
// }

// task 6

// let arr1 = ["A", "C", "X"];
// let arr2 = ["D", "E", "F", "Y"];
// let allArrs = [];

// allArrs = arr1.concat(arr2).sort().slice(4).join("").toLowerCase();


// console.log(allArrs); // fxy
