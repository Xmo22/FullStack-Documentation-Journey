// Task 1: Select the same div in 15 different ways.

// const divById = document.getElementById("elzero");
// const divByClass = document.getElementsByClassName("element")[0];
// const divByTag = document.getElementsByTagName("div")[0];
// const divByName = document.getElementsByName("js")[0];


// const selectedById = document.querySelector("#elzero");
// const selectedByClass = document.querySelector(".element");
// const selectedByTag = document.querySelector("div");
// const selectedByName = document.querySelector('[name="js"]');


// const firstMatchById = document.querySelectorAll("#elzero")[0];
// const firstMatchByClass = document.querySelectorAll(".element")[0];
// const firstMatchByTag = document.querySelectorAll("div")[0];
// const firstMatchByName = document.querySelectorAll('[name="js"]')[0];


// const body = document.body;
// const firstBodyChild = body.firstChild;
// const firstBodyElement = body.firstElementChild;
// const firstBodyNodeByIndex = body.childNodes[0];



// Task 2
// const targetImgs = document.getElementsByTagName("img");
// console.log(targetImgs)

// for(let i = 0; i < targetImgs.length ; i++){
//    targetImgs[i].setAttribute("src" , "https://elzero.org/wp-content/themes/elzero/imgs/logo.png")
//    targetImgs[i].setAttribute("alt" , "Elzero Logo")

// }

// Task 3

// const input = document.querySelector("[type = number]");
// input.addEventListener("input" , function(e) {
//     const value = e.target.value;
//     console.log(value);

//     let result = document.querySelector(".result")

//     result.textContent = ` ${value} USD Dollar = ${(value * 15.6).toFixed(2)} Egyptian pound`
    
    

//     console.log(result) 



// })


// task 4

// let one = document.querySelector(".one")
// let two = document.querySelector(".two")

// let titleOne = one.title 
// let titleTwo = two.title 

// one.title = titleTwo;
// two.title = titleOne;

// let arr = [one,two]
// one.textContent = titleTwo;
// two.textContent = titleOne + " " + arr.length;


// task 5

// const imgs = document.getElementsByTagName("img")
// console.log(imgs)
// const tag = document.querySelectorAll("img[alt]")
// console.log(tag)

// for (let i =0 ; i < imgs.length ; i++){
//     if(imgs[i].hasAttribute("alt")){
//         imgs[i].setAttribute ("alt" , "Old")
//     }
//     else{
//         imgs[i].setAttribute ("alt" , "Elzero New")
//     }
// }


// task 6 

// const form = document.querySelector("form");
// const div = document.querySelector("form .results");

// const inputNumber = document.querySelector('form input[type="number"]');
// const inputText = document.querySelector('form input[type="text"]');
// const select = document.querySelector('form select[name="type"]');

// form.addEventListener("submit" , function(e){
//     e.preventDefault();
//     const elementCount = inputNumber.value;
//     console.log(elementCount)
//     const elementText = inputText.value;
//     console.log(elementText)
//     const elementType = select.value;
//     console.log(elementType)
    
//     div.textContent = "";
//     for(let i = 1 ; i <= elementCount ; i++){

//         const element = document.createElement(elementType)
//         element.className = "box";

//         element.setAttribute("title" , "Element")
        
//         element.setAttribute("id" , `id-${i}`)


//         element.textContent = elementText;
        
//         div.appendChild(element)



//     }
// })

// Task 7

    // <script>
    //             window.onload = function() {
    //                    const links = document.links;
      
    //   for(let i = 0; i < links.length ; i++){
    //     if(links[i].classList.contains("open") && links[i].textContent == "Elzero"){
          
    //       links[i].click();
    //        break;

    //     }
    //   }

    //             }

 

    // </script>


// task 8

// const add = document.querySelector(".classes-to-add");
// const remove = document.querySelector(".classes-to-remove");
// const current = document.querySelector(".current");
// const result = document.querySelector(".classes-list");
// const innerDiv = result.lastElementChild;

// add.addEventListener("blur", function (e) {
//     const classes = e.target.value.trim().toLowerCase().split(/\s+/);

//     classes.forEach(function (className) {
//         if (className !== "") {
//             current.classList.add(className);
//         }
//     });

//     e.target.value = "";
//     showClasses();
// });

// remove.addEventListener("blur", function (e) {
//     const classes = e.target.value.trim().toLowerCase().split(/\s+/);

//     classes.forEach(function (className) {
//         if (className !== "") {
//             current.classList.remove(className);
//         }
//     });

//     e.target.value = "";
//     showClasses();
// });

// function showClasses() {
//     innerDiv.textContent = "";

//     const classes = Array.from(current.classList).sort();

//     if (classes.length === 0) {
//         innerDiv.textContent = "No Classes To Show";
//     } else {
//         classes.forEach(function (className) {
//             const span = document.createElement("span");

//             span.textContent = className;

//             innerDiv.appendChild(span);
//         });
//     }
// }

// showClasses();

// task 9
//  const start = document.createElement("div")
//  start.className = "start";
//  start.title = "Start Element"
//  start.setAttribute("data-value" , "Start")
//  start.textContent = "Start"


//  const end = document.createElement("div")
//  end.className = "end";
//  end.title = "End Element"
//  end.setAttribute("data-value" , "End")
//  end.textContent = "End"


// const current = document.querySelector(".our-element");

// current.before(start);
// current.after(end);

// const para = document.getElementsByTagName("p")[0]
// para.remove();

const element = document.getElementsByTagName("div")[0]
const text = element.lastChild
console.log(text.textContent.trim())