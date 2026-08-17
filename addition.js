let a = prompt("enter a");
let b = prompt("enter b");

a = Number(a);
b = Number(b);

function add(a, b) {
    let result = a + b;
    return result;
}

console.log(add(a, b));