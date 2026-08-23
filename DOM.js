// DOM is an object{} that represents the page you see
// in the web browser, and provides with an API to interact
// with like tree diagram. 

// to select an element by its ID:
// document.getElementById(""); 

// to display the html document:
// console.log(document);

// to list all the properties of the object(docuemnt)
// console.dir(document);

// to change title or properties of a document: 
// document.title = "My website"
// document.body.style.backgroundColor = "black"
// and then type: console.log(document)
// this will change the title and background colour of the document


// to change text of a div, you firstly name a div and thats its ID
// then you come to java file:
// const username = "Azan";
// cosnt welcomeMsg = document.getElementById("DIV ID here");
//then:
// textContent accesses the text content of the ID
// += appends the text
// then it says check if username is empty then print Guest,
// if its not empty then print Azan
// welcomeMsg.textContent += username === "" ? `Guest` : username;