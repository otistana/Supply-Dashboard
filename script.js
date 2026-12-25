console.log("My working JavaScript");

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

// 2. go through your parts, one at a time
for (const part of parts) {
  // 3. make a new list item
  const item = document.createElement("li");

  // 4. write on it
  item.textContent = `${part.name} - On Hand: ${part.onHand} - Minimum: ${part.minimum}`;
  // Reorder Check
  if (part.onHand <= part.minimum) {
    item.textContent += " -REORDER";
    item.classList.add("low");
  }
  //Duplicate Check
  const duplicate = parts.filter(p => p.name === part.name).length > 1;
  if (duplicate) {
    item.textContent += " -DUPLICATE";
    item.classList.add("duplicate");
  }
  // 5. stick it on the page
  list.appendChild(item);
}

// Dark mode toggle
const toggle = document.getElementById("dark-toggle");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", toggle.checked);
});