let fruits = ["apple", "orange", "banana"];

fruits[0] = "coconut";

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);

// to push an element to the end:
fruits.push("coconut");

//to remove the last element
fruits.push("coconut");

// to add at the beginning of the array
fruits.unshift("mango");

// to remove elements from the beginning
fruits.shift("mango");

// to search for a elemtn:
fruits.indexOf("apple");

// printng each item indivdually using loop

for(let i = 0; i < fruits.length; i++){
    console.log(fruits[i]);
}


let properties = ['12 Curry Lane', '8 Oak Rd', '31 Mill St']
console.log(properties[0])
properties.push('5 Dale Ave')
console.log(properties.length)
console.log(properties[properties.length - 1]);

for (let i = 0; i < properties.length; i++) {
    console.log(properties[i]);
  }