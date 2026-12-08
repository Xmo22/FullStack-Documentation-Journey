// Task 1

// let start = 10;
// let end = 100;
// let exclude = 40;

// for(let i = start; i <= end; i+=10){
//     if(i === exclude){
//         continue;
//      }
//     console.log(i);

// }

// Task 2 

// let start = 10;
// let end = 0;
// let stop = 3;

// for(let i = start; i > end; i--){
//     if(i < start){
//         console.log(`0${i}`)
//     }
//     else {
//         console.log(`${i}`);
//       }
//     if(i === stop){
//         break;
//     }

// }

// Task 3

// let start = 1;
// let end = 6;
// let breaker = 2;

// for(let i = start; i<= end; i++){
//     console.log(i)
//     console.log(`-- ${breaker}`)
//     console.log(`-- ${breaker * 2}`)
// }

// Task 4

// let index = 10;
// let jump = 2;

// for (;;) {
//   // Write Your Code Here


// console.log(index)
// if(index === 4) {
//     break;
// }
// index -= jump;
// }

// Task 5

// let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
// let letter = "a";
// let counter = 1;

// for (let i = 0 ; i < friends.length; i++){
//     if(friends[i][0].toLowerCase() === letter){
//         continue;
//     }
//     console.log(`${counter} => ${friends[i]}`)
//     counter++;
// }

// Task 6 
// let start = 0;
// let swappedName = "elZerO";
// let result = "";

// for (let i = start; i < swappedName.length ; i++){

//     if(swappedName[i]===swappedName[i].toUpperCase()){
//         result +=  swappedName[i].toLowerCase();
//     } else {
//       result += swappedName[i].toUpperCase();
//     }
//     }
//     console.log(result);



// Task 7

let start = 0;
let mix = [1, 2, 3, "A", "B", "C", 4];

for(let i = start;i<mix.length;i++){
    if(typeof mix[i] === "string"){
        continue
    }

    else if(mix[i]=== start + true){
        continue

    }
    console.log(mix[i])

}


