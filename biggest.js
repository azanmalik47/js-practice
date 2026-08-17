
let a = prompt("enter a");
let b = prompt("enter b");
let c = prompt("enter c");

a = Number(a);
b = Number(b);
c = Number(c);

function biggest(a, b, c) {
    a > b && a > c ? console.log(a) :
    b > c ? console.log(b) : console.log(c);
    
}

alert(biggest(a, b, c);