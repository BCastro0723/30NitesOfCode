// The greater than symbol > will check if the value on
// the left is larger than the value on the right
let x = 10;
if (x > 5) {
    console.log("x stores a value greater than 5");
} else {
    console.log("x does NOT store a value greater than 5");
}
console.log("");

// The less than symbol < will check if the value on the 
// left is smaller than the value on the right
let y = 100;
if (y < 20) {
    console.log("y stores a value less than 20");
} else {
    console.log("y does NOT store a value less than 20");
}
console.log("");

// You can add an equal sign = to the end of < or >
// to include the right value in the argument
let a = 15;
if (a <= 15) {
    console.log("a stores a value less than or equal to 15");
} else {
    console.log("a does NOT store a value less or equal to 15");
}
let b = 100;
if (b >= 100) {
    console.log("b stores a value greater than or equal to 100");
} else {
    console.log("b does NOT store a value greater than or equal to 100");
}
console.log("");

// The equality operator == will check if the values on the
// left and right are equal with NO regard for data type
let numberAsString = "21";
if (numberAsString == 21) {
    console.log("The values are loosly equal");
} else {
    console.log("The values are NOT loosly equal");
}
console.log("");

// The strict equality operator === will check to see if the
// values are equal WITH regard to data type
console.log("21" === "21");
console.log(21 === 12);
console.log(21 === 21);
console.log(21 === "21");
console.log("");

// The strict inequality operator !== will check if the 
// values are not the same or of different data types
console.log(5 !== 10);
console.log(5 !== 5);
console.log(5 !== "5");
console.log("5" !== "5");
