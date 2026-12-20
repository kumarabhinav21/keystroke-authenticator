const savedPassphrase = localStorage.getItem("passphrase");
const savedTimings = JSON.parse(localStorage.getItem("rhythmProfile"));
const tolerance = Number(localStorage.getItem("tolerance"));
const sucess = document.getElementById("success");
const input = document.getElementById("passphrase");
const button = document.getElementById("verify");
const result = document.getElementById("result");
const expected = document.getElementById("expected");
const similar = document.getElementById("similarity");
let lastTime = 0;
let timings = [];
input.addEventListener("paste", function (event) {
  event.preventDefault();
});
input.addEventListener("keydown", function (event) {
  if (event.ctrlKey || event.metaKey) return;
  if (event.key.length !== 1 && event.key !== "Backspace") return;
  if (event.repeat) return;
  if (event.key === "Backspace") {
    timings.length = 0;
    lastTime = 0;
    input.value = "";
    return;
  }
  let currentTime = Date.now();
  if (lastTime !== 0) {
    let difference = currentTime - lastTime;
    timings.push(difference);
  }
  console.log(timings);
  lastTime = currentTime;
});

button.addEventListener("click", function () {
  if (input.value.trim() === "") {
    alert("Passphrase cannot be empty!");
    return;
  }
  if (input.value !== savedPassphrase) {
    alert("Wrong passphrase!!");
    input.value = "";
    timings.length = 0;
    lastTime = 0;
    return;
  }
  let check = false;
  let m = 0;
  const match = document.getElementById("match");
  for (let i = 0; i < timings.length; i++) {
    let lower = savedTimings[i] - savedTimings[i] * (tolerance / 100);
    let upper = savedTimings[i] + savedTimings[i] * (tolerance / 100);
    if (!(timings[i] > lower && timings[i] < upper)) {
      check = true;
    } else m++;
  }
  if (check) {
    alert("Keystroke timing did not match");
    expected.innerText = `Expected Timings : ${savedTimings}`;
    result.innerText = `Result Timings : ${timings}`;
    match.innerText = `Matched : ${m}/${timings.length}`;
    let similarity = (m / timings.length) * 100;
    similar.innerText = `Similarity: ${similarity.toFixed(2)}%`;
    input.value = "";
    timings.length = 0;
    lastTime = 0;

    m = 0;
    return;
  }
  match.innerText = `Matched : ${m}/${timings.length}`;
  let similarity = (m / timings.length) * 100;
  expected.innerText = `Expected Timings : ${savedTimings}`;
  result.innerText = `Result Timings : ${timings}`;
  similar.innerText = `Similarity: ${similarity.toFixed(2)}%`;
  input.value = "";
  timings.length = 0;
  lastTime = 0;
  m = 0;
  sucess.innerText = "Verification Sucessfull!";
  input.disabled = true;
  button.disabled = true;
});
