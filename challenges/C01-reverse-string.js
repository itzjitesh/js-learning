/**
 * C01 · Reverse a string without using .reverse()
 * Time taken: 15 min · Solved alone · Review: 8/10
 * What I learned: loop backwards with an index; wrap logic in a function;
 * [...str] keeps emoji whole (they are 2 "code units" each).
 */

// My first solution
const name = "John";
let string = "";
for (let i = name.length - 1; i >= 0; i--) {
  string += name[i];
}
console.log(string); // "nhoJ"

// Improved: reusable function, clear name, emoji-safe
function reverseString(str) {
  let reversed = "";
  for (const char of [...str]) {
    reversed = char + reversed;
  }
  return reversed;
}

console.log(reverseString("John")); // "nhoJ"
console.log(reverseString("Hi👋")); // "👋iH"
console.log(reverseString(""));     // ""
