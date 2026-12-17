// Dom Task

// Header
let header = document.createElement("header");
let navbar = document.createElement("div")
navbar.className = "header"


let logo = document.createElement("h3");
let logoText = document.createTextNode("Elzero")
logo.appendChild(logoText);

let ul = document.createElement("ul");

let navLinks = ["Home", "About", "Service", "Contact"];


navLinks.forEach(function (linkName) {
  let li = document.createElement("li");
  let liText = document.createTextNode(linkName);

  li.appendChild(liText);
  ul.appendChild(li);
});

navbar.appendChild(logo);
navbar.appendChild(ul);

header.appendChild(navbar);

document.body.appendChild(header);

header.style.cssText = `
  background-color: #ffffff;
  padding: 15px 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
`;

navbar.style.cssText = `
  max-width: 100%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

logo.style.cssText = `
  margin: 0;
  color: #23a96e;
  font-size: 22px;
  font-weight: bold;
`;

ul.style.cssText = `
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 15px;
  color: #777;
`;

// Body
let layout = document.createElement("div");
layout.className = "Container";

let cardsLayout = document.createElement("div");

for (let i = 1; i <= 15; i++) {
  let product = document.createElement("div");
  product.style.cssText = `
    background-color: #ffffff;
    padding: 25px 15px;
    text-align: center;
    border-radius: 4px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  `;

  let productCount = document.createElement("span");
  productCount.textContent = i;
  productCount.style.cssText = `
    display: block;
    font-size: 26px;
    font-weight: bold;
    color: #222222;
    margin-bottom: 8px;
  `;

  let productText = document.createElement("p");
  productText.textContent = "Product";
  productText.style.cssText = `
    margin: 0;
    font-size: 13px;
    color: #888888;
  `;

  product.appendChild(productCount);
  product.appendChild(productText);

  cardsLayout.appendChild(product);
}

layout.appendChild(cardsLayout);
document.body.appendChild(layout);

console.log(layout);

layout.style.cssText = `
  max-width: 100%;
  margin: 20px auto;
  padding: 0 20px;
  box-sizing: border-box;
  background-color: #eee;
`;

cardsLayout.style.cssText = `
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
`;


let footer = document.createElement("footer");
  footer.textContent = "copyright 2026";

footer.style.cssText =`
background-color: #23a96e;
  color: #ffffff;
  text-align: center;
  padding: 15px;
  font-size: 16px;

`
document.body.appendChild(footer)



document.body.style.cssText = `
  margin: 0;
  padding: 0;
  background-color: #ececec;
  height: 100vh;

`;