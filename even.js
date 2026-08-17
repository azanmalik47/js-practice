let number = prompt("enter a number");

number = Number(number);

function isEven(number) {
    return (number % 2 == 0) ? true : false;
}

alert(isEven(number));