// Write code below 💖

// let question = "Will I run a sub-19 5k in 2027?";
// let question = "Should I buy the Codédex Lifetime Membership?";
let question = "Will we reach 1000 TikTok followers by the end of 2027?";
console.log("Question: " + question);

let randNum = Math.floor((Math.random() * 9) + 1);
// console.log("randNum = " + randNum);

if (randNum == 1) {
  console.log("Magic 8 Ball: Yes - definitely.");
} else if (randNum == 2) {
  console.log("Magic 8 Ball: It is decidedly so.");
} else if (randNum == 3) {
  console.log("Magic 8 Ball: Without a doubt.");
} else if (randNum == 4) {
  console.log("Magic 8 Ball: Reply hazy, try again.");
} else if (randNum == 5) {
  console.log("Magic 8 Ball: Ask again later.");
} else if (randNum == 6) {
  console.log("Magic 8 Ball: Better not tell you now.");
} else if (randNum == 7) {
  console.log("Magic 8 Ball: My sources say no.");
} else if (randNum == 8) {
  console.log("Magic 8 Ball: Outlook not so good.");
} else if (randNum == 9) {
  console.log("Magic 8 Ball: Very doubtful.");
} else {
  console.log("An error occurred. Please try again.");
}
