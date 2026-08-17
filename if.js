const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");

let age;

//.onclick means when this is clicked do soemthing
mySubmit.onclick = function() {
    age = myText.value;
    age = Number(age);
    if(age >= 100){
        resultElement.textContent = 'You are too old for this site'
    }
    else if(age >= 18){
        resultElement.textContent = 'You are old enough for this site'
    }
    else if(age == 0)
        resultElement.textContent = 'you are just born'
    else{
        resultElement.textContent = 'Must be 18+ to enter this site'
    }
}


