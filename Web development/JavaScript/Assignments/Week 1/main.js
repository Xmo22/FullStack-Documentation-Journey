// Week 1 task 1

/*
Code One will not work and will throw a TypeError
  (Cannot set properties of null) because the script runs
  inside the <head> before the browser parses the <body>
  and creates the element with id="el".
*/

// week 1 task 2
document.querySelector("h1").style.cssText = "color: Blue; font-size: 80px; font-weight: Bold; text-align: center; font-family: Arial;";


// week 1 task 3
console.log("%cElzero %cWeb %cSchool" ,
     "color: red; font-size: 40px; font-weight: bold;" 
     , "color: green; font-size: 40px; font-weight: bold;" , 
     "color: blue; font-size: 40px; font-weight: bold;");



// week 1 task 4

console.group('group 1');
console.log('Message one');
console.log('Message two');

console.group('child group');
console.log('Message one');
console.log('Message two');

console.group('grand child group');
console.log('Message one');
console.log('Message two');

console.groupEnd();
console.groupEnd();
console.groupEnd();

console.group('group 2')





// week 1 task 5
console.table(["Elzero" , "Ahmed" , "Sameh" , "Gamal" , "Aya"]);

// week 1 task 6

// console.log("Iam In Console");
// document.write("Iam In Page");