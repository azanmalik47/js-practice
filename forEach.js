// forEach() is used for iterating over the elements
// of an array and apply a specific function to each element

// array.forEach(callBack)

let numbers = [1, 2, 3, 4, 5];

numbers.forEach(square);
numbers.forEach(display);

function double(element, index, array){
    array[index] = element * 2; // doubles every number
}

function display(element){
    console.log(element); // displays the numbers
}

function square(element, index, array){
    array[index] = Math.pow(element, 2); // sqruares numbers
}

