// task 1
const one = "";
const two = "Hello world!";
console.log(one !== "");

if (one && two) {
  console.log("Обидва поля заповнені");
} else {
  console.log("Не всі поля заповнені");
}

// task 2
const numberOne = 4;
const numberTwo = 7;
if (numberOne + numberTwo > 10) {
  console.log("Сума більша за 10");
} else if (numberOne + numberTwo < 10) {
  console.log("Сума менша або дорівнює 10");
}
//task 3
const jS = "JavaScript";
const isIncluded = jS.includes("JavaScript");
console.log(isIncluded);
if (isIncluded) {
  console.log("Текст містить слово JavaScript");
} else {
  console.log("Текст не містить слово JavaScript");
}
//task 4
const number = 25;
if (number < 20 && number > 10) {
  console.log("Число входить в діапазон від 10 до 20");
} else {
  console.log("Число не входить в діапазон від 10 до 20");
}
// task 5
const userName = prompt("Write your name");
const userEmail = prompt("Write your email");
const userPassword = prompt("Write your password");

const isUserNameValid = userName.length >= 3;
console.log(isUserNameValid);

const isUserEmailHaveAt = userEmail.includes("@");
const isUserEmailHavePoint = userEmail.includes(".");
console.log(isUserEmailHaveAt);
console.log(isUserEmailHavePoint);

const isUserPasswordValid = userPassword.length >= 6;
console.log(isUserPasswordValid);

if (isUserNameValid && isUserEmailValid && isUserPasswordValid === true) {
  console.log("Перенаправлення на іншу сторінку");
} else {
  console.log("Помилка: неправильне заповнення");
}
