// palindrome number .. i make to use js string method (built in method).....
// palindrome means when we type "NAMAN" so this name we read forward and backword was same so this is palindrome .....

let num = 121; //this number was palindrome because 121 it same forward and backword.....

let rev = num.toString().split("").reverse().join("");

if (num == rev) {
  console.log("Palindrome");
} else {
  console.log("Not Palindrome");
}