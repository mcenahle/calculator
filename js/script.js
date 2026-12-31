const result = document.querySelector("#result");

// 定义数字变量
const btn0 = document.getElementById("0");
const btn1 = document.getElementById("1");
const btn2 = document.getElementById("2");
const btn3 = document.getElementById("3");
const btn4 = document.getElementById("4");
const btn5 = document.getElementById("5");
const btn6 = document.getElementById("6");
const btn7 = document.getElementById("7");
const btn8 = document.getElementById("8");
const btn9 = document.getElementById("9");

// 定义数字变量进入输入框的行为
btn0.addEventListener("click", function () {
  result.value = result.value + "0";
});

btn1.addEventListener("click", function () {
  result.value = result.value + "1";
});

btn2.addEventListener("click", function () {
  result.value = result.value + "2";
});

btn3.addEventListener("click", function () {
  result.value = result.value + "3";
});

btn4.addEventListener("click", function () {
  result.value = result.value + "4";
});

btn5.addEventListener("click", function () {
  result.value = result.value + "5";
});

btn6.addEventListener("click", function () {
  result.value = result.value + "6";
});

btn7.addEventListener("click", function () {
  result.value = result.value + "7";
});

btn8.addEventListener("click", function () {
  result.value = result.value + "8";
});

btn9.addEventListener("click", function () {
  result.value = result.value + "9";
});

// 定义加减乘除、倒数、平方、绝对值、等号变量
const plus = document.getElementById("plus"); // 加
const minus = document.getElementById("minus"); // 减
const multiplication = document.getElementById("multiplication"); // 乘
const division = document.getElementById("division"); // 除
const reciprocal = document.getElementById("reciprocal"); // 倒数
const square = document.getElementById("square"); // 平方
const absolute = document.getElementById("inputPlusOrMinus"); // 绝对值
const equal = document.getElementById("equals"); // 等号

// 定义加减乘除、倒数、平方、绝对值进入输入框的行为
plus.addEventListener("click", function () {
  result.value = result.value + "+";
});

minus.addEventListener("click", function () {
  result.value = result.value + "-";
});

multiplication.addEventListener("click", function () {
  result.value = result.value + "*";
});

division.addEventListener("click", function () {
  result.value = result.value + "÷";
});

reciprocal.addEventListener("click", function () {
  result.value = "1/" + result.value;
});

square.addEventListener("click", function () {
  result.value = result.value + "^2";
});

absolute.addEventListener("click", function () {
  result.value = "|" + result.value + "|";
});

equal.addEventListener("click", function () {
  result.value = result.value + "=";
});

// 清空输入框
function removeInput() {
  result.value = "";
}
