// Task 1

let num = 110;

if(num < 10){
    console.log(`00${num}`)
}
else if(num > 10 && num < 100){
    console.log(`0${num}`)   
}
else{
    console.log(`${num}`) 
}


console.log("======================")

// Task 2

let numb1 = 9;
let str = "9";
let str2 = "20";

if (numb1 == str){
    console.log(`${numb1} Is The Same Value As ${str}`)
    if  (numb1 !== str){
        console.log(`${numb1} Is The Same Value As ${str} But Not The Same Type`)
}
        if(numb1 != str2){
            console.log(`${numb1} Is not the Same Value or same type As ${str2}`)            
        }
            if(typeof(str) === typeof(str2)){
                console.log(`${str} Is The Same Type As ${str2} But Not The Same Value`)
            }
}

console.log("======================")

// Task 3

let num1 = 10;
let num2 = 30;
let num3 = "30";

if(num3 > num1 && typeof(num1) != typeof(num3)){
    console.log(`"30 Is Larger Than 10 And Type string Not The Same Type As number"`)
    if(num3 > num1 && num3 == num2 && num3 !== num2){
        console.log(`"30 Is Larger Than 10 And Value Is The Same As 30 And Type string Not The Same Type As number"`)
    }
      if(num3 !== num1 && typeof(num3) != typeof(num2) ){
        console.log(`"${num3} Value And Type Is Not The Same As ${num1} And Type Is Not The Same As ${num2}"`)
      }  
}


console.log("======================")

// Task 4

// Edit What You Want Here

let numbe1 = 15;
let numbe2 = 10;
let numbe3 = 15;
let numbe4 = 41;

/*
  Do Not Edit Below This Line
  Needed Output
  True 7 Times
*/

// Condition 1

if (numbe1 > numbe2) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 2

if (numbe1 > numbe2 && numbe1 < numbe4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 3

if (numbe1 > numbe2 && numbe1 === numbe3) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 4

if ((numbe1 + numbe2) < numbe4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 5

if ((numbe1 + numbe3) < numbe4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 6

if ((numbe1 + numbe2 + numbe3) < numbe4) {
  console.log("True");
} else {
  console.log("False");
}

// Condition 7

if (numbe4 - (numbe1 + numbe3) + numbe2 === 21) {
  console.log("True");
} else {
  console.log("False");
}

