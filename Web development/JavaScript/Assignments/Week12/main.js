
// Task 1

// function greetings(name , gender ){
//     let message;
//     if(gender === "Male") {
//         message =`Hello Mr. ${name} `
//     }
//     else if(gender === "Female") {
//         message =`Hello Mrs. ${name} `
//     }
//     else{
//         message =`Hello ${name} `
//     }

//     return message;
    
// }


// console.log(greetings("Mohamed"))


// Task 2
// function calculate(firstNum, secondNum, operation) {
//     let result;
//     if(operation === "*"){
//         result = firstNum * secondNum;
//     }

//     else if(operation === "-"){
//         result = firstNum - secondNum;
//     }

//     else if (operation === "+" || operation === undefined){
//         result = firstNum + secondNum;
//     }
//     if(secondNum === undefined){
//         result = `Second Number not found`;
//     }
//     return result
//   }
//   console.log(calculate(20))


// Task 3

// function ageInTime(theAge) {

//     // Your Code Here
//     if(theAge > 10 && theAge < 100 ){
//         console.log(`Your age is ${theAge} Years`)
//         console.log(`Your age is ${theAge * 12}  Months`)
//         console.log(`Your age is ${theAge * 365} days`)
//         console.log(`Your age is ${theAge * 365 / 7 } weeks`)
//         console.log(`Your age is ${theAge * 365 * 24} hours`)
//         console.log(`Your age is ${theAge * 365 * 24 * 60} minutes`)
//         console.log(`Your age is ${theAge * 365 * 24 * 3600} seconds`)
//     }
//     else{
//         console.log(`out of Range`)
//     }
//   }
//   ageInTime(100);

// Task 4 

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

// Task 6

function multiply(...nums){
let result = 1;
for(let i = 0 ; i < nums.length; i++){
    if(typeof nums[i] === "string"){
        continue;
    }
    result *= Math.trunc(nums[i]);
}
return result;
}

console.log(multiply(100.5, 10, "B"));



