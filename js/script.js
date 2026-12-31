const result = document.querySelector("#result");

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

// 清空输入框
function removeInput() {
  result.value = "";
}
