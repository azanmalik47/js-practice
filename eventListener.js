// eventListener = listen for specific events to create interactive web pages
// events: click when click on something,
// mouseover when hover over something, 
// mouseout when hovering over and then leave that element
// .addEventListener(event, callback)
// event could be either = click/mouseover/mouseout



// use the id of the button or something you create for user to click on
const myBox = document.getElementById("myBox"); // to access the elemtn in html

//event is provided automatically when somthing happens like click
function changeColour(event){
    //console.log(event); // result will get PointerEvent with what happened when we click that elemetn
    event.target.style.backgroundColor = "red";
    
    //to change text when clicked on:
    event.target.textContent = "YOOO!";
}

myBox.addEventListener("click", changeColour) // i wanna clikc on it and run the fucntion

// another way of writing function is to
// write the .addEventListener("click", fucntion(event){ENTER YOUR FUNCTION HERE})

//MOUSEOVER EVENT
myBox.addEventListener("mouseover", function(event){
    event.target.style.backgroundColor = "Yellow";
    event.target.textContent = "woww!";
})

//MOUSEOUT EVENT
myBox.addEventListener("mouseout", function(event){
    event.target.style.backgroundColor = "blue";
    event.target.textContent = "ERMM NOO!";
})

// to use a button to change the content of myBox
// first create a varaible and use getElement to get that
// under each function instead of: event.target....
// you replace it with button ID and also use button.addEventListenr:
// so it should look like: 
// ButtonID.addEventListener(event, callback fucntion(event){
// myBox.style....
// myBox.textContent...
//})


// 1. A button that logs 'clicked' on click
const myButton = document.getElementById("myButton");
myButton.addEventListener("click", function() {
    console.log("clicked");
  });

// 2. A heading that logs 'hover' on mouseover
const myHeading = document.getElementById("myHeading");
myHeading.addEventListener("mouseover", function(event){
    event.target.textContent = "HOVER!!";
    console.log("HOVER!")
})

// 3. A text input that logs its live value on every input event
const myInput = document.getElementById("myInput");
myInput.addEventListener("input", function(){
    console.log(myInput.value)
})
