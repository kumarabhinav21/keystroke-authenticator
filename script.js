const input = document.getElementById("passphrase");
const result = document.getElementById("result");
const collected = document.getElementById("collected");
const tolerance = document.getElementById("tolerance");
const toleranceValue = document.getElementById("toleranceValue");
const verify = document.getElementById("verify");
tolerance.addEventListener("input", function () {
  toleranceValue.textContent = `${tolerance.value}%`;
});
let lastTime = 0;
let timings = [];
let samples = [];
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

const button = document.getElementById("submit");
let store;
button.addEventListener("click", function () {
  if (input.value.trim() === "") {
    alert("Passphrase cannot be empty!");
    return;
  }
  if (samples.length == 0) {
    store = input.value;
  } else if (input.value != store) {
    alert("Please enter the same passkey ");
    input.value = "";
    timings.length = 0;
    samples.length = 0;
    lastTime = 0;
    collected.textContent = collected.textContent = `Samples collected: 0/3`;
    return;
  }
  samples.push([...timings]);

  input.value = "";
  timings.length = 0;
  lastTime = 0;
  collected.textContent =
    collected.textContent = `Samples collected: ${samples.length}/3`;
  if (samples.length == 3) {
    input.disabled = true;
    button.disabled = true;
    let avg = average(samples);
    localStorage.setItem("rhythmProfile", JSON.stringify(avg));
    localStorage.setItem("passphrase", store);
    result.textContent = `Collected timings : ${avg}`;
    localStorage.setItem("tolerance", tolerance.value);
    verify.disabled = false;
  }
});

function average(samples) {
  let sum = [];
  let add = 0;
  for (let i = 0; i < samples[0].length; i++) {
    add = 0;
    for (let j = 0; j < 3; j++) {
      add += samples[j][i];
    }
    add = Math.round(add / 3);
    sum.push(add);
  }
  return sum;
}

const enroll = document.getElementById("enroll");

enroll.addEventListener("click", function () {
  samples.length = 0;
  input.value = "";
  result.textContent = "";
  collected.textContent = "Samples collected: 0/3";
  input.disabled = false;
  button.disabled = false;
});

verify.addEventListener("click", function () {
  window.location.href = "verify.html";
});
