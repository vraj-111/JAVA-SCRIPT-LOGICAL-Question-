// Built In array method .....

// I used In this Built in array method 

// filter() = filters elements based on a condition.

// indexOf() = returns the first index of an element.

// lastIndexOf() = returns the last index of an element.

// Set = removes duplicate values.

// and i use \n for the array in new line ....

const num = [1, 2, 2, 3, 4, 5, 6, 7, 8, 8, 9, 9, 10];

let uniqueVal = num.filter(n => num.indexOf(n) === num.lastIndexOf(n));

let repetitiveVal = num.filter((n, i) => num.indexOf(n) !== i);

console.log("\nuniqueValue", uniqueVal);
console.log("repetitiveValue", [...new Set(repetitiveVal)]);