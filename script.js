//* 01) Print numbers form 1 to 10

// for(let i=1; i<11;i++){
//     console.log(i);
// }

//* 02) Print only even nombers form 1 to 20

// for (let i = 1; i < 21; i++) {
//     if (i % 2 === 0) console.log(i);
// }

//* 03) Print numbers form 10 to 1

// for (let i = 10; i > 0; i--) {
//     console.log(i);
// }


//* 04) print the word "yes" 5 times using loop

// for (let i = 1; i < 6; i++) {
//     console.log("yes");
// }

//* 05) print whether numbers form 1 to 10 are even or odd

// for (let i = 1; i < 11; i++) {
//     if (i % 2 === 0) console.log(`${i} - Even`);
//     else console.log(`${i} - Odd`);
// }

//* 06) Ask your for number and say it is positive or negative

// let number = Number(prompt("Enter positive or negative number"));
// if (number >= 0) console.log(`${number} is positive`);
// else console.log(`${number} is Negative`);

//* 07) Ask user's age and check if eligible or not

// let age = prompt("Enter your age");
// if (age === null) console.error("You cancelled it.");
// else {
//     if (age.trim() === "") console.error("Please write something...");
//     else {
//         age = Number(age);
//         if (isNaN(age)) console.error("Please enter a number...");
//         else {
//             if (age<0) console.error("Please enter a valid age");

//             else if (age >= 18) console.log("You are eligible");
//             else console.log("You are not eligible");
//         }
//     }
// }


//* 08) Print multiplication table of 5

// let table = 5;
// for (let i = 1; i <= 10; i++) {
//     console.log(`${table} * ${i} = ${table * i}`);
// }


//* 09) Count how many numbers between 1 and 15 are greater than 8

// let count = 0;
// for (i = 1; i <= 15; i++) {
//     if (i > 8) {
//         count = count + 1;
//     }
// }
// console.log(count);

//* 10) Ask user for password and print access status

// let pass = "123@admin";
// let passCheck = prompt("Enter password");
// if (passCheck === null) console.error("You cancelled it.");
// else {
//     if (passCheck.trim() === "") console.error("Please Enter the password...");
//     else {
//         if (pass === passCheck.trim()) console.log("Correct password");
//         else console.error("Please enter correct password");
//     }
// }


//! Level 2 – Slightly Tougher but Logical

//* 11. Allow only 3 attempts to enter correct password
//* If user gets it right early, stop.If not → “Account locked”

// let pass = "admin@123";
// let count = 3;
// while (count >= 1) {
//     let enterPass = prompt(`Enter password you have only ${count} chance`);
//     if (pass === enterPass) {
//         console.log("correct password");
//         break;
//     }
//     else {
//         console.error("Account Locked");
//     }
//     count--;
// }

//* 12) Ask user for words until they type “stop”. Count how many times they typed “yes”
//* Loop until "stop" is typed.Count "yes".

// let count = 0;
// let word;

// while (true) {
//     word = prompt("Enter a word (type 'stop' to end):")

//     if (word === "stop")  break;
//     else if (word === "yes")  count++;
//     else    console.log("Please enter only yes or stop!");
// }

// console.log(`you type "yes" ${count} times `);


//* 13) Print numbers divisible by 7 from 1 to 50
//* Use modulo % and loop.

// for(i = 1 ;i<51; i++){
//     if(i% 7 === 0) console.log(i);
// }


//* 14) Sum of all odd numbers from 1 to 30
//* Add only odd numbers.Print final sum.

// let sum = 0;
// for (let i = 1; i <= 30; i++) {
//     if (i % 2 === 1) {
//         sum = sum + i;
//     }
// }
// console.log(sum);


//* 15) Keep asking number until user enters an even number
//* Use while loop.Stop only if input is even


// let input;
// while(true){
//     input = +prompt("enter even number");
//     if(input % 2 === 0){
//         break;
//     }
// }

//* 16) Print numbers between two user inputs
//* Input start and end using prompt() → print all between.

// let start = +prompt("Enter stating number");
// let end = +prompt("Enter ending number");

// if (start < end) {
//     for (let i = start; i <= end; i++) {
//         console.log(i);
//     }
// }
// else {
//     console.log("please enter right number");
// }


//* 17) Print only first 3 odd numbers from 1 to 20
//* Use loop.Stop with break after 3 odd prints.

// let count = 1;
// for (let i = 1; i < 21; i++) {
//     if (i % 2 !== 0) {
//         console.log(i);
//         count++;
//         if (count > 3) {
//             break;
//         }
//     }
// }


//* 18) Ask user 5 numbers.Count how many are positive
//* Use loop + condition + counter.

// let count = 0;

// for (let i = 1; i < 6; i++) {
//     let inp = +prompt("Enter numbers");
//     if (inp >= 0) {
//         count++
//     }
// }
// console.log(`You enter ${count} times positive value`);

//* 19) ATM Simulator – Allow 3 withdrawals
//* Start with ₹1000 balance.Ask withdrawal amount 3 times.
//* If enough balance → deduct
//* Else → print “Insufficient balance”

// let balance = 1000;
// let count = 1;
// while (balance > 0 && count < 4) {
//     let ask = +prompt("Amount btao");
//     if (ask > 1000) {
//         console.error("Insufficient Balance");
//         break;
//     }
//     else {
//         if(ask > balance){
//             console.error("Insufficient Balance");
//             break;
//         }
//         else{
//             balance -= ask;
//             count++;
//         }
//     }
// }
// console.log(`balance is: ${balance}`);

