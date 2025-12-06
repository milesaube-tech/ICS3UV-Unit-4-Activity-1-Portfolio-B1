/**
 * @author Miles Aube
 * @version 1.0.0
 * @date 2025-12-06
 * @fileoverview This program prints a 10 by 10 grid of X's with spaces between them using nested for loops.
 */

// variables
let row = "";

// output
console.log("10 by 10 Grid of X's:");

// loop through 10 rows
for (let rowVariable = 1; rowVariable <= 10; rowVariable++) {
  // loop through 10 columns
  for (let columnVariable = 1; columnVariable <= 10; columnVariable++) {
    // add X with a space to the row
    row += "X ";
  }
  // print the completed row
  console.log(row);
  // reset row variable for next time
  row = "";
}

console.log("\nDone.");