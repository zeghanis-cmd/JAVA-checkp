// ======================
// STRING MANIPULATION FUNCTIONS
// ======================

// Reverse a String
function reverseString(str) {
  return str.split("").reverse().join("");
}

// Count Characters
function countCharacters(str) {
  return str.length;
}

// Capitalize Words
function capitalizeWords(sentence) {
  return sentence
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// ======================
// ARRAY FUNCTIONS
// ======================

// Find Maximum
function findMax(arr) {
  return Math.max(...arr);
}

// Find Minimum
function findMin(arr) {
  return Math.min(...arr);
}

// Sum of Array
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}

// Filter Array (example: filter numbers based on a condition)
function filterArray(arr, condition) {
  return arr.filter(condition);
}

// ======================
// MATHEMATICAL FUNCTIONS
// ======================

// Factorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Prime Number Check
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// Fibonacci Sequence
function fibonacci(n) {
  let seq = [0, 1];
  for (let i = 2; i < n; i++) {
    seq.push(seq[i - 1] + seq[i - 2]);
  }
  return seq.slice(0, n);
}

// ======================
// TESTING ALL FUNCTIONS
// ======================

// String Manipulation Tests
console.log("Reverse String:", reverseString("hello")); // "olleh"
console.log("Count Characters:", countCharacters("hello")); // 5
console.log("Capitalize Words:", capitalizeWords("hello world")); // "Hello World"

// Array Function Tests
console.log("Find Max:", findMax([1, 5, 3])); // 5
console.log("Find Min:", findMin([1, 5, 3])); // 1
console.log("Sum of Array:", sumArray([1, 2, 3])); // 6
console.log(
  "Filter Array (>10):",
  filterArray([5, 12, 8, 20], (num) => num > 10),
); // [12, 20]

// Mathematical Function Tests
console.log("Factorial of 5:", factorial(5)); // 120
console.log("Is 7 Prime?:", isPrime(7)); // true
console.log("Is 10 Prime?:", isPrime(10)); // false
console.log("Fibonacci (7 terms):", fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]
