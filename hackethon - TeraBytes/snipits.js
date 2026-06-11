
// # 🔹 1. JavaScript Basics

// ### Variables & Data Types

// ```js
// let a = 10;
// let name = "Alex";
// let isActive = true;
// ```
// ```

// ### Operators

// ```js
// let sum = 5 + 3;
// let rem = 10 % 3;
// a += 2;
// ```

// ---

// # 🔹 2. Conditions

// ### if–else

// ```js
// if (age >= 18) {
//   console.log("Adult");
// } else {
//   console.log("Minor");
// }
// ```

// ### Ternary

// ```js
// let msg = age >= 18 ? "Adult" : "Minor";
// ```

// ### Switch

// ```js
// switch(day) {
//   case 1: console.log("Mon"); break;
//   default: console.log("Invalid");
// }
// ```

// ---

// # 🔹 3. Loops

// ### for

// ```js
// for (let i = 0; i < 5; i++) {
//   console.log(i);
// }
// ```

// ### while

// ```js
// let i = 0;
// while (i < 3) {
//   i++;
// }
// ```

// ### break / continue

// ```js
// if (i === 2) continue;
// ```

// ---

// # 🔹 4. Functions & Scope

// ### Function

// ```js
// function add(a, b) {
//   return a + b;
// }
// ```

// ### Arrow Function

// ```js
// const multiply = (a, b) => a * b;
// ```

// ### Scope

// ```js
// let x = 10;
// function test() {
//   let x = 5; // block scope
// }
// ```

// ---

// # 🔹 5. Arrays

// ### Basics

// ```js
// let arr = [1, 2, 3];
// arr.push(4);
// arr.pop();
// ```

// ### Iteration

// ```js
// for (let item of arr) {
//   console.log(item);
// }
// ```

// ### Slice / Splice

// ```js
// arr.slice(0, 2);
// arr.splice(1, 1);
// ```

// ### Copy

// ```js
// let copy = [...arr];
// ```

// ---

// # 🔹 6. Strings

// ```js
// let str = " Hello World ";
// str.trim();
// str.toUpperCase();
// str.includes("World");
// str.split(" ");
// ```

// ---

// # 🔹 7. Objects

// ```js
// let user = {
//   name: "Alex",
//   age: 22
// };

// user.city = "Delhi";
// delete user.age;
// ```

// ### Destructuring

// ```js
// let { name } = user;
// ```

// ---

// # 🔹 8. Searching & Sorting

// ### Linear Search

// ```js
// function linearSearch(arr, key) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === key) return i;
//   }
//   return -1;
// }
// ```

// ### Sort

// ```js
// arr.sort((a, b) => a - b);
// ```

// ---

// # 🔹 9. Map, Filter, Reduce (VERY IMPORTANT)

// ```js
// arr.map(x => x * 2);
// arr.filter(x => x > 3);
// arr.reduce((sum, x) => sum + x, 0);
// ```

// ---

// # 🔹 10. DOM Selection & Manipulation

// ```js
// const btn = document.querySelector("#btn");
// const items = document.querySelectorAll(".item");

// btn.textContent = "Click";
// ```

// ---

// # 🔹 11. Events

// ```js
// btn.addEventListener("click", () => {
//   alert("Clicked");
// });
// ```

// ---

// # 🔹 12. Creating & Removing Elements

// ```js
// const li = document.createElement("li");
// li.textContent = "Item";
// document.body.appendChild(li);

// li.remove();
// ```

// ---

// # 🔹 13. Forms

// ```js
// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   console.log(input.value);
// });
// ```

// ---

// # 🔹 14. localStorage

// ```js
// localStorage.setItem("user", JSON.stringify(user));
// let data = JSON.parse(localStorage.getItem("user"));
// ```

// ---

// # 🔹 15. Time Complexity (Explain, Don’t Code)

// ```js
// // O(n)
// for (let i = 0; i < n; i++) {}
// ```

// ---

// # 🔹 16. Recursion

// ```js
// function factorial(n) {
//   if (n === 0) return 1;
//   return n * factorial(n - 1);
// }
// ```

// ---

// # 🔹 17. Callbacks

// ```js
// function greet(cb) {
//   cb();
// }

// greet(() => console.log("Hello"));
// ```

// ---

// # 🔹 18. setTimeout & setInterval

// ```js
// setTimeout(() => {
//   console.log("Delay");
// }, 1000);

// const id = setInterval(() => {
//   console.log("Repeat");
// }, 1000);
// ```

// ---

// # 🔹 19. Promises

// ```js
// const promise = new Promise((resolve, reject) => {
//   resolve("Success");
// });

// promise.then(res => console.log(res));
// ```

// ---

// # 🔹 20. Async / Await

// ```js
// async function fetchData() {
//   try {
//     let res = await promise;
//     console.log(res);
//   } catch (err) {
//     console.log(err);
//   }
// }
// ```

// ---

// # 🔹 21. ⭐ DEBOUNCING (MOST IMPORTANT)

// ```js
// function debounce(fn, delay) {
//   let timer;
//   return function (...args) {
//     clearTimeout(timer);
//     timer = setTimeout(() => fn.apply(this, args), delay);
//   };
// }
// ```

// ---

// # 🔹 22. ⭐ THROTTLING

// ```js
// function throttle(fn, limit) {
//   let flag = true;
//   return function (...args) {
//     if (flag) {
//       fn.apply(this, args);
//       flag = false;
//       setTimeout(() => flag = true, limit);
//     }
//   };
// }
// ```

// ---

// # 🔹 23. HTML Boilerplate (MEMORIZE)

// ```html
// <!DOCTYPE html>
// <html>
// <head>
//   <title>Hackathon</title>
//   <link rel="stylesheet" href="style.css">
// </head>
// <body>
//   <script src="script.js"></script>
// </body>
// </html>
// ```

// ---

// # 🔹 24. CSS Essentials

// ```css
// * { box-sizing: border-box; }

// .container {
//   display: flex;
//   justify-content: center;
//   align-items: center;
// }
// ```

// ---


