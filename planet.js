let x = prompt("enter power number");
let n = prompt("enter a number");

x= Number(x);
n= Number(n);

function power(x, n) {
    let result = 1;
    for (let i =1; i <= n; i++) {
        result = result * x;
    }

    return result;
}

alert(power(x, n))