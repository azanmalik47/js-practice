// two way to add elemetn to a page:

// 1st: select the element you are going to add to
const body = document.body
body.append("Hello World!") // theres also .appendChild only elemetns,
// .append can append strings


// creating an element:
const div = document.createElement('div')
// to add text inside div only: 
div.innerText = "Hello inside Div"
// antoher way too add text: 
div.textContent = "Hello world inside div"

// now added to the actual html page
body.append(div)

// cahnge something for the HTML in js
const a = document.createElement("a")
// this is the html order to add BOLD TEXT:
a.innerHTML = "<strong> Hello World! </strong>"
// paste it into the html file:
body.append(a)

// TO REMOVE AN ELEMENT:
div.remove()

// to get an attribute of an element you just type:
// console.log('element'.title/id/or any other attribute it has)

// to change an attribute or set an attribute:
// console.log('element'.setAttribute("id", "AZAN"))
// same as remove

// im going to Use querySelector to grab the heading, change its text with .textContent
const heading = document.querySelector("h1");
heading.textContent ="I change this texts";

// 2. Create a new paragraph with document.createElement, set its text, append it to the body
const paragraph = document.createElement("p");
paragraph.innerText = "Hello this is a new paragraph";
body.append(paragraph);

// Remove an element you created using .remove()
paragraph.remove();