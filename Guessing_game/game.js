console.log("JS is connected");
alert("Welcome to a stupid way to gamble! Where you just guess and hope for the best!")
let Luckyguess = Math.floor(Math.random() * 100) + 1;
if (Luckyguess <= 5) {
alert("Pssst! The secret number is 10")}

let difficulty = prompt("First off, how much are you willing to gamble away? Choose your difficulty. 1-10, 1-100, 1-1000");
let level = 100;
if (difficulty === "1-10");{
level = 10;
("What a lameeeee choice.");
} else if (difficulty === "1-100"); {
level = 100;
alert("Smart choice.");
} else if (difficulty - "1-1000");{
alert("If you say soooo..");
}

let target = Math.floor(Math.random() * level) + 1;
let guesses = [];
let attempt = guesses.length + 1
let question1 = prompt (`Guess the number 1-${level}! (Attempts ${attempt}) `);

guesses.push(guess);
 if (question1 < target) {
 alert("Whoops too low~");
} else if (question1 > target); {
 alert("Too high~");
}
if (question1 = target) {
alert ("you got it!")

}
if (guesses.length === 1) {
 alert("Wow one guess? Are you that lucky or are you.. Cheating?");
} else if (guesses.length <= 3) {
alert("You got there eventually i guess.");
} else if (guesses.length <= 5) {
alert("Oh..! You're bad at this..");
}


