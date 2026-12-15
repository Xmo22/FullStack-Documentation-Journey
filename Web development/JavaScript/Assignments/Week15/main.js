// Task 1

let member = {
    name : "Elzero",
    age : 38,
    country : "Egypt",

    fullDetails : function(){
        return `My name is ${this.name} My age is ${this.age} I live in ${this.country}`
    },
};

console.log(member.name); // Elzero
console.log(member.age); // 38
console.log(member.country); // Egypt
console.log(member.fullDetails());


// Task 2

let objMethodOne = {};
console.log(objMethodOne.property);


let objMethodTwo = new Object({})
console.log(objMethodTwo.property);


let objMethodThree = Object.create({});
console.log(objMethodThree.property); 


let objMethodFour = Object.assign({}); 
console.log(objMethodFour.property);


// Task 3
let a = 1;

let threeNums = {
  b: 2,
  c: 3,
  d: 4,
};

let twoNums = {
  e: 5,
  f: 6,
};

let finalObj = Object.assign({},{a},threeNums,twoNums);
console.log(finalObj);






