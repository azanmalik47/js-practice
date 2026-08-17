
// repeat some code limited amount of times

for(let i = 0; i <= 2; i++){ // i = 0 is counter that starts at zero, i <= 2 is the condition, i++ increase i by one, this means this code will go for 3 times
    console.log("hello"); // hello 3 times 
}
 
console.log("made it 3 times"); //out of the loop


for (let a = 1; a <= 20; a++){

    if (a== 13) {
        continue; // dont want to get 13 so it skips over 13 jumps fom 12 to 14
    }
    else{
        console.log(i);
    }    

}

// you can also use 'break' instead of 'continue' to break out of the loop

//  A for loop that logs only the EVEN numbers from 1 to 20 (use % inside an if)

for (let m= 1; m<=20; m++){
    if (m % 2 != 0) {
        continue;
    }
    else{
        console.log(m);
        document.getElementById("output").textContent += m + " ";
    }
}