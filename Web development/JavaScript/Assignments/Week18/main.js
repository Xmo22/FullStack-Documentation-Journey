// Task 1

// const selectOptions = document.querySelectorAll("select");

// selectOptions.forEach((select) => {
//     const savedValue = window.localStorage.getItem(select.id);

//     if (savedValue) {
//         select.value = savedValue;

//         if (select.selectedIndex === -1) {
//             select.selectedIndex = 0;
//         }

//         if (select.id === "font") {
//             document.body.style.fontFamily = select.value;
//         }

//         if (select.id === "color") {
//             document.body.style.color = select.value;
//         }

//         if (select.id === "size") {
//             document.body.style.fontSize = select.value;
//         }
//     }
// });

// selectOptions.forEach((select) => {
//     select.addEventListener("change", (e) => {
//         window.localStorage.setItem(e.currentTarget.id, e.currentTarget.value);

//         if (e.currentTarget.id === "font") {
//             document.body.style.fontFamily = e.currentTarget.value;
//         }

//         if (e.currentTarget.id === "color") {
//             document.body.style.color = e.currentTarget.value;
//         }

//         if (e.currentTarget.id === "size") {
//             document.body.style.fontSize = e.currentTarget.value;
//         }
//     });
// });


// Task 2

const inputs = document.querySelectorAll("input")
const select = document.querySelector("select")

inputs.forEach((text) => {
    
    const savedInputs = window.sessionStorage.getItem(text.id)
     
    if(savedInputs){
        text.value = savedInputs;
     
}
})

const savedSelect = window.sessionStorage.getItem(select.id)
    if(savedSelect){
        select.value = savedSelect;
    }
    

    inputs.forEach((inp) => {
        inp.addEventListener("input" , (e) => {
            window.sessionStorage.setItem(e.currentTarget.id,e.currentTarget.value)

        })
    })

select.addEventListener("change" , (e) => {
    window.sessionStorage.setItem(e.currentTarget.id,e.currentTarget.value)
})

