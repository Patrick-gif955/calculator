const display = document.querySelector("#display");
const buttons = document.querySelectorAll(".btn");
const operators = document.querySelectorAll(".operators");
const equal = document.getElementsByClassName("equal");

buttons.forEach((btn) => {
  btn.addEventListener("click", function () {
    const value = btn.dataset.value;

    if (value === "Clr") {
      display.value = "";
    } else if (value === "Del") {
      display.value = display.value.slice(0, -1);
    } else if (value === "=") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } else {
      display.value += value;
    }
  });
});
