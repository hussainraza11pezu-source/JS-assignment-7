// for loop 1 to 5
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// while loop 1 to 3
let item = 1;
while (item <= 3) {
    console.log("Item " + item);
    item++;
}

// do while pin wala
let pin;
do {
    pin = prompt("Enter PIN");
} while (pin != "1234");

alert("Correct PIN");

// hello wala
let num = prompt("How many times do you want to print Hello?");
for (let i = 1; i <= num; i++) {
    console.log("Hello");
}

// bonus 10 to 1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

// bonus even numbers
for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        console.log(i);
    }
}