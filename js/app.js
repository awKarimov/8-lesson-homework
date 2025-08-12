// ==================== 1-masala ==================== //

// function capitalizeWords(str) {
//   return str
//     .split(" ")
//     .map((word) => {
//       return word[0].toUpperCase() + word.slice(1);
//     })
//     .join(" ");
// }

// const result = capitalizeWords("salom dunyo");

// console.log(result);

// ==================== 2-masala ==================== //

// function toUpperCase(names) {
//   return names.map((name) => {
//     return name.toUpperCase();
//   });
// }

// const result = toUpperCase(["ali", "vali", "hasan"]);

// console.log(result);

// ==================== 3-masala ==================== //

// function countPositive(numbers) {
//   positiveNumbers = numbers.filter((nums) => {
//     return nums > 0;
//   });
//   return positiveNumbers.length;
// }

// const result = countPositive([1, -3, 4, 0, 6]);

// console.log(result);

// ==================== 4-masala ==================== //

// function removeSpaces(str) {
//   strSpace = str.replaceAll(" ", "");

//   return strSpace.trim();
// }

// const result = removeSpaces("         salom       dunyo        ");

// console.log(result);

// ==================== 5-masala ==================== //

// function hasEvenNumber(arr) {
//   return arr.some((num) => {
//     return num % 2 === 0;
//   });
// }

// const result = hasEvenNumber([1, 3, 5, 8]);

// console.log(result);

// ==================== 6-masala ==================== //

// function removeZeros(arr) {
//   const withoutZeros = arr.filter((nums) => {
//     return nums !== 0;
//   });
//   return withoutZeros;
// }

// const result = removeZeros([0, 1, 2, 0, 3]);

// console.log(result);

// ==================== 7-masala ==================== //

// function reverseWords(str) {
//   return str
//     .split(" ")
//     .map((reverseLetter) => {
//       return reverseLetter.split("").reverse().join("");
//     })
//     .join(" ");
// }

// const result = reverseWords("salom dunyo");

// console.log(result);

// ==================== 8-masala ==================== //

// function threeLetterWords(words) {
//   return words.filter((word) => {
//     return word.length === 3;
//   });
// }

// const result = threeLetterWords(["sal", "olma", "ko`r", "bor"]);

// console.log(result);

// ==================== 9-masala ==================== //

// function doubleNumbers(numbers) {
//   return numbers.map((multiplyNum) => {
//     return multiplyNum * 2;
//   });
// }

// const result = doubleNumbers([1, 2, 3]);

// console.log(result);

// ==================== 10-masala ==================== //

// function splitChars(str) {
//   return str.split("");
// }

// const result = splitChars("hello");

// console.log(result);

// ==================== 11-masala ==================== //

// function onlyIntegers(arr) {
//   return arr.filter(Number.isInteger);
// }

// const result = onlyIntegers([1.5, 2, 3.2, 4]);

// console.log(result);

// ==================== 12-masala ==================== //

// function addIndex(arr) {
//   return arr.map((value, index) => {
//     return value + index;
//   });
// }

// const result = addIndex([10, 20, 30]);

// console.log(result);

// ==================== 13-masala ==================== //

// function countA(str) {
//   const charA = str
//     .toLowerCase()
//     .split("")
//     .filter((letter) => {
//       return letter === "a";
//     });
//   return charA.length;
// }

// const result = countA("Ananas");

// console.log(result);

// ==================== 14-masala ==================== //

// function getInitials(str) {
//   return str
//     .split(" ")
//     .map((word) => {
//       return word[0];
//     })
//     .join("");
// }

// const result = getInitials("Hello World From JS");

// console.log(result);

// ==================== 15-masala ==================== //

// function flattenArray(arr) {
//   return arr.flat(2);
// }

// const result = flattenArray([1, [2, 3], [4, 5]]);

// console.log(result);

// ==================== 16-masala ==================== //

// 16-Masala yo`q ekan!

// ==================== 17-masala ==================== //

// function extractNumbers(str) {
//   return str
//     .split("")
//     .filter((nums) => {
//       return nums >= 0 && nums <= 9;
//     })
//     .map(Number);
// }

// const result = extractNumbers("ab1c2d3");

// console.log(result);

// ==================== 18-masala ==================== //

// function specialReverse(str) {
//   return str.split(" ").map((word, index) => {
//     let reversed = word.split("").reverse().join("");
//     if (index === 2) {
//       reversed = reversed.toUpperCase();
//     }
//     return reversed;
//   });
// }

// const result = specialReverse("salom dunyo js");

// console.log(result);

// ==================== 19-masala ==================== //

// —————

// ==================== 20-masala ==================== //

// function allNumbers(arr) {
//   return arr.every((num) => {
//     return typeof num === "number";
//   });
// }

// const result = allNumbers([1, 2, 3, 4]);

// console.log(result);
