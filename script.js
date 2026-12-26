console.log("My working JavaScript");
// Initialize parts array with sample data
const parts = [
  { name: "Widget seal", onHand: 4, minimum: 10 },
  { name: "Gizmo bolt", onHand: 52, minimum: 20 },
  { name: "Doohickey filter", onHand: 2, minimum: 5 },
  { name: "Thingamajig hose", onHand: 15, minimum: 5 },
  { name: "Gizmo bolt", onHand: 8, minimum: 20 }, // duplicate on purpose
];

console.log(parts);

// 1. find the empty list on the page
const list = document.querySelector("#parts-list");

// Function to read and add new parts from the form
function showParts() {
  list.innerHTML = "";
  for (const part of parts) {
    const item = document.createElement("li");
    item.textContent = `${part.name} - On Hand: ${part.onHand} - Minimum: ${part.minimum}`;
    if (part.onHand <= part.minimum) {
      item.textContent += " -REORDER";
      item.classList.add("low");
    }
    const duplicate = parts.filter(p => p.name === part.name).length > 1;
    if (duplicate) {
      item.textContent += " -DUPLICATE";
      item.classList.add("duplicate");
    }
    list.appendChild(item);
  }
}
showParts();

// Form submission handler
const form = document.getElementById("part-form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("part-name").value;
  const quantity = parseInt(document.getElementById("part-quantity").value);
  const minimum = parseInt(document.getElementById("part-minimum").value);
  parts.push({ name, onHand: quantity, minimum: minimum });
  showParts();
  form.reset();
});

// Dark mode toggle
const toggle = document.getElementById("dark-toggle");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", toggle.checked);
});