var input = document.getElementById("inp");

function calculate(value) {
  input.value = input.value + value;
}

function removeOne() {
  input.value = input.value.slice(0, -1);
}

function clearAll() {
  input.value = "";
}


function equal() {
  input.value = eval(input.value);
}
