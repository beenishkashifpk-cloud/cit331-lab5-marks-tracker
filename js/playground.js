// playground.js: practice functions and objects.
// show() prints a result on the page and in the Console.
const out = document.querySelector("#out");

function show(label, value) {
  const text = typeof value === "object" ? JSON.stringify(value) : String(value);
  out.textContent += label + ": " + text + "\n";
  console.log(label, value);
}
