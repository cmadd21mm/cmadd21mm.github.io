const field = document.querySelector("#query");
const buttons = [...document.querySelectorAll("[data-k]")];
const cards = [...document.querySelectorAll("article")];
let category = "";
function filter() {
  const words = field.value.toLowerCase().trim().split(/\s+/);
  let visible = 0;
  for (const card of cards) {
    const terms = (card.textContent + " " + card.dataset.search).toLowerCase();
    card.hidden = !!(
      (category && card.dataset.platform !== category) ||
      !words.every((word) => terms.includes(word))
    );
    if (!card.hidden) visible++;
  }
  document.getElementById("empty").hidden = visible > 0;
}
for (const b of buttons)
  b.onclick = () => {
    category = b.dataset.k;
    for (const other of buttons)
      other.setAttribute("aria-pressed", String(b === other));
    filter();
  };
field.oninput = filter;
document.addEventListener("keydown", (e) => {
  if (
    e.key === "/" &&
    document.activeElement !== field &&
    !e.ctrlKey &&
    !e.metaKey
  ) {
    e.preventDefault();
    field.focus();
  }
});
window.addEventListener("pageshow", filter);
