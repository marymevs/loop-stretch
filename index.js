for (let i = 1; i <= 20; i++) {
  console.log(`Floofer ${i}`);
}

let incorrect = true;
let answer = "67";

while (incorrect) {
  let response = prompt("Guess a number");
  response === answer ? (incorrect = false) : alert("try again");
}

alert("good job!");
