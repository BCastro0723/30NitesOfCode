// Variables in JavaScript 
// Days 90 - 101

// keyword name = value;
let myName = "Bryan";
const age = 22;
console.log(myName);
console.log(age);
/*  We can use the assignment operator (=)
    to assign our variable name/label to the
    left the value we want on the right */

/*  When naming variables in JavaScript, 
    we typically use camelCase, where the 
    first letter of the first word is lowercase
    but every first letter of following words
    is capitalized. */
    
/*  In JavaScript, Keywords are special, reserved 
    words with built-in functionality and 
    act as commands or instructions. */


// Let Vs. Const 
// Days 92 & 93

// The "let" keyword allows you to create 
// a variable that CAN change in value

let currentMood = "Happy 🙂";
console.log(currentMood);

currentMood = "Hangry 💭🍔";
// The currentMood variable has been reassigned
console.log(currentMood);

currentMood = "Tired 🥱💤";
// The currentMood variable has been reassigned again
console.log(currentMood);

// The "const" keyword allows you to 
// create a variable that will 
// NOT change in value

const eyeColor = "blue";
const pi = 3.1415926535;
console.log(eyeColor);
console.log(pi);
// eyeColor = "brown"; <- Will throw an error

// Data Types in JavaScript 
// Days 94 - 97

// Number Data Types 
// Day 94

// The number data type can be any integer or decimal &
// can be used to represent any whole number, 
// fraction, or precise measurement. 

let numberOfDogs = 2;
console.log(numberOfDogs);

// String Data Types
// Day 95

// A string stores the value of text or any sequence of characters,
// including letters, symbols, and numbers as characters

let myDogsName = "Pixie";
console.log(myDogsName);

// Concatenation: The process of adding multiple string
// variables to one another

let lyric1 = "El Chico del Apartamento ";
let lyric2 = "512";
let songName = lyric1 + " " + lyric2;
console.log(songName);

// Boolean Data Types 
// Day 96

// A boolean variable stores 
// the value of true or false

let hungry = true;
console.log(hungry);

const earthFlat = false;
console.log(earthFlat);

let isOver21 = false;
console.log(isOver21);

isOver21 = true;
console.log(isOver21);

// Undefined Data Types
// Day 97

// An undefined variable consists of a variable that has
// been declared but has not yet been assigned a value.
// You can also set a variable equal to 'undefined'.

let ownsDoomChaseVariant;
console.log(ownsDoomChaseVariant);
// 3 days later...
ownsDoomChaseVariant = true;
console.log(ownsDoomChaseVariant);

ownsDoomChaseVariant = undefined;
console.log(ownsDoomChaseVariant);

// Operators in JavaScript
// Day 98

// Operators in JavaScript ➕➖✖️➗
// Addition +, Subtraction -, Multiplication *, Division /
// Modulo % (The Remainder)

let answer = 5 + 2;
console.log(answer);

answer = 5 - 2;
console.log(answer);

answer = 5 * 2;
console.log(answer);

answer = 5 / 2;
console.log(answer);

answer = 10 % 3;
console.log(answer);

// Order of Operations - PEMDAS
// Day 99

// Order of Operations: PEMDAS
// Parentheses () > Exponents ** > Multiplication * > 
// Division / > Addition + > Subtraction -

let steak = 15.99;
let soda = 3.49;
let tip = (steak + soda) * 0.2; // W/O (), calculation is wrong
console.log(tip);

// Exponents in JavaScript
// Day 101

// Exponents ✖️✖️

let exponentExample = 2 ** 2; // 2 x 2 or 2 Squared
console.log(exponentExample);
exponentExample = 2 ** 3; // 2 x 2 x 2 or 2 Cubed
console.log(exponentExample);
exponentExample = 2 ** 4; // 2 x 2 x 2 x 2 or 2 to the Power of 4
console.log(exponentExample);
exponentExample = 2 ** 5; // 2 x 2 x 2 x 2 x 2 or 2 to the 5th Power
console.log(exponentExample);
