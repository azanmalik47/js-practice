//  .map() accepts a callback and 
// applies that fucntion to each element of an array, 
// then returns a new array

const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(square);
const cubes = numbers.map(cube);

console.log(cubes)

function square(element){
    return Math.pow(element, 2)
}

function cube(element){
    return Math.pow(element, 3)
}

//rearranging the date

const dates = ["2023-03-21", "2021-04-29", "2004-02-07"];
const dateFormat = dates.map(format);
console.log(dateFormat);

function format(element){
    const parts = element.split("-");
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
}